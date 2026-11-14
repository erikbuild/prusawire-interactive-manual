// ABOUTME: Reads the meshes of the built model (build/model.json and its binary) for geometry checks,
// ABOUTME: and counts the points that lie inside a part's closed mesh.

const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

// The parts of the model in `dir`, by id: the model's record plus `positions` and `triangles`.
function loadParts(dir) {
  const model = JSON.parse(fs.readFileSync(path.join(dir, 'model.json'), 'utf8'));
  const bin = zlib.gunzipSync(Buffer.from(fs.readFileSync(path.join(dir, 'model.bin.gz.b64'), 'utf8'), 'base64'));
  const view = (Type, [at, length]) => new Type(bin.buffer.slice(bin.byteOffset + at, bin.byteOffset + at + length * Type.BYTES_PER_ELEMENT));
  return new Map(model.parts.map(p => [p.id, {...p, positions: view(Float32Array, p.pos), triangles: view(Uint32Array, p.idx)}]));
}

// How many of `points` (a flat x, y, z list) lie inside the closed mesh of `solid` when the solid
// is moved by `offset`. A ray from the point crosses the surface an odd number of times if the
// point is inside. The ray's direction is skew, so it does not run along a face or through an edge.
function pointsInside(solid, points, offset = [0, 0, 0]) {
  const P = solid.positions, T = solid.triangles, dir = [0.5774, 0.7071, 0.4082];
  let inside = 0;
  for (let v = 0; v < points.length; v += 3) {
    const o = [points[v] - offset[0], points[v + 1] - offset[1], points[v + 2] - offset[2]];
    let crossings = 0;
    for (let t = 0; t < T.length; t += 3) {
      const a = 3 * T[t], b = 3 * T[t + 1], c = 3 * T[t + 2];
      const e1 = [P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]], e2 = [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]];
      const h = [dir[1] * e2[2] - dir[2] * e2[1], dir[2] * e2[0] - dir[0] * e2[2], dir[0] * e2[1] - dir[1] * e2[0]];
      const det = e1[0] * h[0] + e1[1] * h[1] + e1[2] * h[2];
      if (Math.abs(det) < 1e-12) continue;
      const s = [o[0] - P[a], o[1] - P[a + 1], o[2] - P[a + 2]];
      const u = (s[0] * h[0] + s[1] * h[1] + s[2] * h[2]) / det;
      if (u < 0 || u > 1) continue;
      const q = [s[1] * e1[2] - s[2] * e1[1], s[2] * e1[0] - s[0] * e1[2], s[0] * e1[1] - s[1] * e1[0]];
      const w = (dir[0] * q[0] + dir[1] * q[1] + dir[2] * q[2]) / det;
      if (w < 0 || u + w > 1) continue;
      if ((e2[0] * q[0] + e2[1] * q[1] + e2[2] * q[2]) / det > 1e-9) crossings++;
    }
    if (crossings % 2) inside++;
  }
  return inside;
}

module.exports = {loadParts, pointsInside};
