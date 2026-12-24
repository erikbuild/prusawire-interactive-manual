// ABOUTME: End-to-end test of the built site (dist/) in headless Chrome: the page loads the model, walks every
// ABOUTME: step, opens a step by its address, shows a borrowed tool in its step only, counts the parts list and keeps still with Reduce motion on.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {serve, launch, sleep} = require('./support/browser.cjs');
const {decode, inkedPixels, changedPixels} = require('./support/png.cjs');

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

test('the page links to its repository and its issues, and names its own address', async () => {
  const page = await browser.open(site.url);
  await page.waitFor(LOADED);

  const links = await page.evaluate(`[...document.querySelectorAll('.about a')].map(a => a.href)`);
  const canonical = await page.evaluate(`document.querySelector('link[rel="canonical"]')?.href ?? null`);

  assert.ok(links.includes('https://github.com/erikbuild/prusawire-interactive-manual'), `no link to the repository among ${links.join(', ')}`);
  assert.ok(links.includes('https://github.com/erikbuild/prusawire-interactive-manual/issues'), `no link to the issues among ${links.join(', ')}`);
  assert.equal(canonical, 'https://manuals.positron3d.com/prusawire-r1/');
  assert.deepEqual(page.errors, []);
  await page.close();
});

// Parts whose name no other part has: the parts list has a row for each of them alone.
const namedAlone = model.parts.filter(p => model.parts.filter(q => q.name === p.name).length === 1);
// Whether the step draws the part, read from the parts list, which greys out what is not drawn.
// A step is read from the address only when the page loads, so each question gets its own page.
// Without a step the question is about the front page.
async function drawnIn(step, part) {
  const page = await browser.open(step ? `${site.url}#${step.id}` : site.url);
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

test('a part a step borrows is drawn in that step only, and not on the front page', async () => {
  const part = namedAlone.find(p => p.temporary);
  assert.ok(part, 'no temporary part has a name of its own');
  const using = model.steps.findIndex(s => s.movers.some(m => m.id === part.id));
  // The step after works on the bench with the part that carries the borrowed one. The last step shows the finished printer.
  const after = model.steps[using + 1];
  assert.ok(after.bench && (after.bench.includes(part.parent) || after.movers.some(m => m.id === part.parent)), `${after.id} is not a bench step with ${part.parent}`);

  const shown = {
    whenUsed: await drawnIn(model.steps[using], part), inTheStepAfter: await drawnIn(model.steps[using + 1], part),
    onTheFinishedPrinter: await drawnIn(model.steps.at(-1), part), onTheFrontPage: await drawnIn(null, part)
  };

  assert.deepEqual(shown, {whenUsed: true, inTheStepAfter: false, onTheFinishedPrinter: false, onTheFrontPage: false});
});

// The rows of the parts list as a map from name to quantity: the items that are not in the CAD
// (marked with an info button), or the ones that are.
async function listRows(page, undrawn) {
  return new Map(await page.evaluate(`[...document.querySelectorAll('#bom tbody tr')]
    .filter(tr => !!tr.cells[0].querySelector('.info') === ${undrawn})
    .map(tr => [tr.cells[0].firstChild.textContent, Number(tr.cells[1].textContent)])`));
}
const undrawnRows = page => listRows(page, true);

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
  assert.deepEqual(page.errors, []);
  await page.close();
});

