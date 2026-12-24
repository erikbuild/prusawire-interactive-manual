// ABOUTME: Tests tools/snap.cjs: which steps it renders for a chapter title, a section name or a
// ABOUTME: step id, and that a step leaves out the parts it hides and the temporary parts of other steps. Runs the script on a two-triangle model.

const test = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const {decode} = require('./support/png.cjs');

const root = path.join(__dirname, '..');
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

// A step of the test model, with the fields every step has.
const step = (id, chapter, section, fields) => ({id, chapter, section, title: section, pages: [1], movers: [], ...fields});
// Both triangles on the bench, both on the printer, and the small one hidden.
const THREE_STEPS = [
  step('bench-step', 'Chapter A', 'Section One', {bench: ['large', 'small']}),
  step('shown-step', 'Chapter B', 'Section Two', {focus: ['large']}),
  step('hidden-step', 'Chapter B', 'Section Three', {focus: ['large'], hide: ['small']})
];

// Writes a model where snap.cjs looks for it and returns the directory name relative to the
// repository root. The model is a large triangle with a small one floating above it.
// `smallFields` adds fields to the small triangle's part record.
function writeModel(t, steps = THREE_STEPS, smallFields = {}) {
  const buildOut = `build/test-snap-${process.pid}`;
  const dir = path.join(root, buildOut);
  const large = new Float32Array([0, 0, 0, 100, 0, 0, 0, 100, 0]), small = new Float32Array([10, 10, 5, 20, 10, 5, 10, 20, 5]);
  const index = new Uint32Array([0, 1, 2]), edges = new Uint32Array([0, 1, 1, 2, 2, 0]);
  const bin = Buffer.concat([large, small, index, index, edges, edges].map(a => Buffer.from(a.buffer)));
  const model = {
    parts: [
      {id: 'large', name: 'Large', kind: 'misc', parent: null, box: [[0, 0, 0], [100, 100, 0]], pos: [0, 9], idx: [72, 3], edges: [96, 6]},
      {id: 'small', name: 'Small', kind: 'misc', parent: null, box: [[10, 10, 5], [20, 20, 5]], pos: [36, 9], idx: [84, 3], edges: [120, 6], ...smallFields}
    ],
    steps
  };
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(path.join(dir, 'model.json'), JSON.stringify(model));
  fs.writeFileSync(path.join(dir, 'model.bin.gz.b64'), zlib.gzipSync(bin).toString('base64'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  return buildOut;
}

// The snapshot files snap.cjs reports for the given arguments.
function snap(buildOut, ...args) {
  const out = execFileSync('node', ['tools/snap.cjs', ...args], {cwd: root, env: {...process.env, BUILD_OUT: buildOut}, encoding: 'utf8'});
  return out.trim().split('\n').map(line => line.split(' · ')[0]);
}

// The number of pixels snap.cjs drew as part edges (its darkest ink).
function edgePixels(file) {
  const {pixels, channels} = decode(fs.readFileSync(path.join(root, file)));
  let count = 0;
  for (let i = 0; i < pixels.length; i += channels) if (pixels[i] < 80 && pixels[i + 1] < 80 && pixels[i + 2] < 80) count++;
  return count;
}

test('a chapter title renders the steps of that chapter', t => {
  const buildOut = writeModel(t);

  const files = snap(buildOut, 'Chapter B');

  assert.deepEqual(files, [`${buildOut}/snap/002-shown-step.png`, `${buildOut}/snap/003-hidden-step.png`]);
  assert.deepEqual(fs.readFileSync(path.join(root, files[0])).subarray(0, 8), PNG_SIGNATURE);
});

test('a section name, a step id and a step number each render their step', t => {
  const buildOut = writeModel(t);

  assert.deepEqual(snap(buildOut, 'Section Two'), [`${buildOut}/snap/002-shown-step.png`]);
  assert.deepEqual(snap(buildOut, 'bench-step'), [`${buildOut}/snap/001-bench-step.png`]);
  assert.deepEqual(snap(buildOut, '3'), [`${buildOut}/snap/003-hidden-step.png`]);
});

test('no argument renders every step', t => {
  const buildOut = writeModel(t);

  assert.deepEqual(snap(buildOut), [`${buildOut}/snap/001-bench-step.png`, `${buildOut}/snap/002-shown-step.png`, `${buildOut}/snap/003-hidden-step.png`]);
});

test('a step leaves out the parts it hides', t => {
  const buildOut = writeModel(t);

  const [shown] = snap(buildOut, 'shown-step'), [hidden] = snap(buildOut, 'hidden-step');

  assert.ok(edgePixels(hidden) > 0, 'the large triangle is not drawn');
  assert.ok(edgePixels(hidden) < edgePixels(shown), `the hidden part is still drawn: ${edgePixels(hidden)} edge pixels with it hidden, ${edgePixels(shown)} with it shown`);
});

test('a sub-assembly moved again on the bench stays off the printer until a step carries it there', t => {
  const again = vec => [{id: 'small', vec, phase: 0, delay: 0, again: true}];
  const buildOut = writeModel(t, [
    step('build', 'Chapter A', 'Build', {bench: ['large', 'small']}),
    step('rework', 'Chapter A', 'Rework', {bench: ['small'], movers: again([0, 0, 10])}),
    step('before-carry', 'Chapter B', 'Before', {focus: ['large']}),
    step('carry', 'Chapter B', 'Carry', {focus: ['large'], movers: again([0, 0, 30])}),
    step('after-carry', 'Chapter B', 'After', {focus: ['large']})
  ]);

  const [before] = snap(buildOut, 'before-carry'), [after] = snap(buildOut, 'after-carry');

  assert.ok(edgePixels(before) > 0, 'the large triangle is not drawn');
  assert.ok(edgePixels(before) < edgePixels(after), `the small triangle is on the printer before it is carried there: ${edgePixels(before)} edge pixels before, ${edgePixels(after)} after`);
});

test('a temporary part is left out of the steps after the one that moves it', t => {
  const buildOut = writeModel(t, [
    step('base', 'Chapter A', 'Base', {bench: ['large']}),
    step('use', 'Chapter A', 'Use', {focus: ['large'], movers: [{id: 'small', vec: [0, 0, 10], phase: 0, delay: 0}]}),
    step('after', 'Chapter A', 'After', {focus: ['large']}),
    step('after-hidden', 'Chapter A', 'After hidden', {focus: ['large'], hide: ['small']})
  ], {temporary: true});

  const [after] = snap(buildOut, 'after'), [afterHidden] = snap(buildOut, 'after-hidden');

  assert.ok(edgePixels(after) > 0, 'the large triangle is not drawn');
  assert.equal(edgePixels(after), edgePixels(afterHidden), 'the step after draws more than the same step with the temporary part hidden');
});
