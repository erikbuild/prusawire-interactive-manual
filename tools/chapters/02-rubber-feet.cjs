// ABOUTME: Chapter 02, Rubber Feet (manual pp. 12-13): a printable T-nut, a foot block, a rubber
// ABOUTME: foot and one screw at each corner of the frame, on the underside of the extrusions.

module.exports = {
  chapter: 'Rubber Feet',
  steps: ({pick, add, part, hostOf, center, auto, move}) => {
    const extrusions = ['frame-ext-front-left', 'frame-ext-front-right', 'frame-ext-rear-left', 'frame-ext-rear-right'].map(id => [id, part(id).inst[0]]);
    const feet = [1, 2, 3, 4].map(n => {
      const P = re => new RegExp(`Feet Assembly:${n}/` + re);
      // The manual lists the printed T-nut and its M3 hex nut as one item.
      const tnutInst = [...pick(P('M3 Hex Nut Assembly:1/M3 hex nut T-Nut 3030'), 1), ...pick(P('M3 Hex Nut Assembly:1/M3_Hexnut'), 1)];
      const tnut = add(`feet-tnut-${n}`, 'Printable M3 T-nut', tnutInst, 'primary', {parent: hostOf(tnutInst[0], extrusions), note: 'printed part + M3 hex nut'});
      const block = add(`feet-block-${n}`, 'Rubber foot block', pick(P('\\[a\\]_rubber_foot_block'), 1), 'accent');
      const foot = add(`feet-foot-${n}`, 'Rubber foot', pick(P('Rubber Foot'), 2), 'misc', {parent: block});
      // The CAD places two M3x20 SHCS in each foot, 2 mm apart along the screw. The lower one
      // has its head seated in the rubber foot; the other is left out.
      const screwInst = pick(P('M3x20 SHCS'), 2).sort((a, b) => center(a)[2] - center(b)[2])[0];
      const screw = add(`feet-screw-${n}`, 'M3x20 SHCS', screwInst, 'bolt', {parent: block});
      return {tnut, block, foot, screw};
    });
    const all = key => feet.map(f => f[key]);
    const FROM_BELOW = {az: -55, el: -28};
    const UPSIDE_DOWN = {kind: 'tip', title: 'Seen from below', text: 'The manual draws the frame upside down for the feet. The view here is from below.'};

    return [
      {
        id: 'feet-tnuts', section: 'Rubber Feet', title: 'Printable T-nuts', pages: [12],
        view: FROM_BELOW,
        movers: move(all('tnut'), [0, 0, -28], 0, 0.15),
        text: ['Insert a printable M3 T-nut into the slot on the underside of each extrusion, one at each corner of the frame.'],
        notes: [UPSIDE_DOWN, {kind: 'tip', title: 'Printable T-nuts', text: 'Each printable T-nut is a printed part with an M3 hex nut pressed into it.'}]
      },
      {
        id: 'feet-blocks', section: 'Rubber Feet', title: 'Foot blocks', pages: [12],
        view: FROM_BELOW,
        movers: move(all('block'), [0, 0, -40], 0, 0.15),
        text: ['Place a rubber foot block over each T-nut.'],
        notes: [UPSIDE_DOWN]
      },
      {
        id: 'feet-rubber', section: 'Rubber Feet', title: 'Rubber feet', pages: [12, 13],
        view: FROM_BELOW,
        movers: [...move(all('foot'), [0, 0, -30], 0, 0.15), ...auto(all('screw'), 1, 0.15)],
        text: ['Set a rubber foot on each block.', 'Fasten each foot with an M3x20 SHCS, through the foot and the block into the T-nut.'],
        notes: [UPSIDE_DOWN, {kind: 'tip', title: 'Screw length', text: 'The parts list calls for M3x16 SHCS and says M3x20 will also work. The drawing shows M3x20 SHCS.'}]
      }
    ];
  }
};
