// ABOUTME: Checks the built model (build/model.json) against the structure of the assembly manual:
// ABOUTME: chapters and their page ranges, step ids, part kinds, non-CAD items, parents, the final step, a travel path.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {loadParts, pointsInside} = require('./support/model-geometry.cjs');

// The manual's table of contents (p.3): chapter title, first page, last page.
const CONTENTS = [
  ['Frame', 10, 11], ['Rubber Feet', 12, 13], ['X Gantry', 14, 38], ['XZ Axis', 39, 65], ['Gantry Deracking', 66, 66],
  ['Y Axis', 67, 100], ['Heatbed', 101, 101], ['Door Puller', 102, 108], ['X Carriage', 109, 115], ['XZ Belts', 116, 116],
  ['Stealthburner', 117, 117], ['SuperPINDA', 118, 121], ['Front Grill & Screen', 122, 130], ['Power Supply', 131, 131],
  ['Electronics', 132, 146], ['Panels', 147, 156], ['Accessories', 157, 160], ['Next Steps', 161, 161]
];

const file = path.join(__dirname, '../build/model.json');
if (!fs.existsSync(file)) throw Error('build/model.json is missing: run `npm run build` first');
const model = JSON.parse(fs.readFileSync(file, 'utf8'));
const {parts, steps, kinds} = model;

test('the chapters are the manual\'s, in the manual\'s order', () => {
  const chapters = [...new Set(steps.map(s => s.chapter))];

  assert.deepEqual(chapters, CONTENTS.map(([title]) => title));
});

test('every step cites pages inside its chapter', () => {
  const range = new Map(CONTENTS.map(([title, first, last]) => [title, [first, last]]));

  const outside = steps.filter(s => !range.has(s.chapter) || s.pages.some(p => p < range.get(s.chapter)[0] || p > range.get(s.chapter)[1]));

  assert.deepEqual(outside.map(s => `${s.id}: ${s.chapter} pp. ${s.pages.join(', ')}`), []);
});

test('step ids are unique, because each is a link address', () => {
  const seen = new Set(), repeated = steps.map(s => s.id).filter(id => seen.size === seen.add(id).size);

  assert.deepEqual(repeated, []);
});

test('every step has a section, a title and text', () => {
  const incomplete = steps.filter(s => !s.section || !s.title || !s.text?.length || s.text.some(t => !t.trim()));

  assert.deepEqual(incomplete.map(s => s.id), []);
});

test('every part has a kind the parts list can name', () => {
  const unknown = parts.filter(p => !kinds[p.kind]);

  assert.deepEqual(unknown.map(p => `${p.id}: ${p.kind}`), []);
});

test('every step that names an item not in the CAD agrees on whether it is reused', () => {
  // The parts list keys these items by name and counts a reused one differently.
  const reused = new Map(), disagreeing = new Set();
  for (const s of model.steps) for (const x of s.extras || []) {
    if (reused.has(x.name) && reused.get(x.name) !== !!x.reused) disagreeing.add(x.name);
    reused.set(x.name, !!x.reused);
  }

  assert.deepEqual([...disagreeing], []);
});

test('a part joins the build no earlier than the part that carries it', () => {
  const joins = new Map();
  steps.forEach((s, i) => {
    for (const m of s.movers) if (!m.again && !joins.has(m.id)) joins.set(m.id, i);
    for (const id of s.bench || []) if (!joins.has(id)) joins.set(id, i);
  });

  const early = parts.filter(p => p.parent && joins.get(p.id) < joins.get(p.parent));

  assert.deepEqual(early.map(p => `${p.id} (step ${joins.get(p.id) + 1}) before ${p.parent} (step ${joins.get(p.parent) + 1})`), []);
});

test('a step hides only parts that have joined the build by then', () => {
  const joins = new Map();
  steps.forEach((s, i) => {
    for (const m of s.movers) if (!m.again && !joins.has(m.id)) joins.set(m.id, i);
    for (const id of s.bench || []) if (!joins.has(id)) joins.set(id, i);
  });

  const early = steps.flatMap((s, i) => (s.hide || []).filter(id => !(joins.get(id) < i)).map(id => `${s.id} hides ${id}`));

  assert.deepEqual(early, []);
});

test('the ADXL mount does not pass through the expansion joint it clamps on its way in', () => {
  const meshes = loadParts(path.dirname(file));
  const mount = meshes.get('acc-adxl-mount');
  const overlaps = (a, b) => [0, 1, 2].every(k => a.box[0][k] < b.box[1][k] && b.box[0][k] < a.box[1][k]);
  const joints = [...meshes.values()].filter(p => p.id.startsWith('bed-joint-') && overlaps(p, mount));
  assert.equal(joints.length, 1, 'the mount should sit around one expansion joint');
  const vec = steps.find(s => s.id === 'acc-adxl-mount').movers.find(m => m.id === 'acc-adxl-mount').vec;
  // How far the joint reaches into the mount's solid with the mount `left` of its travel still to go.
  const overlap = left => pointsInside(mount, joints[0].positions, vec.map(x => x * left));

  const installed = overlap(0), onTheWay = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map(overlap);

  assert.ok(Math.max(...onTheWay) <= installed, `on its way in the mount overlaps the joint at up to ${Math.max(...onTheWay)} of the joint's mesh points, against ${installed} once it is clamped on`);
});

test('the last step is the finale', () => {
  const finales = steps.filter(s => s.finale).map(s => s.id);

  assert.deepEqual(finales, [steps.at(-1).id]);
  assert.equal(steps.at(-1).chapter, 'Next Steps');
});
