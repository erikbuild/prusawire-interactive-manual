// ABOUTME: Checks the built model (build/model.json) against the structure of the assembly manual:
// ABOUTME: chapters and their page ranges, step ids, part kinds, non-CAD items, parents, the final step, a travel path, the pulley alignment tools.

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

// ---------- pulley alignment tools ----------
// The CAD has the tools lying on the bed. A pulley step draws one standing on the motor, so these
// tests check where it stands against the motor and the pulley, which are where the CAD has them.
// `shaft` is the direction the motor's shaft points in.
const ALIGNMENTS = [
  {step: 'xz-x-pulley', tool: 'xz-x-align-tool', screw: 'xz-x-align-screw', motor: 'xz-x-motor', pulley: 'xz-x-pulley', shaft: [0, 1, 0]},
  {step: 'xz-z-pulley', tool: 'xz-z-align-tool', screw: 'xz-z-align-screw', motor: 'xz-z-motor', pulley: 'xz-z-pulley', shaft: [0, 1, 0]},
  {step: 'y-motor-pulley', tool: 'y-align-tool', screw: 'y-align-screw', motor: 'y-motor', pulley: 'y-motor-pulley', shaft: [0, 0, 1]}
];
const along = (v, shaft) => v[0] * shaft[0] + v[1] * shaft[1] + v[2] * shaft[2];
// The mesh points of a part as [how far along the shaft, how far from the line through `centre` along the shaft].
const aboutAxis = (part, centre, shaft) => {
  const out = [];
  for (let v = 0; v < part.positions.length; v += 3) {
    const d = [0, 1, 2].map(k => part.positions[v + k] - centre[k]), t = along(d, shaft);
    out.push([t + along(centre, shaft), Math.hypot(...d.map((x, k) => x - t * shaft[k]))]);
  }
  return out;
};
const boxCentre = part => part.box[0].map((v, k) => (v + part.box[1][k]) / 2);
// The mesh points of `part` that lie in the box of `solid` grown by `margin`: the only ones that can be inside it.
const pointsNear = (part, solid, margin) => {
  const out = [];
  for (let v = 0; v < part.positions.length; v += 3) {
    if ([0, 1, 2].every(k => part.positions[v + k] > solid.box[0][k] - margin && part.positions[v + k] < solid.box[1][k] + margin)) out.push(part.positions[v], part.positions[v + 1], part.positions[v + 2]);
  }
  return out;
};
// How many mesh points of `part` are inside `base`, and of `base` inside `part`, with `part`
// `lift` mm further out along the shaft than the step draws it.
const overlap = (part, base, shaft, lift) => {
  const out = shaft.map(x => x * lift), back = shaft.map(x => -x * lift);
  return pointsInside(base, pointsNear(part, base, 1), back) + pointsInside(part, pointsNear(base, part, 1), out);
};
const alignmentParts = a => {
  const meshes = loadParts(path.dirname(file));
  for (const id of [a.tool, a.screw, a.motor, a.pulley]) assert.ok(meshes.has(id), `the model has no part ${id}`);
  return {tool: meshes.get(a.tool), screw: meshes.get(a.screw), motor: meshes.get(a.motor), pulley: meshes.get(a.pulley)};
};

