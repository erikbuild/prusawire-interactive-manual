// ABOUTME: A five-instance assembly in the shape tools/step/convert_ocp.py writes, for catalog tests.
// ABOUTME: A plate, a bracket rising out of it, two identical screws, and a wedge with a closed mesh.

const triangle = {position: [0, 0, 0, 1, 0, 0, 0, 1, 0], index: [0, 1, 2], faces: [[0, 0]]};
// A closed mesh: the tetrahedron between the origin and 6 on each axis. Its volume is 36.
const tetrahedron = {position: [0, 0, 0, 6, 0, 0, 0, 6, 0, 0, 0, 6], index: [0, 2, 1, 0, 1, 3, 0, 3, 2, 1, 2, 3], faces: [[0, 0], [1, 1], [2, 2], [3, 3]]};
const identity = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];

module.exports = () => ({
  protos: [{name: 'plate', ...triangle}, {name: 'bracket', ...triangle}, {name: 'M3x10 SHCS', ...triangle}, {name: 'wedge', ...tetrahedron}],
  instances: [
    {proto: 0, name: 'plate:1', path: ['Printer', 'Frame:1', 'plate:1'], matrix: identity, bbox: [[0, 0, 0], [100, 100, 10]]},
    {proto: 1, name: 'bracket:1', path: ['Printer', 'Frame:1', 'bracket:1'], matrix: identity, bbox: [[10, 10, 0], [30, 30, 40]]},
    {proto: 2, name: 'M3x10 SHCS:1', path: ['Printer', 'Hardware:1', 'M3x10 SHCS:1'], matrix: identity, bbox: [[18, 18, 2], [22, 22, 8]]},
    {proto: 2, name: 'M3x10 SHCS:2', path: ['Printer', 'Hardware:1', 'M3x10 SHCS:2'], matrix: identity, bbox: [[78, 78, 0], [82, 82, 10]]},
    {proto: 3, name: 'wedge:1', path: ['Printer', 'Tools:1', 'wedge:1'], matrix: identity, bbox: [[0, 0, 0], [6, 6, 6]]}
  ]
});
