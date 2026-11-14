// ABOUTME: Tests the chapter modules against the CAD (build/assembly.json): choices among solids the
// ABOUTME: CAD names alike must not depend on the order in which the CAD export lists them.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const catalog = require('../tools/catalog.cjs');

const file = path.join(__dirname, '../build/assembly.json');
if (!fs.existsSync(file)) throw Error('build/assembly.json is missing: run `npm run step` first');
const assembly = JSON.parse(fs.readFileSync(file, 'utf8'));

// The solid a part is made of, named by its mesh, which stays the same when instances move in the list.
const protoOf = (asm, partId) => {
  const {parts} = catalog(asm, {only: null});
  return asm.instances[parts.find(p => p.id === partId).inst[0]].proto;
};

test('the Z idler block is the same variant whatever order the CAD lists its four variants in', () => {
  const variants = assembly.instances.map((x, i) => i).filter(i => /Idler Block - Right:1\/Z_Upper_Idlers/.test(assembly.instances[i].path.join('/')));
  assert.equal(variants.length, 4);
  const asExported = protoOf(assembly, 'xz-z-idler');

  const chosen = [[0, 1, 2, 3], [3, 2, 1, 0], [2, 0, 3, 1], [1, 3, 0, 2]].map(order => {
    const instances = [...assembly.instances];
    order.forEach((from, to) => { instances[variants[to]] = assembly.instances[variants[from]]; });
    return protoOf({...assembly, instances}, 'xz-z-idler');
  });

  assert.deepEqual(chosen, [asExported, asExported, asExported, asExported]);
});

test('the Z idler block has the bore for the 10 mm rod, like the X idler block', () => {
  const {parts} = catalog(assembly, {only: null});
  const box = id => assembly.instances[parts.find(p => p.id === id).inst[0]].bbox;
  const proto = id => assembly.protos[assembly.instances[parts.find(p => p.id === id).inst[0]].proto];
  // The bore for the Z rod: the mesh vertices nearest to the rod's axis lie on the bore's wall.
  const boreRadius = (blockId, rodId) => {
    const rod = box(rodId), axis = [(rod[0][0] + rod[1][0]) / 2, (rod[0][1] + rod[1][1]) / 2];
    const inst = assembly.instances[parts.find(p => p.id === blockId).inst[0]], m = inst.matrix, P = proto(blockId).position;
    let nearest = Infinity;
    for (let v = 0; v < P.length; v += 3) {
      const x = m[0] * P[v] + m[1] * P[v + 1] + m[2] * P[v + 2] + m[3], y = m[4] * P[v] + m[5] * P[v + 1] + m[6] * P[v + 2] + m[7];
      nearest = Math.min(nearest, Math.hypot(x - axis[0], y - axis[1]));
    }
    return nearest;
  };

  const x = boreRadius('xz-x-idler', 'xz-x-rod'), z = boreRadius('xz-z-idler', 'xz-z-rod');

  assert.ok(Math.abs(x - 5) < 0.3, `X idler block bore radius ${x.toFixed(2)} mm, expected about 5`);
  assert.ok(Math.abs(z - 5) < 0.3, `Z idler block bore radius ${z.toFixed(2)} mm, expected about 5`);
});
