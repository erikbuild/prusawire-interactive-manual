// ABOUTME: Stands a pulley alignment tool and the M3x30 SHCS that holds it on a stepper motor's face, for
// ABOUTME: the step that sets the pulley (manual pp. 43, 49, 70). The CAD has the tools lying on the bed.

// The XZ tool and the Y tool have one outline. In the solid's own coordinates (mm) it stands on
// z = FOOT, the screw goes down the hole at HOLE and its head rests on z = HEAD_SEAT. The motor's
// shaft stands at one of two places, each as far from the hole as a NEMA 17 screw hole is from
// the shaft (21.92 mm), and each named here by the mark embossed on the tool beside it. The
// measurements are in docs/transcripts/04-xz-axis.md.
const FOOT = -28.31, HEAD_SEAT = -1.31, HOLE = [103.93, 83.58];
const SHAFT = {X: [108.15, 62.07], Z: [88.43, 68.08], 'U Bolts': [108.15, 62.07], 'Bearing Clips': [88.43, 68.08]};
const OWN_BOX = [[91.44, 59.42, -28.31], [109.43, 90.1, 2.69]];
// An M3x30 SHCS: 30 mm under a head 3 mm high and 5.5 mm wide.
const SHANK = 30, SCREW_BOX = [5.5, 5.5, 33];

const plus = (a, b, k = 1) => a.map((v, i) => v + k * b[i]);
const dist = (a, b) => Math.hypot(...plus(a, b, -1));
const movedBy = (m, p) => [0, 4, 8].map(r => m[r] * p[0] + m[r + 1] * p[1] + m[r + 2] * p[2] + m[r + 3]);

// Adds the tool and its screw as temporary parts, drawn on the motor, and returns their ids as
// {tool, screw}. `ctx` holds the catalog helpers asm, I, add and placement.
//   id     the prefix of the two part ids
//   name   the tool's name in the parts list
//   motor  the id of the motor's part: it carries the two
//   tool   the CAD instance of the tool
//   mark   the mark on the tool beside the place the motor's shaft takes
//   screw  the CAD instance of an M3x30 SHCS, wherever the CAD has it
//   shaft  the direction the motor's shaft points in
//   face   the point where the shaft leaves the motor's face
//   hole   the mouth of the motor's screw hole that the tool is screwed to
module.exports = function pulleyAlignment({asm, I, add, placement}, {id, name, motor, tool, mark, screw, shaft, face, hole}) {
  if (!SHAFT[mark]) throw Error(`${id}: the alignment tool has no mark ${mark}`);
  const ownPoints = asm.protos[I[tool].proto].position;
  for (const k of [0, 1, 2]) {
    let low = Infinity, high = -Infinity;
    for (let v = k; v < ownPoints.length; v += 3) { low = Math.min(low, ownPoints[v]); high = Math.max(high, ownPoints[v]); }
    if (Math.abs(low - OWN_BOX[0][k]) > 0.05 || Math.abs(high - OWN_BOX[1][k]) > 0.05) throw Error(`${id}: ${I[tool].name} is not the solid tools/pulley-alignment.cjs was measured on. measure the tool again`);
  }
  const reach = dist(HOLE, SHAFT[mark]), across = plus(hole, face, -1);
  if (Math.abs(dist(hole, face) - reach) > 0.05 || Math.abs(across[0] * shaft[0] + across[1] * shaft[1] + across[2] * shaft[2]) > 0.05) throw Error(`${id}: the screw hole is not ${reach.toFixed(2)} mm from the shaft on the motor's face`);

  // The tool: its hole over the motor's hole, its foot on the face, the shaft in its place.
  const own = p => movedBy(I[tool].matrix, p);
  const foot = own([...HOLE, FOOT]);
  const toolAt = placement({at: foot, up: plus(own([...HOLE, FOOT + 1]), foot, -1), toward: own([...SHAFT[mark], FOOT])}, {at: hole, up: shaft, toward: face});

  // The screw: down the tool's hole until its head rests on the seat. The CAD draws it along
  // one of the model's axes. Its head is the end where it is wider.
  const box = I[screw].bbox, size = box[1].map((v, k) => v - box[0][k]), k = size.indexOf(Math.max(...size));
  if ([...size].sort((a, b) => a - b).some((v, i) => Math.abs(v - SCREW_BOX[i]) > 0.1)) throw Error(`${id}: ${I[screw].name} is not an M3x30 SHCS along an axis of the model`);
  const centre = box[0].map((v, j) => (v + box[1][j]) / 2), widest = [0, 0], points = asm.protos[I[screw].proto].position;
  for (let v = 0; v < points.length; v += 3) {
    const p = movedBy(I[screw].matrix, [points[v], points[v + 1], points[v + 2]]), wide = Math.hypot(...p.map((x, j) => j === k ? 0 : x - centre[j]));
    if (p[k] < box[0][k] + 2) widest[0] = Math.max(widest[0], wide);
    if (p[k] > box[1][k] - 2) widest[1] = Math.max(widest[1], wide);
  }
  const headHigh = widest[1] > widest[0];
  const toHead = [0, 1, 2].map(j => j === k ? (headHigh ? 1 : -1) : 0), aside = [0, 1, 2].map(j => j === (k + 1) % 3 ? 1 : 0);
  const tip = centre.map((v, j) => j === k ? box[headHigh ? 0 : 1][k] : v);
  const underHead = plus(tip, toHead, SHANK), seat = plus(hole, shaft, HEAD_SEAT - FOOT);
  const screwAt = placement({at: underHead, up: toHead, toward: plus(underHead, aside)}, {at: seat, up: shaft, toward: plus(face, shaft, HEAD_SEAT - FOOT)});

  return {
    tool: add(`${id}-align-tool`, name, tool, 'tool', {parent: motor, temporary: true, placement: toolAt, note: 'drawn on the motor for this step, lying on the bed in the CAD'}),
    screw: add(`${id}-align-screw`, 'M3x30 SHCS', screw, 'bolt', {parent: motor, temporary: true, placement: screwAt, note: 'holds the alignment tool for this step'})
  };
};
