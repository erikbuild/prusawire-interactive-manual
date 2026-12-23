// ABOUTME: Chapter 03, X Gantry (manual pp. 14-38): the left and right XZ blocks, the 2020 extrusion
// ABOUTME: between them and its MGN12 linear rail, built on the bench as one sub-assembly.

module.exports = {
  chapter: 'X Gantry',
  steps: ({pick, add, center, inside, auto, move, assemblies, I}) => {
    // The gantry runs along x. Each XZ block is split into a front and a rear half at y = SPLIT.
    const SPLIT = -23.5;
    const byX = (a, b) => center(a)[0] - center(b)[0], byY = (a, b) => center(a)[1] - center(b)[1];

    const E = re => new RegExp('X Axis - Extrusion Assembly:1/' + re);
    const extrusion = add('xg-extrusion', '2020 extrusion · 350 mm', pick(E('HFS5-2020-350'), 1), 'extrusion');
    const rail = add('xg-rail', 'MGN12 rail · 300 mm', pick(E('MGN12 Rail - 300mm'), 1), 'rail', {parent: extrusion});
    const carriage = add('xg-carriage', 'MGN12H carriage', pick(E('MGN12H Carriage'), 9), 'rail', {parent: rail, note: 'comes on the rail'});
    const railNuts = pick(E('M3x8 and 2020 Roll In T-nut:\\d/M3 Roll-In T Nut'), 6).sort(byX)
      .map((i, n) => add(`xg-m3-tnut-${n + 1}`, 'M3 roll-in T-nut for 2020 extrusion', i, 'tnut', {parent: extrusion}));
    const railScrews = pick(E('M3x8 and 2020 Roll In T-nut:\\d/M3x8 SHCS'), 6).sort(byX)
      .map((i, n) => add(`xg-rail-screw-${n + 1}`, 'M3x8 SHCS', i, 'bolt', {parent: rail}));

    // One XZ block. k is the letter in the file names ('x' left, 'z' right), out the x direction
    // away from the middle of the gantry: the side the linear bearing and its end clip are on.
    const block = (side, k, out) => {
      const K = k.toUpperCase(), P = re => new RegExp(`XZ Block - ${side}:1/.*` + re);
      const inRear = i => center(i)[1] > SPLIT;
      const rear = add(`xg-${k}-rear`, `${K} block rear`, pick(P(`\\[a\\]_${k}_block_rear`), 1), 'accent');
      const front = add(`xg-${k}-front`, `${K} block front`, pick(P(`\\[a\\]_${k}_block_front`), 1), 'accent');
      const clip = add(`xg-${k}-clip`, `${K} end clip`, pick(P(`\\[a\\]_${k}_end_clip_R1:1/=>`), 1), 'accent');
      const many = (name, label, list, kind, parent) => list.map((i, n) => add(`xg-${k}-${name}-${n + 1}`, label, i, kind, {parent}));

      const insertInst = pick(P('M3 Threaded Insert'), 2), hexInst = pick(P('M3_Hexnut 1:\\d/M3_Hexnut'), 2);
      const inserts = many('insert', 'M3 heat set insert', insertInst, 'insert', rear);
      const hexNuts = many('hex-nut', 'M3 hex nut', hexInst, 'nut', rear);
      const squares = pick(P('M3 Square Nut'), 4);
      const rearSquares = many('rear-square-nut', 'M3 square nut', squares.filter(inRear), 'nut', rear);
      const frontSquares = many('front-square-nut', 'M3 square nut', squares.filter(i => !inRear(i)), 'nut', front);
      const pads = many('pad', 'VHB tape or Prusa rubber pad', pick(P('VHB Bearing Pad'), 2), 'misc', clip);
      const bearing = add(`xg-${k}-lm10luu`, 'LM10LUU bearing', pick(P('Rod Bearings:1/LM10LUU'), 1), 'bearing', {parent: rear});

      // Eight M3x30 SHCS: four along x through the end clip, two along y that carry the F623
      // bearings and end in the hex nuts, two along y that end in the heat set inserts.
      const screws = pick(P('M3x30 SHCS'), 8);
      const alongX = i => I[i].bbox[1][0] - I[i].bbox[0][0] > 20, reaches = (i, list) => list.some(j => inside(center(j), i));
      const clipRearScrews = many('clip-rear-screw', 'M3x30 SHCS', screws.filter(i => alongX(i) && inRear(i)), 'bolt', clip);
      const clipFrontScrews = many('clip-front-screw', 'M3x30 SHCS', screws.filter(i => alongX(i) && !inRear(i)), 'bolt', clip);
      const axleInst = screws.filter(i => !alongX(i) && reaches(i, hexInst));
      const axles = many('bearing-screw', 'M3x30 SHCS', axleInst, 'bolt', front);
      const joinScrews = many('block-screw', 'M3x30 SHCS', screws.filter(i => !alongX(i) && reaches(i, insertInst)), 'bolt', front);
      if (clipRearScrews.length !== 2 || clipFrontScrews.length !== 2 || axles.length !== 2 || joinScrews.length !== 2) throw Error(`XZ Block - ${side}: the M3x30 SHCS are not four pairs`);

      // On each bearing screw: shim, F623, shim, F623, shim, listed from the block front outward.
      const stackInst = [...pick(P('F623 Bearing:'), 4), ...pick(P('M3 Shim'), 6)];
      const count = {f623: 0, shim: 0};
      const stacks = axleInst.map(a => stackInst.filter(i => inside(center(i), a)).sort(byY).map(i => {
        const f623 = /F623/.test(I[i].name), name = f623 ? 'f623' : 'shim';
        return add(`xg-${k}-${name}-${++count[name]}`, f623 ? 'F623 bearing' : 'M3 x 0.5mm shim', i, f623 ? 'bearing' : 'shim', {parent: front});
      }));
      if (stacks.some(s => s.length !== 5)) throw Error(`XZ Block - ${side}: a bearing screw does not carry three shims and two bearings`);

      // Three M5 roll-in T-nuts in the extrusion (top, front and back slot) and the M5x8 BHCS
      // that reach them through the block.
      const slot = i => center(i)[2] > 205 ? 'top' : center(i)[1] < SPLIT ? 'front' : 'back';
      const m5Nuts = {}, m5Screws = {};
      for (const i of pick(P('M5 Roll-In T Nut'), 3)) m5Nuts[slot(i)] = add(`xg-${k}-m5-tnut-${slot(i)}`, 'M5 roll-in T-nut for 2020 extrusion', i, 'tnut', {parent: extrusion});
      for (const i of pick(P('M5x8'), 3)) m5Screws[slot(i)] = add(`xg-${k}-m5-screw-${slot(i)}`, 'M5x8 BHCS', i, 'bolt', {parent: slot(i) === 'front' ? front : rear});

      return {K, out, rear, front, clip, roots: [rear, clip, front], inserts, hexNuts, rearSquares, frontSquares, pads, bearing, clipRearScrews, clipFrontScrews, axles, joinScrews, stacks, m5Nuts, m5Screws};
    };
    const left = block('Left', 'x', -1), right = block('Right', 'z', 1);

    const VARIANTS = [
      {kind: 'tip', title: 'XZ Blocks', text: 'Four variants of the XZ Blocks are provided depending on which combination of M3 Square Nut and Belt Gears you are using. Prusa-style M3 Square Nuts: M3S. Voron V0-style square nuts: V0S. Prusa-spec 16T Gears: 16T. Switchwire-spec 20T Gears: 20T. Example: [a]_xz_blocks_M3Sx16T'},
      {kind: 'tip', title: 'Drawn here', text: 'The drawing shows the M3Sx16T blocks: Prusa-style M3 square nuts and 16T gears.'}
    ];
    const INSERTS = {kind: 'tip', title: 'Heat set inserts', text: 'This design relies heavily on heat set inserts. Make sure you have the proper inserts (Voron-spec M3 heat inserts; see the BOM). If you’ve never worked with heat set inserts before we recommend you watch the linked guide.', link: 'https://voron.link/m5ybt4d'};
    const PADS = {kind: 'tip', title: 'Bearing pads', text: 'You can use the Prusa 20x10x1mm rubber pads if you have them, or just use a similar size cut piece of VHB tape!'};
    const RODS_8MM = {kind: 'tip', title: '8mm linear rods and bearings', text: 'To use 8mm Linear Rods and LM8UU Bearings, replace the 1x LM10LUU with 2x LM8UU. Print 8mm_bearing_adapter_2x_LM8UU and use around the bearings to adapt the size. To use 8mm Linear Rods and LM8LUU Bearings, replace the 1x LM10LUU with 2x LM8LUU. Print 8mm_bearing_adapter_2x_LM8LUU and use around the bearings to adapt the size.'};

    // The twelve steps of one block. `intro` holds the pages before the block's first instruction
    // page: the parts table (left only) and the page with the block's picture and the variants.
    // The right block mirrors the left one, and so do the views.
    const blockSteps = (b, section, intro) => {
      const {K, out} = b, k = K.toLowerCase(), page = intro.at(-1);
      const az = a => out < 0 ? a : ((180 - a + 540) % 360) - 180;
      const step = (name, title, pages, bench, view, movers, text, notes) => ({id: `xg-${k}-${name}`, section, title, pages, bench, view: {az: az(view[0]), el: view[1]}, movers, text, ...(notes ? {notes} : {})});
      return [
        step('rear-inserts', 'Heat set inserts', [...intro, page + 1], [b.rear], [115, 22], auto(b.inserts, 0, 0.3),
          [`Install two M3 heat set inserts in the ${K} block rear.`], [INSERTS, ...VARIANTS]),
        step('rear-hex-nuts', 'Hex nuts', [page + 1], [b.rear], [115, 22], move(b.hexNuts, [0, 25, 0], 0, 0.3),
          [`Insert two M3 hex nuts into the hexagonal pockets of the ${K} block rear.`]),
        step('rear-square-nuts', 'Square nuts, block rear', [page + 2], [b.rear], [-130, 22], move(b.rearSquares, [0, -30, 0], 0, 0.3),
          [`Insert two M3 square nuts into the slots of the ${K} block rear.`]),
        step('clip-pads', 'Bearing pads', [page + 3], [b.clip], [-25, 20], move(b.pads, [-30 * out, 0, 0], 0, 0.3),
          [`Stick two pieces of VHB tape, or two Prusa rubber pads, inside the ${K} end clip.`], [PADS]),
        step('bearing', 'LM10LUU bearing', [page + 3, page + 4], [b.rear], [140, 22], move(b.bearing, [0, -60, 0]),
          [`Place the LM10LUU bearing in the ${K} block rear.`], [RODS_8MM]),
        step('clip', 'End clip', [page + 4], [b.rear], [140, 22], move(b.clip, [50 * out, 0, 0]),
          [`Place the ${K} end clip over the bearing.`]),
        step('clip-screws', 'End clip screws', [page + 4], [b.rear, b.clip], [140, 22], auto(b.clipRearScrews, 0, 0.3),
          [`Fasten the ${K} end clip with two M3x30 SHCS, into the square nuts of the ${K} block rear.`]),
        step('front-screws', 'Bearing screws', [page + 5], [b.front], [-65, 22], auto(b.axles, 0, 0.3),
          [`Insert two M3x30 SHCS through the ${K} block front, from its outer face.`]),
        step('front-square-nuts', 'Square nuts, block front', [page + 5], [b.front], [55, 22], move(b.frontSquares, [0, 30, 0], 0, 0.3),
          [`Insert two M3 square nuts into the slots of the ${K} block front.`]),
        step('front-bearings', 'F623 bearings and shims', [page + 6], [b.front], [55, 22], b.stacks.flatMap((s, n) => move(s, [0, 45, 0], n, 0.25)),
          ['On each M3x30 SHCS, stack an M3 x 0.5mm shim, an F623 bearing, a shim, a second F623 bearing and a shim.', 'The flanges of the two bearings face away from each other.']),
        step('join', 'Block front onto block rear', [page + 7], [b.rear, b.clip], [-60, 25], move(b.front, [0, -70, 0]),
          [`Fit the ${K} block front, with its bearings, onto the ${K} block rear.`]),
        step('block-screws', 'Block screws', [page + 7], b.roots, [-140, 22], [...auto(b.joinScrews, 0, 0.3), ...auto(b.clipFrontScrews, 1, 0.3)],
          ['Fasten the two halves with two M3x30 SHCS from the front.', `Fasten the ${K} end clip to the ${K} block front with two more M3x30 SHCS.`])
      ];
    };

    const m5 = (key, slot) => [left[key][slot], right[key][slot]];
    const gantry = [...left.roots, extrusion, ...right.roots];
    // The rail screws go in from the two outer ones inward, left then right.
    const railOrder = [0, 5, 1, 4, 2, 3].map(n => railScrews[n]);
    const TOP_FRONT_BACK = 'one from the top, one from the front and one from the back';

    // Every part of the chapter without a parent: what a later chapter moves to carry the gantry.
    assemblies.xGantry = [...gantry];

    return [
      ...blockSteps(left, 'XZ Block - Left', [15, 16]),
      ...blockSteps(right, 'XZ Block - Right', [24]),
      {
        id: 'xg-ext-front', section: 'Extrusion Preparation - Front', title: 'T-nuts, front and top slot', pages: [32, 33],
        bench: [extrusion], view: {az: -65, el: 30},
        movers: [...move(railNuts, [0, -30, 0], 0, 0.15), ...move(m5('m5Nuts', 'front'), [0, -30, 0], 1, 0.3), ...move(m5('m5Nuts', 'top'), [0, 0, 30], 1, 0.3, 0.6)],
        text: ['Insert six M3 roll-in T-nuts into the front slot of the 2020 extrusion.', 'At each end, insert one M5 roll-in T-nut into the front slot and one into the top slot.'],
        notes: [{kind: 'check', title: 'Extrude this', text: 'The 2020 Extrusion should be no more than 352mm maximum length! Some tolerance for length is built into the printed parts. Check for flatness on the front side of the extrusion to make sure the linear rail will sit flush on the face of the extrusion.'}]
      },
      {
        id: 'xg-ext-back', section: 'Extrusion Preparation - Back', title: 'T-nuts, back slot', pages: [34],
        bench: [extrusion], view: {az: 115, el: 30},
        movers: move(m5('m5Nuts', 'back'), [0, 30, 0], 0, 0.3),
        text: ['At each end, insert one M5 roll-in T-nut into the back slot.', 'Insert four M3 roll-in T-nuts into the back slot, in two pairs.'],
        notes: [{kind: 'tip', title: 'M3 T-nuts of the back slot', text: 'The four M3 roll-in T-nuts are not drawn in this step. They appear in the XZ Axis chapter, with the gantry bumper and the door puller anchor they hold.'}]
      },
      {
        id: 'xg-ext-left', section: 'Extrusion + Left XZ Block', title: 'Extrusion into the left XZ block', pages: [35],
        bench: left.roots, view: {az: -65, el: 25},
        movers: move(extrusion, [90, 0, 0]),
        text: ['Slide the prepared extrusion into the left XZ block.'],
        notes: [{kind: 'tip', title: 'Tolerance tip', text: 'The X and Z Block Parts are designed with an extra 1 mm of clearance at each end. That is, it can accommodate the 2020 Extrusion to have a max length of 352mm!'}]
      },
      {
        id: 'xg-ext-left-screws', section: 'Extrusion + Left XZ Block', title: 'M5x8 BHCS, left', pages: [35],
        bench: [...left.roots, extrusion], view: {az: -65, el: 25},
        movers: auto(Object.values(left.m5Screws), 0, 0.3),
        text: [`Loosely install three M5x8 BHCS: ${TOP_FRONT_BACK}.`]
      },
      {
        // The extrusion already carries the left block, so both slide in together: a second
        // move on the bench (`again`) for parts the earlier steps installed.
        id: 'xg-ext-right', section: 'Extrusion + Right XZ Block', title: 'Extrusion into the right XZ block', pages: [36],
        bench: right.roots, view: {az: -115, el: 25},
        movers: move([extrusion, ...left.roots], [-90, 0, 0], 0, 0).map(m => ({...m, again: true})),
        text: ['Slide the other end of the prepared extrusion into the right XZ block.']
      },
      {
        id: 'xg-ext-right-screws', section: 'Extrusion + Right XZ Block', title: 'M5x8 BHCS, right', pages: [36],
        bench: gantry, view: {az: -115, el: 25},
        movers: auto(Object.values(right.m5Screws), 0, 0.3),
        text: [`Install three M5x8 BHCS: ${TOP_FRONT_BACK}.`]
      },
      {
        id: 'xg-rail', section: 'Linear Rail', title: 'MGN12 rail', pages: [37],
        bench: [...gantry, carriage], view: {az: -65, el: 30},
        movers: move(rail, [0, -60, 0]),
        text: ['Place the MGN12 rail, with its carriage, on the front face of the 2020 extrusion.', 'Center the rail with the two mgn12_rail_guide_x2.'],
        notes: [
          {kind: 'warn', title: 'Tip', text: 'Do not let the MGN12H Linear Rail Carriage slide off the end of the rail, or you will risk losing all the ball bearings inside! Temporarily secure the rail carriage towards the center of the linear rail with a piece of tape.'},
          {kind: 'tip', title: 'Positioning', text: 'Use the mgn12_rail_guide_x2 to center the MGN12 Rail against the 2020 extrusion profile. The rail should be centered in between the two ends of the extrusion both horizontally (left and right) as well as vertically (up and down).'}
        ],
        extras: [{name: 'MGN12 rail guide', qty: 2, kind: 'tool', reused: true}, {name: 'Piece of tape', qty: 1, kind: 'misc'}]
      },
      {
        id: 'xg-rail-screws', section: 'Linear Rail', title: 'M3x8 SHCS', pages: [38],
        bench: gantry, view: {az: -65, el: 30},
        movers: auto(railOrder, 0, 0.35),
        text: ['Fasten the MGN12 rail with six M3x8 SHCS, in every second hole.'],
        notes: [
          {kind: 'tip', title: 'Order matters', text: 'Alternate left side then right side, working from the two outer screws inward.'},
          {kind: 'tip', title: 'Lube your rails', text: 'Most linear rails arrive with shipping oil. To ensure smooth gliding motion and long service life, this oil needs to be removed and its rail carriage greased. We recommend EP2 or SCH220 (or similar) greases. We’ve attached a link to a video guide to get you started.', link: 'https://voron.link/agu0nes'}
        ]
      }
    ];
  }
};
