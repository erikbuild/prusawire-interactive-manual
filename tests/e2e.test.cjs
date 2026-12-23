// ABOUTME: End-to-end test of the built site (dist/) in headless Chrome: the page loads the model,
// ABOUTME: draws it, walks through every step with the Next button, and opens a step by its address.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {serve, launch, sleep} = require('./support/browser.cjs');
const {decode, inkedPixels} = require('./support/png.cjs');

const dist = path.join(__dirname, '../dist');
if (!fs.existsSync(path.join(dist, 'index.html'))) throw Error('dist/index.html is missing: run `npm run build` first');
const model = JSON.parse(fs.readFileSync(path.join(__dirname, '../build/model.json'), 'utf8'));

const LOADED = `document.getElementById('loading').hidden === true`;
const text = id => `document.getElementById('${id}').textContent`;
// The middle of the page, clear of the top bar, the step card on the left and the bottom bar.
const DRAWING = {x: 500, y: 150, w: 800, h: 500};

let site, browser;
test.before(async () => { site = await serve(dist); browser = await launch(); });
test.after(async () => { await browser.close(); await site.close(); });

test('the start page loads the model and draws the printer', async () => {
  const page = await browser.open(site.url);
  await page.waitFor(LOADED);
  await sleep(1500);

  const shot = decode(await page.screenshot());

  assert.equal(await page.evaluate('document.title'), 'Prusawire 2026.R1 Interactive Manual');
  assert.equal(await page.evaluate('document.body.dataset.mode'), 'explore');
  assert.equal(await page.evaluate(text('step-total')), String(model.steps.length));
  assert.equal(await page.evaluate(text('chapter-total')), String(new Set(model.steps.map(s => s.chapter)).size));
  assert.ok(inkedPixels(shot, DRAWING) > 2000, 'the drawing area is blank');
  assert.deepEqual(page.errors, []);
  await page.close();
});

test('Start building opens the first step, and Next reaches every step in order', async () => {
  const page = await browser.open(site.url);
  await page.waitFor(LOADED);

  await page.evaluate(`document.getElementById('start-building').click()`);
  const seen = [];
  for (let i = 0; i < model.steps.length; i++) {
    await page.waitFor(`location.hash === '#${model.steps[i].id}'`, 10000);
    seen.push([await page.evaluate(text('step-title')), await page.evaluate(text('step-section')), await page.evaluate(text('nav-count'))]);
    if (i < model.steps.length - 1) await page.evaluate(`document.getElementById('next').click()`);
  }

  assert.deepEqual(seen, model.steps.map((s, i) => [s.title, s.section, `${i + 1} / ${model.steps.length}`]));
  assert.equal(await page.evaluate(`document.getElementById('next').disabled`), true);
  assert.deepEqual(page.errors, []);
  await page.close();
});

test('a step opens by its address and lists what it installs', async () => {
  const step = model.steps.find(s => s.movers.length);
  const names = new Map(model.parts.map(p => [p.id, p.name]));
  const expected = new Map();
  for (const m of step.movers) if (!m.again) expected.set(names.get(m.id), (expected.get(names.get(m.id)) || 0) + 1);
  for (const x of step.extras || []) expected.set(x.name, (expected.get(x.name) || 0) + x.qty);
  const page = await browser.open(`${site.url}#${step.id}`);
  await page.waitFor(LOADED);
  await sleep(1500);

  const shot = decode(await page.screenshot());
  const items = await page.evaluate(`[...document.querySelectorAll('#step-items li')].map(li => li.textContent)`);

  assert.equal(await page.evaluate('document.body.dataset.mode'), 'steps');
  assert.equal(await page.evaluate(text('step-title')), step.title);
  assert.deepEqual(items.map(i => i.replace(/\s*i$/, '')).sort(), [...expected].map(([name, n]) => `${n}×${name}`).sort());
  assert.ok(inkedPixels(shot, DRAWING) > 2000, 'the drawing area is blank');
  assert.deepEqual(page.errors, []);
  await page.close();
});

// Parts whose name no other part has: the parts list has a row for each of them alone.
const namedAlone = model.parts.filter(p => model.parts.filter(q => q.name === p.name).length === 1);
// Whether the step draws the part, read from the parts list, which greys out what is not drawn.
// A step is read from the address only when the page loads, so each question gets its own page.
async function drawnIn(step, part) {
  const page = await browser.open(`${site.url}#${step.id}`);
  await page.waitFor(LOADED);
  const drawn = await page.evaluate(`![...document.querySelectorAll('#parts-list .part-row')].find(row => row.firstChild.textContent === ${JSON.stringify(part.name)}).classList.contains('off')`);
  assert.deepEqual(page.errors, []);
  await page.close();
  return drawn;
}

