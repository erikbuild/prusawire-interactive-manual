// ABOUTME: Tests the headless-Chrome helper the end-to-end tests drive (tests/support/browser.cjs):
// ABOUTME: a page it opens has loaded before the caller acts on it, errors are collected, closing is prompt.

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const {launch} = require('./support/browser.cjs');

// A server that sends `start` at once and `rest` after `delayMs`, the way a large page arrives
// in pieces. Resolves to {url, close}.
function slowServer(start, rest, delayMs) {
  const server = http.createServer((req, res) => {
    res.writeHead(200, {'content-type': 'text/html; charset=utf-8'});
    res.write(start);
    setTimeout(() => res.end(rest), delayMs);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve({
    url: `http://127.0.0.1:${server.address().port}/`,
    close: () => new Promise(done => { server.closeAllConnections(); server.close(done); })
  })));
}
// Enough text that the browser starts parsing the first piece before the rest arrives.
const FIRST_PIECE = `<!doctype html><title>slow</title><p>${'first piece '.repeat(400)}</p>`;

let browser;
test.before(async () => { browser = await launch(); });
test.after(async () => { await browser.close(); });

test('open resolves once the whole page has arrived, not when its first piece has', async t => {
  const site = await slowServer(FIRST_PIECE, '<p id="marker">loaded</p>', 700);
  t.after(() => site.close());

  const page = await browser.open(site.url);
  const marker = await page.evaluate(`document.getElementById('marker')?.textContent ?? 'the end of the page is missing'`);

  assert.equal(marker, 'loaded');
  await page.close();
});

test('a page collects its uncaught exceptions and console errors', async t => {
  const site = await slowServer('<script>console.error("from the console"); setTimeout(() => { throw new Error("uncaught"); }, 0);</script>', '', 0);
  t.after(() => site.close());

  const page = await browser.open(site.url);
  await page.waitFor(`document.readyState === 'complete'`);
  await new Promise(resolve => setTimeout(resolve, 300));

  assert.equal(page.errors.length, 2);
  assert.match(page.errors.join('\n'), /from the console/);
  assert.match(page.errors.join('\n'), /Error: uncaught/);
  await page.close();
});

test('opening an address nothing answers on is an error', async () => {
  await assert.rejects(browser.open('http://127.0.0.1:1/'), /could not open http:\/\/127\.0\.0\.1:1\//);
});

test('closing a page is prompt', async t => {
  const site = await slowServer('<p>page</p>', '', 0);
  t.after(() => site.close());
  const page = await browser.open(site.url);

  const started = Date.now();
  await page.close();

  assert.ok(Date.now() - started < 3000, `closing took ${Date.now() - started} ms`);
});
