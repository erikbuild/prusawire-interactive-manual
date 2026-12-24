// ABOUTME: Drives headless Chrome over the DevTools Protocol for the end-to-end tests: serves a
// ABOUTME: directory over HTTP, opens and resizes pages, sets media features, evaluates scripts, takes screenshots, collects page errors.

const {spawn} = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const CONTENT_TYPES = {'.html': 'text/html; charset=utf-8', '.bin': 'application/octet-stream', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png'};
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
// The page follows the system's colour scheme and motion setting; they are pinned so a test does not
// depend on the machine it runs on.
const PINNED_MEDIA = {'prefers-color-scheme': 'light', 'prefers-reduced-motion': 'no-preference'};

// Serves the files of `dir` on a free local port. Resolves to {url, close}.
function serve(dir) {
  const server = http.createServer((req, res) => {
    const name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = path.join(dir, name.endsWith('/') ? name + 'index.html' : name);
    if (!file.startsWith(dir) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404).end('not found'); return; }
    res.writeHead(200, {'content-type': CONTENT_TYPES[path.extname(file)] || 'application/octet-stream'});
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve({
    url: `http://127.0.0.1:${server.address().port}/`,
    close: () => new Promise(done => { server.closeAllConnections(); server.close(done); })
  })));
}

// Starts headless Chrome. Resolves to {open, close}; `open(url, {width, height, media})` resolves to a page.
// `media` sets media features over the pinned ones, such as {'prefers-reduced-motion': 'reduce'}.
async function launch() {
  if (!fs.existsSync(CHROME)) throw Error(`Chrome not found at ${CHROME}. Set CHROME to a Chromium-family browser.`);
  const port = 9400 + Math.floor(Math.random() * 400);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'manual-e2e-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
    '--hide-scrollbars', '--mute-audio', '--no-first-run', '--no-default-browser-check', '--enable-unsafe-swiftshader', 'about:blank'], {stdio: 'ignore'});
  const endpoint = async (p, method = 'GET') => {
    for (let i = 0; i < 100; i++) {
      try { return await (await fetch(`http://127.0.0.1:${port}${p}`, {method})).json(); } catch { await sleep(200); }
    }
    throw Error('Chrome did not start');
  };

  async function open(url, {width = 1400, height = 900, media = {}} = {}) {
    const tab = await endpoint('/json/new?about:blank', 'PUT');
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
    let id = 0, loadEventFired = () => {};
    const pending = new Map(), errors = [];
    ws.onmessage = e => {
      const m = JSON.parse(e.data);
      if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
      if (m.method === 'Page.loadEventFired') loadEventFired();
      // Everything the page reports as an error: uncaught exceptions, console.error, failed requests.
      if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
      if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map(a => a.value ?? a.description).join(' '));
      if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(`${m.params.entry.text} ${m.params.entry.url || ''}`.trim());
    };
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const i = ++id;
      pending.set(i, m => m.error ? reject(Error(`${method}: ${m.error.message}`)) : resolve(m.result));
      ws.send(JSON.stringify({id: i, method, params}));
    });
    const evaluate = async expression => {
      const r = await send('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true});
      if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };
    // Polls until `expression` is truthy in the page.
    const waitFor = async (expression, timeoutMs = 60000) => {
      for (const end = Date.now() + timeoutMs; Date.now() < end; await sleep(100)) if (await evaluate(expression)) return;
      throw Error(`timed out after ${timeoutMs} ms waiting for: ${expression}`);
    };
    // The page as a PNG buffer; with `file` it is also saved there.
    const screenshot = async file => {
      const {data} = await send('Page.captureScreenshot', {format: 'png'});
      const png = Buffer.from(data, 'base64');
      if (file) { fs.mkdirSync(path.dirname(file), {recursive: true}); fs.writeFileSync(file, png); }
      return png;
    };
    // Sets media features over the pinned ones. Each call replaces the features the last one set.
    const emulateMedia = features => send('Emulation.setEmulatedMedia', {features: Object.entries({...PINNED_MEDIA, ...features}).map(([name, value]) => ({name, value}))});
    // Sets the size of the page's window.
    const resize = (width, height) => send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: false});
    await send('Runtime.enable');
    await send('Log.enable');
    await send('Page.enable');
    await resize(width, height);
    await emulateMedia(media);
    // Chrome answers with a line of text, not JSON.
    const close = async () => { await fetch(`http://127.0.0.1:${port}/json/close/${tab.id}`); };
    // The page is handed over once its load event has fired. Before that only the first pieces
    // of a large page have been parsed, and an element further down is not there yet.
    const loaded = new Promise(resolve => { loadEventFired = resolve; });
    const {errorText} = await send('Page.navigate', {url});
    if (errorText) { await close(); throw Error(`could not open ${url}: ${errorText}`); }
    await loaded;
    return {evaluate, waitFor, screenshot, emulateMedia, resize, errors, close};
  }

  // Chrome writes to its profile until it has exited, so the profile is removed only after that.
  const close = async () => {
    const exited = new Promise(resolve => chrome.once('exit', resolve));
    chrome.kill();
    await exited;
    fs.rmSync(profile, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
  };
  return {open, close};
}

module.exports = {serve, launch, sleep};