test('a step that hides parts does not show them, and the step that installs them does', async () => {
  const hiding = model.steps.find(s => namedAlone.some(p => (s.hide || []).includes(p.id)));
  assert.ok(hiding, 'no step hides a part with a name of its own');
  const part = namedAlone.find(p => hiding.hide.includes(p.id));
  const installing = model.steps.find(s => s.movers.some(m => m.id === part.id) || (s.bench || []).includes(part.id));

  const whenInstalled = await drawnIn(installing, part), whenHidden = await drawnIn(hiding, part);

  assert.equal(whenInstalled, true, `${part.name} is not shown in ${installing.id}`);
  assert.equal(whenHidden, false, `${part.name} is shown in ${hiding.id}, which hides it`);
});

test('a sub-assembly moved again on the bench stays off the printer until a step carries it there', async () => {
  // A part with a second move on the bench, a later move onto the printer, and a step on the
  // printer in between.
  const moves = (part, onBench) => model.steps.findIndex(s => !!s.bench === onBench && s.movers.some(m => m.again && m.id === part.id));
  const part = namedAlone.find(p => moves(p, true) >= 0 && model.steps.some((s, i) => !s.bench && i > moves(p, true) && i < moves(p, false)));
  assert.ok(part, 'no part is moved again on the bench and carried onto the printer later');
  const carrying = model.steps[moves(part, false)];
  const before = model.steps.find((s, i) => !s.bench && i > moves(part, true) && i < moves(part, false));

  const beforeCarried = await drawnIn(before, part), whenCarried = await drawnIn(carrying, part);

  assert.equal(beforeCarried, false, `${part.name} is on the printer in ${before.id}, before ${carrying.id} carries it there`);
  assert.equal(whenCarried, true, `${part.name} is not shown in ${carrying.id}, which carries it onto the printer`);
});

// The rows of the parts list for items that are not in the CAD, as a map from name to quantity.
async function undrawnRows(page) {
  return new Map(await page.evaluate(`[...document.querySelectorAll('#bom tbody tr')]
    .filter(tr => tr.cells[0].querySelector('.info'))
    .map(tr => [tr.cells[0].firstChild.textContent, Number(tr.cells[1].textContent)])`));
}

// The model description that the built page carries inline.
const MODEL_META = /(<script type="application\/json" id="model-meta">)([\s\S]*?)(<\/script>)/;

// Serves a copy of the built page whose model description `change` has edited, beside the built
// model file. Resolves to its address.
async function serveChangedPage(t, change) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'e2e-page-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const meta = JSON.parse(html.match(MODEL_META)[2]);
  change(meta);
  const changedMeta = JSON.stringify(meta).replace(/</g, '\\u003c');
  fs.writeFileSync(path.join(dir, 'index.html'), html.replace(MODEL_META, (_, open, __, close) => open + changedMeta + close));
  for (const file of fs.readdirSync(dist).filter(name => name.endsWith('.bin'))) fs.symlinkSync(path.join(dist, file), path.join(dir, file));
  const changed = await serve(dir);
  t.after(() => changed.close());
  return changed.url;
}

test('the parts list counts a tool or supply that several steps use once', async () => {
  const page = await browser.open(site.url);
  await page.waitFor(LOADED);

  const rows = await undrawnRows(page);

  assert.equal(rows.get('Blue threadlocker (Loctite 242)'), 1);
  assert.equal(rows.get('Tape (optional)'), 1);
  assert.equal(rows.get('XZ alignment tool'), 1);
  assert.deepEqual(page.errors, []);
  await page.close();
});

test('the parts list adds up an item each step uses up, and counts a reused item at the most one step needs', async t => {
  const url = await serveChangedPage(t, meta => {
    const [first, second] = meta.steps;
    first.extras = [...(first.extras || []), {name: 'Zip tie', qty: 2, kind: 'misc'}, {name: 'Test jig', qty: 1, kind: 'tool', reused: true}];
    second.extras = [...(second.extras || []), {name: 'Zip tie', qty: 3, kind: 'misc'}, {name: 'Test jig', qty: 2, kind: 'tool', reused: true}];
  });
  const page = await browser.open(url);
  await page.waitFor(LOADED);

  const rows = await undrawnRows(page);

  assert.equal(rows.get('Zip tie'), 5);
  assert.equal(rows.get('Test jig'), 2);
  assert.deepEqual(page.errors, []);
  await page.close();
});
