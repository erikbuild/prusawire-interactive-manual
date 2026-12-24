// ABOUTME: Part and step catalog for the Prusawire 2026.R1 interactive manual: the helpers every
// ABOUTME: chapter uses, and the loader for the chapter modules in tools/chapters/.
//
// A chapter is a module tools/chapters/NN-name.cjs that exports {chapter, steps}: the chapter
// title as in the manual's table of contents, and a function that receives the helpers, adds
// the chapter's parts and returns its steps in manual order. Chapters load in file order.
// CHAPTERS=03,04 builds only those chapters (for quick checks).
//
// Parts are picked from build/assembly.json (tools/step/convert_ocp.py) by their path in
// the STEP product tree, so the selection reads like the CAD browser. Every pick states how
// many instances it expects, and the build stops if the CAD no longer matches.
// Step order, titles and tips follow the Prusawire assembly manual (updated 2026-07-28);
// `pages` holds the manual pages each step is based on.

const fs = require('fs');
const path = require('path');

function helpers(asm) {
  const I = asm.instances;
  const center = i => I[i].bbox[0].map((v, k) => (v + I[i].bbox[1][k]) / 2);
  const inside = (c, i, m = 0.5) => c.every((v, k) => v > I[i].bbox[0][k] - m && v < I[i].bbox[1][k] + m);
  const volume = i => I[i].bbox[1].reduce((s, v, k) => s * (v - I[i].bbox[0][k]), 1);
  // The volume the solid encloses (mm³), from its mesh. It does not change with where the solid
  // is placed or mirrored, so it tells apart variants the CAD names alike and stacks in one place.
  const meshVolume = i => {
    const {position: P, index: T} = asm.protos[I[i].proto];
    let six = 0;
    for (let t = 0; t < T.length; t += 3) {
      const a = 3 * T[t], b = 3 * T[t + 1], c = 3 * T[t + 2];
      six += P[a] * (P[b + 1] * P[c + 2] - P[b + 2] * P[c + 1]) - P[a + 1] * (P[b] * P[c + 2] - P[b + 2] * P[c]) + P[a + 2] * (P[b] * P[c + 1] - P[b + 1] * P[c]);
    }
    return Math.abs(six) / 6;
  };
  const pick = (re, n) => {
    const out = I.map((_, i) => i).filter(i => re.test(I[i].path.join('/')));
    if (n !== undefined && out.length !== n) throw Error(`${re}: expected ${n} instances, found ${out.length}`);
    return out;
  };
  // The one instance of `re` nearest to a point (mm), for parts the CAD names alike.
  const at = (re, p) => pick(re).sort((a, b) => dist(center(a), p) - dist(center(b), p))[0];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

  const parts = [], used = new Set();
  const add = (id, name, inst, kind, extra = {}) => {
    inst = [].concat(inst);
    if (inst.some(i => i === undefined)) throw Error(`${id}: missing instance`);
    // A temporary part (a tool a step uses and takes away again) borrows its instances: another
    // part may have them, and `free` still offers them.
    if (!extra.temporary) inst.forEach(i => used.add(i));
    parts.push({id, name, inst, kind, ...extra});
    return id;
  };
  // Like pick, but only instances no earlier part has taken (shared pools of hardware
  // can serve several chapters).
  const free = (re, n) => {
    const out = pick(re).filter(i => !used.has(i));
    if (n !== undefined && out.length !== n) throw Error(`${re}: expected ${n} free instances, found ${out.length}`);
    return out;
  };
  const part = id => { const p = parts.find(q => q.id === id); if (!p) throw Error(`unknown part ${id}`); return p; };
  // Hardware gets one part per instance, so each piece can travel along its own axis.
  const each = (prefix, name, list, kind, extra = {}) => list.map((i, n) => add(`${prefix}-${n + 1}`, name, i, kind, typeof extra === 'function' ? extra(i) : extra));
  // Parent = the smallest listed host whose box holds the piece's centre.
  const hostOf = (i, hosts) => {
    const h = hosts.filter(([, j]) => inside(center(i), j)).sort((a, b) => volume(a[1]) - volume(b[1]))[0];
    if (!h) throw Error(`no host for instance ${i} ${I[i].name}`);
    return h[0];
  };

  // Movers. `auto` sends a fastener along its own axis; `move` starts every part from the
  // same offset (mm). `phase` orders the motion and `gap` staggers the parts within a phase.
  const auto = (ids, phase = 0, gap = 0.08, start = 0) => ids.map((id, n) => ({id, vec: 'auto', phase, delay: start + n * gap}));
  const move = (ids, vec, phase = 0, gap = 0.1, start = 0) => [].concat(ids).map((id, n) => ({id, vec, phase, delay: start + n * gap}));

  // The rigid move that carries the frame `from` onto the frame `to`, as the 3x4 matrix a part
  // takes as `placement`: the move from where the CAD has the part to where it is drawn. A frame
  // is {at, up, toward}: a point, the direction of the axis through it, and a point whose side
  // of the axis fixes the turn about it.
  const placement = (from, to) => {
    const unit = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
    const axes = ({at, up, toward}) => {
      const z = unit(up), d = toward.map((v, k) => v - at[k]), along = d[0] * z[0] + d[1] * z[1] + d[2] * z[2];
      const x = unit(d.map((v, k) => v - along * z[k]));
      return [x, [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]], z];
    };
    const A = axes(from), B = axes(to);
    return [0, 1, 2].flatMap(r => {
      const row = [0, 1, 2].map(c => B[0][r] * A[0][c] + B[1][r] * A[1][c] + B[2][r] * A[2][c]);
      return [...row, to.at[r] - (row[0] * from.at[0] + row[1] * from.at[1] + row[2] * from.at[2])];
    });
  };

  const kinds = {
    frame: 'Frame', extrusion: 'Extrusions', primary: 'Printed, primary colour', accent: 'Printed, accent colour ([a] files)',
    motor: 'Motors', motion: 'Pulleys', bearing: 'Bearings', shim: 'Shims', bolt: 'Screws', washer: 'Washers',
    insert: 'Heat set inserts', tool: 'Printed tools',
    rail: 'Linear rails', rod: 'Linear rods', belt: 'Belts', tnut: 'T-nuts', nut: 'Nuts',
    toolhead: 'Toolhead', bed: 'Print bed', electronics: 'Electronics',
    fan: 'Fans', panel: 'Panels', misc: 'Other'
  };

  // Sub-assemblies a chapter finishes for a later chapter to carry onto the printer:
  // name -> the ids of its root parts (everything else follows through `parent`).
  const assemblies = {};

  return {asm, I, pick, free, at, center, inside, volume, meshVolume, dist, add, each, hostOf, part, parts, kinds, auto, move, placement, assemblies};
}

// options.chaptersDir: where the chapter modules are (default tools/chapters).
// options.only: chapter numbers to load, as ['03', '04']; null loads all (default: CHAPTERS).
function catalog(asm, options = {}) {
  const ctx = helpers(asm);
  const dir = options.chaptersDir || path.join(__dirname, 'chapters');
  const only = options.only !== undefined ? options.only : process.env.CHAPTERS ? process.env.CHAPTERS.split(',') : null;
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /^\d\d-.*\.cjs$/.test(f)).sort() : [];
  const steps = [];
  for (const f of files) {
    if (only && !only.some(o => f.startsWith(o))) continue;
    const {chapter, steps: build} = require(path.join(dir, f));
    if (!chapter) throw Error(`${f}: no chapter title`);
    steps.push(...build(ctx).map(s => ({chapter, ...s})));
  }
  return {parts: ctx.parts, steps, kinds: ctx.kinds};
}

module.exports = Object.assign(catalog, {helpers});
