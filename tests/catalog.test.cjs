// ABOUTME: Tests for the catalog helpers chapters use to pick CAD instances and describe steps,
// ABOUTME: and for the chapter loader. Runs against a five-instance fixture assembly.

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const catalog = require('../tools/catalog.cjs');
const assembly = require('./fixtures/assembly.cjs');

const chaptersDir = path.join(__dirname, 'fixtures/chapters');
const PLATE = 0, BRACKET = 1, SCREW_IN_BRACKET = 2, SCREW_IN_PLATE = 3, WEDGE = 4;

test('pick returns the instances whose tree path matches', () => {
  const {pick} = catalog.helpers(assembly());

  const screws = pick(/Hardware:1\/M3x10 SHCS/);

  assert.deepEqual(screws, [SCREW_IN_BRACKET, SCREW_IN_PLATE]);
});

test('pick refuses a count the CAD does not have', () => {
  const {pick} = catalog.helpers(assembly());

  assert.throws(() => pick(/M3x10 SHCS/, 3), /expected 3 instances, found 2/);
});

test('free leaves out instances an earlier part took', () => {
  const {add, free} = catalog.helpers(assembly());
  add('first-screw', 'M3x10 SHCS', SCREW_IN_BRACKET, 'bolt');

  const left = free(/M3x10 SHCS/);

  assert.deepEqual(left, [SCREW_IN_PLATE]);
  assert.throws(() => free(/M3x10 SHCS/, 2), /expected 2 free instances, found 1/);
});

test('at returns the instance nearest to a point', () => {
  const {at} = catalog.helpers(assembly());

  assert.equal(at(/M3x10 SHCS/, [80, 80, 0]), SCREW_IN_PLATE);
  assert.equal(at(/M3x10 SHCS/, [15, 15, 0]), SCREW_IN_BRACKET);
});

test('add records the part and refuses a missing instance', () => {
  const {add, parts} = catalog.helpers(assembly());

  const id = add('plate', 'Plate', PLATE, 'primary', {note: 'base'});

  assert.equal(id, 'plate');
  assert.deepEqual(parts, [{id: 'plate', name: 'Plate', inst: [PLATE], kind: 'primary', note: 'base'}]);
  assert.throws(() => add('ghost', 'Ghost', [undefined], 'misc'), /ghost: missing instance/);
});

test('a temporary part borrows its instances: free still offers them', () => {
  const {add, free, parts} = catalog.helpers(assembly());

  add('holding-screw', 'M3x10 SHCS', SCREW_IN_BRACKET, 'bolt', {temporary: true});

  assert.deepEqual(free(/M3x10 SHCS/), [SCREW_IN_BRACKET, SCREW_IN_PLATE]);
  assert.deepEqual(parts, [{id: 'holding-screw', name: 'M3x10 SHCS', inst: [SCREW_IN_BRACKET], kind: 'bolt', temporary: true}]);
});

test('placement is the move that carries one frame onto another', () => {
  const {placement} = catalog.helpers(assembly());
  // Moves a 3x4 matrix's point, rounded to a thousandth.
  const moved = (m, [x, y, z]) => [0, 4, 8].map(r => +(m[r] * x + m[r + 1] * y + m[r + 2] * z + m[r + 3]).toFixed(3) + 0);

  // From a frame at the origin with its axis up z and its turn fixed along x, to a frame at
  // (10, 0, 0) with its axis along y and its turn fixed along z.
  const m = placement({at: [0, 0, 0], up: [0, 0, 5], toward: [3, 0, 0]}, {at: [10, 0, 0], up: [0, 2, 0], toward: [10, 0, 7]});

  assert.deepEqual(moved(m, [0, 0, 0]), [10, 0, 0], 'the frame\'s point');
  assert.deepEqual(moved(m, [0, 0, 1]), [10, 1, 0], 'a point up the axis');
  assert.deepEqual(moved(m, [1, 0, 0]), [10, 0, 1], 'a point toward the turn');
  assert.deepEqual(moved(m, [0, 1, 0]), [11, 0, 0], 'a point across both: the move keeps handedness');
});

test('placement fixes the turn by the part of `toward` that is across the axis', () => {
  const {placement} = catalog.helpers(assembly());
  const moved = (m, [x, y, z]) => [0, 4, 8].map(r => +(m[r] * x + m[r + 1] * y + m[r + 2] * z + m[r + 3]).toFixed(3) + 0);

  // `toward` is off the axis and also 4 up it on one side, 9 up it on the other.
  const m = placement({at: [1, 1, 1], up: [0, 0, 1], toward: [3, 1, 5]}, {at: [1, 1, 1], up: [0, 0, 1], toward: [1, 6, 10]});

  assert.deepEqual(moved(m, [2, 1, 1]), [1, 2, 1], 'a quarter turn about the axis through (1, 1)');
  assert.deepEqual(moved(m, [1, 1, 4]), [1, 1, 4], 'a point on the axis stays');
});