for (const a of ALIGNMENTS) {
  test(`${a.step}: the alignment tool and its screw are temporary parts on the motor, and the step moves them in`, () => {
    const step = steps.find(s => s.id === a.step), byId = new Map(parts.map(p => [p.id, p]));

    const moved = [a.tool, a.screw].map(id => step.movers.some(m => m.id === id && !m.again));
    const temporary = [a.tool, a.screw].map(id => byId.get(id)?.temporary);
    const carriedBy = [a.tool, a.screw].map(id => byId.get(id)?.parent);
    // Drawn parts are listed as what the step moves, not also as items that are not drawn.
    const listedAsNotDrawn = (step.extras || []).map(x => x.name).filter(name => /alignment tool|M3x30/.test(name));

    assert.deepEqual({moved, temporary, carriedBy, listedAsNotDrawn}, {moved: [true, true], temporary: [true, true], carriedBy: [a.motor, a.motor], listedAsNotDrawn: []});
  });

  test(`${a.step}: the alignment tool stands on the motor's face`, () => {
    const {tool, motor} = alignmentParts(a);

    const lifted = overlap(tool, motor, a.shaft, 0.02), pushedIn = overlap(tool, motor, a.shaft, -0.02);

    assert.equal(lifted, 0, 'the tool cuts into the motor');
    assert.ok(pushedIn > 0, 'the tool floats above the motor');
  });

  test(`${a.step}: the screw comes in along the shaft and its head rests in the alignment tool`, () => {
    const {tool, screw} = alignmentParts(a);
    const {vec} = steps.find(s => s.id === a.step).movers.find(m => m.id === a.screw);

    const travel = vec.map(x => +(x / Math.hypot(...vec)).toFixed(3));
    const lifted = overlap(screw, tool, a.shaft, 0.02), pushedIn = overlap(screw, tool, a.shaft, -0.02);

    assert.deepEqual(travel, a.shaft, 'the screw does not start out along the shaft, head first');
    assert.equal(lifted, 0, 'the screw cuts into the tool');
    assert.ok(pushedIn > 0, 'the screw\'s head floats above its seat in the tool');
  });

  test(`${a.step}: the alignment tool's screw points down a screw hole of the motor`, () => {
    const {screw, motor} = alignmentParts(a);
    const reach = [screw.box[0], screw.box[1]].map(corner => along(corner, a.shaft)).sort((x, y) => x - y);

    // The motor's mesh points within 2 mm of the screw's axis, as far in as the screw reaches:
    // the mouth of the hole it goes into.
    const mouth = aboutAxis(motor, boxCentre(screw), a.shaft).filter(([t, r]) => r < 2 && t > reach[0] - 0.01 && t < reach[1]).map(([, r]) => r);

    assert.ok(mouth.length >= 8, `the motor has ${mouth.length} mesh points around the screw's axis: no hole there`);
    // An M3 thread hole is drawn 2.5 mm wide.
    assert.deepEqual(mouth.filter(r => Math.abs(r - 1.25) > 0.02).map(r => +r.toFixed(2)), [], 'the motor\'s points around the screw are not on a 2.5 mm hole about the screw\'s axis');
  });

  test(`${a.step}: the alignment tool's notch is level with the pulley's teeth`, () => {
    const {tool, pulley} = alignmentParts(a);
    const shaftCentre = boxCentre(pulley);
    // The lip of the notch is the face of the tool nearest to the shaft. The pulley's flanges
    // are what it has further out than the tips of its teeth, which are 4.84 mm from the shaft.
    const toolPoints = aboutAxis(tool, shaftCentre, a.shaft), nearest = Math.min(...toolPoints.map(([, r]) => r));
    assert.ok(nearest > 4.84 && nearest < 6.9, `the tool comes to ${nearest.toFixed(2)} mm from the shaft: not between the flanges, clear of the teeth`);
    const lip = toolPoints.filter(([, r]) => r < nearest + 0.05).map(([t]) => t);
    const lipLow = Math.min(...lip), lipHigh = Math.max(...lip), middle = (lipLow + lipHigh) / 2;
    const flanges = aboutAxis(pulley, shaftCentre, a.shaft).filter(([, r]) => r > 5.5).map(([t]) => t);

    const below = lipLow - Math.max(...flanges.filter(t => t < middle)), above = Math.min(...flanges.filter(t => t > middle)) - lipHigh;

    assert.ok(below > 0 && above > 0, `the lip overlaps a flange: ${below.toFixed(2)} mm clear below, ${above.toFixed(2)} mm above`);
    assert.ok(Math.abs(below - above) < 0.2, `the lip is not in the middle of the teeth: ${below.toFixed(2)} mm clear below, ${above.toFixed(2)} mm above`);
  });
}

test('the last step is the finale', () => {
  const finales = steps.filter(s => s.finale).map(s => s.id);

  assert.deepEqual(finales, [steps.at(-1).id]);
  assert.equal(steps.at(-1).chapter, 'Next Steps');
});
