// ABOUTME: Tests the STEP reader, tools/step/convert_ocp.py, on a STEP of one box written by OpenCascade.
// ABOUTME: Needs the Python environment from `npm run setup`.

const test = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.join(__dirname, '..');
const python = path.join(root, '.venv/bin/python');
const CONVERT = path.join(root, 'tools/step/convert_ocp.py');
if (!fs.existsSync(python)) throw Error('.venv/bin/python is missing: run `npm run setup` first');

// Writes a STEP holding a single 10 x 20 x 30 mm box with a corner at the origin.
const WRITE_BOX = `
import sys
from OCP.BRepPrimAPI import BRepPrimAPI_MakeBox
from OCP.STEPControl import STEPControl_Writer, STEPControl_AsIs
from OCP.IFSelect import IFSelect_RetDone
writer = STEPControl_Writer()
writer.Transfer(BRepPrimAPI_MakeBox(10.0, 20.0, 30.0).Shape(), STEPControl_AsIs)
if writer.Write(sys.argv[1]) != IFSelect_RetDone: raise SystemExit('STEP write failed')
`;

// An empty directory that is removed when the test ends.
function scratch(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'step-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true, maxRetries: 3}));
  return dir;
}

// Asserts that a converter output describes the one box of WRITE_BOX.
function assertOneBox(file) {
  const {protos, instances} = JSON.parse(fs.readFileSync(file, 'utf8'));
  assert.equal(protos.length, 1);
  assert.equal(instances.length, 1);
  assert.deepEqual(instances[0].bbox, [[0, 0, 0], [10, 20, 30]]);
}

test('the STEP reader writes its output into a folder that does not exist yet', t => {
  const dir = scratch(t);
  const step = path.join(dir, 'box.step');
  const out = path.join(dir, 'not-yet', 'assembly.json');
  execFileSync(python, ['-c', WRITE_BOX, step], {stdio: 'pipe'});

  execFileSync(python, [CONVERT, step, out], {stdio: 'pipe'});

  assertOneBox(out);
});

test('the STEP reader writes an output named without a folder into the current folder', t => {
  const dir = scratch(t);
  execFileSync(python, ['-c', WRITE_BOX, 'box.step'], {cwd: dir, stdio: 'pipe'});

  execFileSync(python, [CONVERT, 'box.step', 'assembly.json'], {cwd: dir, stdio: 'pipe'});

  assertOneBox(path.join(dir, 'assembly.json'));
});