test('each makes one numbered part per instance with per-instance extras', () => {
  const {each, parts} = catalog.helpers(assembly());

  const ids = each('screw', 'M3x10 SHCS', [SCREW_IN_BRACKET, SCREW_IN_PLATE], 'bolt', i => ({note: `instance ${i}`}));

  assert.deepEqual(ids, ['screw-1', 'screw-2']);
  assert.deepEqual(parts.map(p => [p.id, p.inst, p.note]), [['screw-1', [SCREW_IN_BRACKET], 'instance 2'], ['screw-2', [SCREW_IN_PLATE], 'instance 3']]);
});

test('hostOf picks the smallest host that holds the centre', () => {
  const {hostOf} = catalog.helpers(assembly());
  const hosts = [['plate', PLATE], ['bracket', BRACKET]];

  assert.equal(hostOf(SCREW_IN_BRACKET, hosts), 'bracket');
  assert.equal(hostOf(SCREW_IN_PLATE, hosts), 'plate');
  assert.throws(() => hostOf(SCREW_IN_PLATE, [['bracket', BRACKET]]), /no host for instance 3 M3x10 SHCS:2/);
});

test('meshVolume is the volume the solid encloses, wherever it is placed', () => {
  const asm = assembly();
  asm.instances[WEDGE].matrix = [0, -1, 0, 50, 1, 0, 0, 20, 0, 0, 1, 5];
  const {meshVolume} = catalog.helpers(asm);

  assert.equal(meshVolume(WEDGE), 36);
});

test('part returns the record and refuses an unknown id', () => {
  const {add, part} = catalog.helpers(assembly());
  add('plate', 'Plate', PLATE, 'primary');

  assert.equal(part('plate').name, 'Plate');
  assert.throws(() => part('missing'), /unknown part missing/);
});

test('auto staggers fasteners that travel along their own axis', () => {
  const {auto} = catalog.helpers(assembly());

  const movers = auto(['a', 'b'], 1, 0.25, 0.5);

  assert.deepEqual(movers, [{id: 'a', vec: 'auto', phase: 1, delay: 0.5}, {id: 'b', vec: 'auto', phase: 1, delay: 0.75}]);
});

test('move gives every part the same start offset, for one id or several', () => {
  const {move} = catalog.helpers(assembly());

  assert.deepEqual(move('a', [0, 0, 50]), [{id: 'a', vec: [0, 0, 50], phase: 0, delay: 0}]);
  assert.deepEqual(move(['a', 'b'], [10, 0, 0], 2, 0.5), [{id: 'a', vec: [10, 0, 0], phase: 2, delay: 0}, {id: 'b', vec: [10, 0, 0], phase: 2, delay: 0.5}]);
});

test('chapters load in file order and tag their steps with the chapter title', () => {
  const {parts, steps, kinds} = catalog(assembly(), {chaptersDir, only: null});

  assert.deepEqual(steps.map(s => [s.chapter, s.id, s.pages]), [['Frame', 'frame-bracket', [10]], ['Hardware', 'hardware-screws', [11, 12]]]);
  assert.deepEqual(parts.map(p => [p.id, p.parent]), [['plate', undefined], ['bracket', 'plate'], ['screw-1', 'bracket'], ['screw-2', 'plate']]);
  assert.equal(kinds.bolt, 'Screws');
});

test('a chapter names a finished sub-assembly for later chapters through assemblies', () => {
  const {steps} = catalog(assembly(), {chaptersDir, only: null});

  assert.deepEqual(steps.find(s => s.id === 'hardware-screws').focus, ['plate']);
});

test('only limits the build to the named chapters', () => {
  const {parts, steps} = catalog(assembly(), {chaptersDir, only: ['01']});

  assert.deepEqual(steps.map(s => s.id), ['frame-bracket']);
  assert.deepEqual(parts.map(p => p.id), ['plate', 'bracket']);
});

test('the CHAPTERS environment variable names the chapters when only is not given', t => {
  process.env.CHAPTERS = '01';
  t.after(() => { delete process.env.CHAPTERS; });

  const {steps} = catalog(assembly(), {chaptersDir});

  assert.deepEqual(steps.map(s => s.id), ['frame-bracket']);
});

test('a chapter file without a chapter title is refused by name', () => {
  const untitled = path.join(__dirname, 'fixtures/untitled');

  assert.throws(() => catalog(assembly(), {chaptersDir: untitled, only: null}), /01-untitled\.cjs: no chapter title/);
});