test('the parts list, the parts panel and the last step count a part that steps borrow once', async () => {
  const kept = name => model.parts.filter(p => p.name === name && !p.temporary).length;
  const borrowed = name => model.parts.filter(p => p.name === name && p.temporary).length;
  assert.deepEqual([borrowed('XZ alignment tool'), borrowed('M3x30 SHCS'), kept('XZ alignment tool')], [2, 3, 0], 'the model does not borrow the XZ tool twice and an M3x30 SHCS three times');
  assert.ok(kept('M3x30 SHCS') > 0, 'the printer keeps no M3x30 SHCS');
  const page = await browser.open(`${site.url}#${model.steps.at(-1).id}`);
  await page.waitFor(LOADED);

  const drawn = await listRows(page, false), undrawn = await undrawnRows(page);
  const panelCount = name => page.evaluate(`[...document.querySelectorAll('#parts-list .part-row')].find(row => row.firstChild.textContent === ${JSON.stringify(name)}).querySelector('.qty').textContent`);
  const panel = [await panelCount('XZ alignment tool'), await panelCount('M3x30 SHCS')];
  const lastStep = await page.evaluate(`document.querySelector('#step-finale span').textContent`);

  assert.deepEqual([drawn.get('XZ alignment tool'), drawn.get('Y alignment tool'), drawn.get('M3x30 SHCS')], [1, 1, kept('M3x30 SHCS') + 1]);
  assert.deepEqual(['XZ alignment tool', 'Y alignment tool', 'M3x30 SHCS'].filter(name => undrawn.has(name)), [], 'a drawn item is also listed as not drawn');
  assert.deepEqual(panel, ['', `${kept('M3x30 SHCS') + 1}×`]);
  assert.ok(lastStep.endsWith(` ${model.parts.filter(p => !p.temporary).length.toLocaleString('en')} parts`), `the last step counts the borrowed parts as parts of the printer: ${lastStep}`);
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

// ---------- Reduce motion ----------
const MOTION_SWITCH = `document.getElementById('opt-motion')?.checked`;
// The Reduce motion choice the page saved, or null when it saved none.
const STORED_MOTION = `JSON.parse(localStorage.getItem('prusawire-2026-r1-manual-v1') || '{}').motion ?? null`;
const SCRUB = `Number(document.getElementById('scrub').value)`;
const PLAYING = `document.getElementById('play').classList.contains('playing')`;
const SPACING = `Number(document.getElementById('explode').value)`;
const CONFETTI = `document.getElementById('confetti').childElementCount`;
const SWITCH_TRANSITION = `getComputedStyle(document.querySelector('.switch span')).transitionDuration`;
const click = id => `document.getElementById('${id}').click()`;
// Clicks Next and reads the step's move in the same task, before the page draws another frame.
const NEXT = `(() => { document.getElementById('next').click(); return {scrub: ${SCRUB}, playing: ${PLAYING}}; })()`;
// Resolves after the page has drawn `n` frames.
const frames = n => `new Promise(done => { let left = ${n}; const next = () => --left ? requestAnimationFrame(next) : done(); requestAnimationFrame(next); })`;

// The built site on an address of the test's own. The page saves the viewer's choices per
// address, so a choice one test makes does not reach another.
async function ownSite(t) {
  const own = await serve(dist);
  t.after(() => own.close());
  return own.url;
}
// Flips the Reduce motion switch as a viewer does: opens Display, clicks the switch, closes Display.
async function flipReduceMotion(page) {
  await page.evaluate(`(() => {
    const display = document.querySelector('[data-panel="display"]');
    display.click(); document.getElementById('opt-motion')?.click(); display.click();
  })()`);
}
// The page's pixels once it has had time to settle the frame after a click or a new window size
// (a new height of the step card or the window reframes the view after 120 ms).
async function settledShot(page) {
  await sleep(400);
  await page.evaluate(frames(3));
  return decode(await page.screenshot());
}
// How many pixels of the drawing change in a second, once the page has settled.
async function drawingChange(page) {
  const before = await settledShot(page);
  await sleep(1000);
  return changedPixels(before, decode(await page.screenshot()), DRAWING);
}
// Moves the Spacing slider as a viewer does.
const setSpacing = percent => `(() => { const s = document.getElementById('explode'); s.value = ${percent}; s.dispatchEvent(new Event('input', {bubbles: true})); })()`;

test('the Reduce motion switch starts at the system setting and follows it', async t => {
  const url = await ownSite(t);
  const page = await browser.open(url);
  await page.waitFor(LOADED);
  const withoutPreference = await page.evaluate(MOTION_SWITCH);
  await page.emulateMedia({'prefers-reduced-motion': 'reduce'});
  await page.evaluate(frames(2));
  const afterSystemChange = await page.evaluate(MOTION_SWITCH);
  const reducing = await browser.open(url, {media: {'prefers-reduced-motion': 'reduce'}});
  await reducing.waitFor(LOADED);
  const withReduce = await reducing.evaluate(MOTION_SWITCH);

  assert.equal(withoutPreference, false);
  assert.equal(afterSystemChange, true);
  assert.equal(withReduce, true);
  assert.deepEqual([...page.errors, ...reducing.errors], []);
  await page.close(); await reducing.close();
});

test('with Reduce motion on, a step opens assembled and the drawing holds still', async t => {
  const url = await ownSite(t);
  // Three steps in a row that move parts: the page opens on the first, Next goes to the second
  // with the switch off and to the third with it on.
  const first = model.steps.findIndex((s, i) => s.movers.length && model.steps[i + 1]?.movers.length && model.steps[i + 2]?.movers.length);
  const page = await browser.open(`${url}#${model.steps[first].id}`);
  await page.waitFor(LOADED);
  await page.waitFor(`${SCRUB} === 1000`, 20000);

  const switchOff = {...await page.evaluate(NEXT), change: await drawingChange(page)};
  await page.waitFor(`${SCRUB} === 1000`, 20000);
  await flipReduceMotion(page);
  const switchOn = {...await page.evaluate(NEXT), change: await drawingChange(page)};
  await page.evaluate(click('replay'));
  const replaying = await page.evaluate(PLAYING);

  assert.equal(switchOff.scrub, 0, 'with the switch off, Next does not start the move');
  assert.equal(switchOff.playing, true);
  assert.ok(switchOff.change > 0, 'with the switch off, the drawing does not move after Next');
  assert.deepEqual(switchOn, {scrub: 1000, playing: false, change: 0});
  assert.equal(replaying, true, 'Replay does not play the move with the switch on');
  assert.deepEqual(page.errors, []);
  await page.close();
});

test('the Reduce motion switch shows the front page assembled and still, and stays on after a reload', async t => {
  const url = await ownSite(t);
  const page = await browser.open(url);
  await page.waitFor(LOADED);
  // The loop starts from the assembled printer and moves the Spacing slider as it explodes it.
  await page.waitFor(`${SPACING} > 0`, 15000);

  await flipReduceMotion(page);
  await page.evaluate(frames(2));
  const atFlip = await page.evaluate(SPACING);
  const change = await drawingChange(page);
  const again = await browser.open(url);
  await again.waitFor(LOADED);
  const onReload = {motion: await again.evaluate(MOTION_SWITCH), spacing: await again.evaluate(SPACING)};
  // The loop rests 2.5 s on the assembled printer before it explodes it.
  await sleep(4500);
  const pastTheRest = await again.evaluate(SPACING);

  assert.equal(atFlip, 0, 'the front page stays exploded after the switch is flipped on');
  assert.equal(change, 0, 'the front page moves after the switch is flipped on');
  assert.deepEqual(onReload, {motion: true, spacing: 0});
  assert.equal(pastTheRest, 0, 'the loop runs after a reload with the switch on');
  assert.deepEqual([...page.errors, ...again.errors], []);
  await page.close(); await again.close();
});

test('with Reduce motion on, the front page draws the printer at no spacing, also after the window changes size', async t => {
  const url = await ownSite(t);
  const page = await browser.open(url, {media: {'prefers-reduced-motion': 'reduce'}});
  await page.waitFor(LOADED);
  await sleep(1000);

  const onLoad = await settledShot(page);
  await page.resize(1200, 800);
  await settledShot(page);
  await page.resize(1400, 900);
  const resizedAndBack = await settledShot(page);
  // The Spacing slider does not move the camera: back at 0 it draws the same picture only if
  // that picture was drawn at no spacing.
  await page.evaluate(setSpacing(150));
  const spread = await settledShot(page);
  await page.evaluate(setSpacing(0));
  const closed = await settledShot(page);

  assert.equal(changedPixels(onLoad, resizedAndBack, DRAWING), 0, 'the drawing is another one after the window changed size and back');
  assert.ok(changedPixels(onLoad, spread, DRAWING) > 0, 'the Spacing slider does not change the drawing');
  assert.equal(changedPixels(onLoad, closed, DRAWING), 0, 'the front page is not drawn at no spacing');
  assert.deepEqual(page.errors, []);
  await page.close();
});

test('turning Reduce motion off on the front page starts the loop from the assembled printer', async t => {
  const url = await ownSite(t);
  const page = await browser.open(url, {media: {'prefers-reduced-motion': 'reduce'}});
  await page.waitFor(LOADED);
  // Twice the loop's rest on the assembled printer: a loop that had kept time unseen would be exploding it.
  await sleep(5000);

  await page.evaluate(click('motion-toggle'));
  await page.evaluate(frames(2));
  const atFlip = await page.evaluate(SPACING);
  await page.waitFor(`${SPACING} > 0`, 15000);

  assert.equal(atFlip, 0, 'the loop does not start from the assembled printer');
  assert.deepEqual(page.errors, []);
  await page.close();
});

test('the front page goes assembled and the switch goes on when the system turns reduce motion on', async t => {
  const url = await ownSite(t);
  const page = await browser.open(url);
  await page.waitFor(LOADED);
  await page.waitFor(`${SPACING} > 0`, 15000);

  await page.emulateMedia({'prefers-reduced-motion': 'reduce'});
  await page.evaluate(frames(2));
  const followed = {spacing: await page.evaluate(SPACING), motionSwitch: await page.evaluate(MOTION_SWITCH)};

  assert.deepEqual(followed, {spacing: 0, motionSwitch: true});
  assert.deepEqual(page.errors, []);
  await page.close();
});

test('the Reduce motion switch leaves a spacing the viewer has set', async t => {
  const url = await ownSite(t);
  const page = await browser.open(url);
  await page.waitFor(LOADED);
  await page.evaluate(setSpacing(120));

  await page.evaluate(click('motion-toggle'));
  await page.evaluate(frames(2));
  const switchedOn = await page.evaluate(SPACING);
  await page.evaluate(click('motion-toggle'));
  // The loop rests 2.5 s on the assembled printer before it explodes it.
  await sleep(4500);
  const switchedOff = await page.evaluate(SPACING);

  assert.equal(switchedOn, 120, 'the switch going on changes a spacing the viewer has set');
  assert.equal(switchedOff, 120, 'the switch going off changes a spacing the viewer has set');
  assert.deepEqual(page.errors, []);
  await page.close();
});

test('with Reduce motion on, the last step drops no confetti and holds still, also on Replay', async t => {
  const url = await ownSite(t);
  const last = model.steps.at(-1);
  assert.equal(last.finale, true);
  const page = await browser.open(`${url}#${last.id}`);
  await page.waitFor(LOADED);
  const confettiSwitchOff = await page.evaluate(CONFETTI);
  const changeSwitchOff = await drawingChange(page);

  await flipReduceMotion(page);
  const confettiAtFlip = await page.evaluate(CONFETTI);
  const changeAfterFlip = await drawingChange(page);
  const again = await browser.open(`${url}#${last.id}`);
  await again.waitFor(LOADED);
  const confettiSwitchOn = await again.evaluate(CONFETTI);
  const changeSwitchOn = await drawingChange(again);
  await again.evaluate(click('replay'));
  const confettiOnReplay = await again.evaluate(CONFETTI);
  const changeOnReplay = await drawingChange(again);

  assert.equal(confettiSwitchOff, 90);
  assert.ok(changeSwitchOff > 0, 'with the switch off, the last step does not turn the printer');
  assert.deepEqual({confettiAtFlip, changeAfterFlip}, {confettiAtFlip: 0, changeAfterFlip: 0});
  assert.deepEqual({confettiSwitchOn, changeSwitchOn}, {confettiSwitchOn: 0, changeSwitchOn: 0});
  assert.deepEqual({confettiOnReplay, changeOnReplay}, {confettiOnReplay: 0, changeOnReplay: 0});
  assert.deepEqual([...page.errors, ...again.errors], []);
  await page.close(); await again.close();
});

test('the Reduce motion switch saves only a choice that differs from the system, and stops the panel switches sliding', async t => {
  const url = await ownSite(t);
  const state = async page => ({stored: await page.evaluate(STORED_MOTION), transition: await page.evaluate(SWITCH_TRANSITION)});
  const page = await browser.open(url);
  await page.waitFor(LOADED);
  await flipReduceMotion(page);
  const onAgainstSystem = await state(page);
  await flipReduceMotion(page);
  const offWithSystem = await state(page);
  const reducing = await browser.open(url, {media: {'prefers-reduced-motion': 'reduce'}});
  await reducing.waitFor(LOADED);
  await flipReduceMotion(reducing);
  const offAgainstSystem = await state(reducing);
  await flipReduceMotion(reducing);
  const onWithSystem = await state(reducing);

  assert.deepEqual(onAgainstSystem, {stored: 'reduce', transition: '0s'});
  assert.deepEqual(offWithSystem, {stored: null, transition: '0.15s'});
  assert.deepEqual(offAgainstSystem, {stored: 'full', transition: '0.15s'});
  assert.deepEqual(onWithSystem, {stored: null, transition: '0s'});
  assert.deepEqual([...page.errors, ...reducing.errors], []);
  await page.close(); await reducing.close();
});

test('Reset everything keeps the Reduce motion switch on', async t => {
  const url = await ownSite(t);
  const page = await browser.open(url);
  await page.waitFor(LOADED);
  await flipReduceMotion(page);

  await page.evaluate(click('reset-all'));

  assert.equal(await page.evaluate(MOTION_SWITCH), true);
  assert.equal(await page.evaluate(STORED_MOTION), 'reduce');
  assert.deepEqual(page.errors, []);
  await page.close();
});

// The Reduce motion button in the top bar: whether it is pressed, its hover text, and whether its slash shows.
const MOTION_BUTTON = `(() => {
  const b = document.getElementById('motion-toggle');
  return b && {pressed: b.getAttribute('aria-pressed'), title: b.title, slash: getComputedStyle(b.querySelector('.slash')).display !== 'none'};
})()`;

test('the top bar Reduce motion button and the Display switch show the same choice', async t => {
  const url = await ownSite(t);
  const reducing = await browser.open(url, {media: {'prefers-reduced-motion': 'reduce'}});
  await reducing.waitFor(LOADED);
  const withReduce = await reducing.evaluate(MOTION_BUTTON);
  const page = await browser.open(url);
  await page.waitFor(LOADED);
  const withoutPreference = await page.evaluate(MOTION_BUTTON);

  await page.evaluate(`document.getElementById('motion-toggle')?.click()`);
  const afterClick = {button: await page.evaluate(MOTION_BUTTON), motionSwitch: await page.evaluate(MOTION_SWITCH), stored: await page.evaluate(STORED_MOTION)};
  await flipReduceMotion(page);
  const afterSwitchOff = {button: await page.evaluate(MOTION_BUTTON), stored: await page.evaluate(STORED_MOTION)};

  assert.deepEqual(withReduce, {pressed: 'true', title: 'Reduce motion: on (system setting)', slash: true});
  assert.deepEqual(withoutPreference, {pressed: 'false', title: 'Reduce motion: off (system setting)', slash: false});
  assert.deepEqual(afterClick, {button: {pressed: 'true', title: 'Reduce motion: on', slash: true}, motionSwitch: true, stored: 'reduce'});
  assert.deepEqual(afterSwitchOff, {button: {pressed: 'false', title: 'Reduce motion: off (system setting)', slash: false}, stored: null});
  assert.deepEqual([...reducing.errors, ...page.errors], []);
  await reducing.close(); await page.close();
});

test('the top bar Reduce motion button shows the front page assembled, and the next step opens assembled', async t => {
  const url = await ownSite(t);
  assert.ok(model.steps[1].movers.length, 'the second step moves no parts');
  const page = await browser.open(url);
  await page.waitFor(LOADED);
  await page.waitFor(`${SPACING} > 0`, 15000);

  await page.evaluate(`document.getElementById('motion-toggle')?.click()`);
  await page.evaluate(frames(2));
  const atClick = await page.evaluate(SPACING);
  await sleep(500);
  await page.evaluate(frames(3));
  const halfASecondLater = await page.evaluate(SPACING);
  await page.evaluate(click('start-building'));
  const next = await page.evaluate(NEXT);

  assert.deepEqual({atClick, halfASecondLater}, {atClick: 0, halfASecondLater: 0}, 'the front page stays exploded after the button is clicked');
  assert.deepEqual(next, {scrub: 1000, playing: false});
  assert.deepEqual(page.errors, []);
  await page.close();
});
