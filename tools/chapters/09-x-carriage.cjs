// ABOUTME: Chapter 09, X Carriage (manual pp. 109-115): the carriage block on the MGN12H carriage and
// ABOUTME: the two-part X carriage with its belt tensioner retainers, built on the bench and mounted on the block.

module.exports = {
  chapter: 'X Carriage',
  steps: ({pick, add, each, center, inside, auto, move, I}) => {
    const C = re => new RegExp('X Carriage:1/' + re);
    const byX = (a, b) => center(a)[0] - center(b)[0], byY = (a, b) => center(a)[1] - center(b)[1], byZ = (a, b) => center(a)[2] - center(b)[2];

    // The carriage block sits on the front of the MGN12H carriage. The X carriage is two halves
    // side by side: left is the low-x one, seen from the front.
    const blockInst = pick(C('carriage_block'), 1)[0];
    const block = add('xc-block', 'Carriage block', blockInst, 'primary');
    const left = add('xc-left', 'X carriage left', pick(C('x_carriage_left'), 1), 'primary');
    const right = add('xc-right', 'X carriage right', pick(C('x_carriage_right'), 1), 'primary');
    // The two retainers sit one behind the other in the X carriage right, under the 2020
    // extrusion. The front one is marked with two dots, the rear one with one.
    const T = re => C('X Belt Tension Block Assembly:1/' + re);
    const retainers = pick(T('Component[23]'), 2).sort(byY).map((i, n) => add(`xc-retainer-${n + 1}`, 'Belt tensioner retainer', i, 'accent', {note: n ? 'one dot' : 'two dots'}));

    // Eleven heat set inserts lie directly in the X carriage: four in the front of the block, four
    // in the front of the carriage halves, two in the right side of the X carriage right for the
    // SuperPINDA mount (they lie along x), and the one of the SuperPINDA mount itself (chapter 12).
    const inserts = pick(C('M3 Threaded Insert'), 11);
    const inBlock = inserts.filter(i => inside(center(i), blockInst));
    const forPinda = inserts.filter(i => I[i].bbox[1][0] - I[i].bbox[0][0] < 4.5);
    const inFront = inserts.filter(i => !inBlock.includes(i) && !forPinda.includes(i) && center(i)[0] < 203);
    if (inBlock.length !== 4 || forPinda.length !== 2 || inFront.length !== 4) throw Error('X Carriage: the heat set inserts are not 4 + 2 + 4');
    const blockInserts = each('xc-block-insert', 'M3 heat set insert', inBlock.sort(byZ), 'insert', {parent: block});
    const leftInserts = each('xc-left-insert', 'M3 heat set insert', inFront.filter(i => center(i)[0] < 180).sort(byZ), 'insert', {parent: left});
    const rightInserts = each('xc-right-insert', 'M3 heat set insert', inFront.filter(i => center(i)[0] > 180).sort(byZ), 'insert', {parent: right});
    const pindaInserts = each('xc-pinda-insert', 'M3 heat set insert', forPinda.sort(byZ), 'insert', {parent: right});
    const retainerInsertInst = pick(T('M3 Threaded Insert'), 2).sort(byY);
    const retainerInserts = retainerInsertInst.map((i, n) => add(`xc-retainer-insert-${n + 1}`, 'M3 heat set insert', i, 'insert', {parent: retainers[n]}));

    const hexNuts = each('xc-hex-nut', 'M3 hex nut', pick(C('M3 Hex Nut'), 2).sort(byY), 'nut', {parent: right});
    const blockScrews = each('xc-block-screw', 'M3x25 SHCS', pick(C('M3x25 SHCS'), 4).sort(byZ), 'bolt', {parent: block});
    // Five M3x40 SHCS go in from the left: two reach the inserts of the retainers, three hold the
    // halves together and end in the hex nuts of the X carriage right.
    const m3x40 = pick(C('M3x40 SHCS'), 5);
    const reachesRetainer = i => retainerInsertInst.findIndex(j => inside(center(j), i));
    const joinScrews = each('xc-join-screw', 'M3x40 SHCS', m3x40.filter(i => reachesRetainer(i) < 0).sort(byZ), 'bolt', {parent: right});
    const tensionScrews = each('xc-tension-screw', 'M3x40 SHCS', m3x40.filter(i => reachesRetainer(i) >= 0).sort(byY), 'bolt', i => ({parent: retainers[reachesRetainer(i)]}));
    if (joinScrews.length !== 3 || tensionScrews.length !== 2) throw Error('X Carriage: the M3x40 SHCS are not 3 + 2');
    const frontScrews = pick(C('M3x12 SHCS'), 2).sort(byX).map((i, n) => add(`xc-front-screw-${n + 1}`, 'M3x12 SHCS', i, 'bolt', {parent: n ? right : left}));
    const mountScrews = each('xc-mount-screw', 'M3x14 SHCS', pick(C('M3x14 SHCS'), 4).sort(byZ), 'bolt', {parent: right});

    // Every part of the X carriage without a parent: what the mounting step carries onto the block.
    const carriage = [right, left, ...retainers];
    const again = m => ({...m, again: true});
    const FRONT_LEFT = {az: -135, el: 25}, FRONT_RIGHT = {az: -50, el: 22}, ON_GANTRY = {az: -65, el: 20};

    return [
      {
        id: 'xc-block-inserts', section: 'X Carriage', title: 'Heat set inserts, carriage block', pages: [110, 111],
        bench: [block], view: FRONT_LEFT,
        movers: move(blockInserts, [0, -14, 0], 0, 0.2),
        text: ['Install four M3 heat set inserts in the carriage block.']
      },
      {
        id: 'xc-block', section: 'X Carriage', title: 'Carriage block onto the MGN12H carriage', pages: [111],
        view: ON_GANTRY,
        movers: move([block], [0, -60, 0]).map(again),
        text: ['Place the carriage block on the MGN12H carriage, with the two notches on its left and right sides up.'],
        notes: [{kind: 'warn', title: 'Orientation', text: 'Note that the two notches on the left and right sides go UP!'}]
      },
      {
        id: 'xc-block-screws', section: 'X Carriage', title: 'M3x25 SHCS', pages: [111],
        view: ON_GANTRY,
        movers: auto(blockScrews, 0, 0.2),
        text: ['Fasten the carriage block to the MGN12H carriage with four M3x25 SHCS.']
      },
      {
        id: 'xc-left-inserts', section: 'X Carriage', title: 'Heat set inserts, X carriage left', pages: [112],
        bench: [left], view: FRONT_LEFT,
        movers: move(leftInserts, [0, -14, 0], 0, 0.3),
        text: ['Install two M3 heat set inserts in the X carriage left.']
      },
      {
        id: 'xc-right-inserts', section: 'X Carriage', title: 'Heat set inserts, X carriage right', pages: [112],
        bench: [right], view: FRONT_RIGHT,
        movers: move(rightInserts, [0, -14, 0], 0, 0.3),
        text: ['Install two M3 heat set inserts in the X carriage right.']
      },
      {
        id: 'xc-right-hex-nuts', section: 'X Carriage', title: 'Hex nuts', pages: [112],
        bench: [right], view: FRONT_RIGHT,
        movers: move(hexNuts, [25, 0, 0], 0, 0.3),
        text: ['Insert three M3 hex nuts into the hexagonal pockets of the X carriage right.'],
        notes: [{kind: 'tip', title: 'Drawn here', text: 'The drawing shows two of the three M3 hex nuts. The third one goes into the pocket at the top of the X carriage right.'}],
        extras: [{name: 'M3 hex nut', qty: 1, kind: 'nut'}]
      },
      {
        id: 'xc-pinda-inserts', section: 'X Carriage', title: 'Heat set inserts for the SuperPINDA mount', pages: [112],
        bench: [right], view: {az: -35, el: 18},
        movers: move(pindaInserts, [14, 0, 0], 0, 0.3),
        text: ['Install two M3 heat set inserts in the right side of the X carriage right.'],
        notes: [{kind: 'tip', title: 'Tip', text: 'These two heat set inserts are just for the SuperPINDA mount. You can skip if not using!'}]
      },
      {
        id: 'xc-halves', section: 'X Carriage', title: 'X carriage halves', pages: [113],
        bench: [right], view: FRONT_LEFT,
        movers: [...move([left], [-60, 0, 0]), ...auto(joinScrews, 1, 0.25)],
        text: ['Put the X carriage left and the X carriage right together.', 'Fasten them with three M3x40 SHCS, into the three M3 hex nuts.']
      },
      {
        id: 'xc-front-screws', section: 'X Carriage', title: 'M3x12 SHCS', pages: [113],
        bench: [right, left], view: FRONT_LEFT,
        movers: auto(frontScrews, 0, 0.3),
        text: ['Thread two M3x12 SHCS into the front of the X carriage, one into each half.', 'Leave 3-4mm of thread exposed.'],
        notes: [{kind: 'warn', title: 'Screw depth', text: 'Don’t tighten the M3x12 SHCS all the way. Leave 3-4mm of exposed thread. The screws thread directly into the printed part.'}]
      },
      {
        id: 'xc-retainer-inserts', section: 'X Carriage', title: 'Heat set inserts, belt tensioner retainers', pages: [114],
        bench: retainers, shift: {ids: [retainers[1]], vec: [0, 14, 0]}, view: {az: -35, el: 22},
        movers: move(retainerInserts, [14, 0, 0], 0, 0.3),
        text: ['Install an M3 heat set insert in each of the two belt tensioner retainers.']
      },
      {
        id: 'xc-retainers', section: 'X Carriage', title: 'Belt tensioner retainers', pages: [114],
        bench: [right, left], view: {az: -40, el: 32},
        movers: move(retainers, [0, 0, 45], 0, 0.3),
        text: ['Place the two belt tensioner retainers in the X carriage right.', 'Match the dots on each retainer to the dots on the X carriage right.'],
        notes: [{kind: 'warn', title: 'Dots? Dots.', text: 'x_carriage_right and [a]_belt_tensioner_retainers are marked with either one or two dots. Match the position to the dots. The tensioners are NOT interchangeable!'}]
      },
      {
        id: 'xc-tension-screws', section: 'X Carriage', title: 'Belt tensioner screws', pages: [115],
        bench: carriage, view: FRONT_LEFT,
        movers: auto(tensionScrews, 0, 0.3),
        text: ['Thread two M3x40 SHCS through the X carriage left into the belt tensioner retainers, until just seated.'],
        notes: [{kind: 'warn', title: 'Screw depth', text: 'Thread the M3x40 SHCS into the [a]_belt_tensioner parts until just seated. Don’t tighten the tensioners just yet, you will do so when installing the XZ Belts.'}]
      },
      {
        id: 'xc-mount', section: 'X Carriage', title: 'X carriage onto the carriage block', pages: [115],
        view: ON_GANTRY,
        movers: move(carriage, [0, -80, 0], 0, 0).map(again),
        text: ['Place the X carriage over the carriage block on the MGN12H carriage.']
      },
      {
        id: 'xc-mount-screws', section: 'X Carriage', title: 'M3x14 SHCS', pages: [115],
        view: ON_GANTRY,
        movers: auto(mountScrews, 0, 0.2),
        text: ['Fasten the X carriage to the carriage block with four M3x14 SHCS.']
      }
    ];
  }
};
