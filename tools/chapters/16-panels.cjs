// ABOUTME: Chapter 16, Panels (manual pp. 147-156): the front deck panel on the front extrusions and
// ABOUTME: the two-piece rear panel on the rear extrusions, on printable T-nuts with M3x12 FHCS.

module.exports = {
  chapter: 'Panels',
  steps: ({I, pick, add, each, part, hostOf, center, inside, auto, move}) => {
    const extrusions = ['frame-ext-front-left', 'frame-ext-front-right', 'frame-ext-rear-left', 'frame-ext-rear-right'].map(id => [id, part(id).inst[0]]);
    // Left to right, then front to back, so the parts of a step move in that order.
    const byPlace = (a, b) => Math.round(center(a)[0] - center(b)[0]) || center(a)[1] - center(b)[1];
    const inOrder = list => [...list].sort(byPlace);
    // The manual lists the printed T-nut and its M3 hex nut as one item.
    const tnuts = (assembly, prefix, n) => Array.from({length: n}, (_, k) => {
      const P = re => new RegExp(`${assembly}/M3 Hex Nut Assembly:${k + 1}/` + re);
      return [...pick(P('M3 hex nut T-Nut 3030'), 1), ...pick(P('M3_Hexnut'), 1)];
    }).sort((a, b) => byPlace(a[0], b[0]))
      .map((pair, k) => add(`${prefix}-${k + 1}`, 'Printable M3 T-nut', pair, 'primary', {parent: hostOf(pair[0], extrusions), note: 'printed part + M3 hex nut'}));

    const F = re => new RegExp('FrontDeckAssembly:1/' + re);
    const frontTnuts = tnuts('FrontDeckAssembly:1', 'panel-front-tnut', 6);
    const front = add('panel-front', 'Deck panel front', pick(F('deck_panel_front'), 1), 'primary');
    const frontScrews = each('panel-front-screw', 'M3x12 FHCS', inOrder(pick(F('M3x12 FHCS'), 6)), 'bolt', {parent: front});

    const R = re => new RegExp('Rear Panel Assembly:1/' + re);
    const connector = add('panel-rear-connector', 'Deck panel rear connector', pick(R('deck_panel_rear_connector'), 1), 'primary');
    const nuts = each('panel-rear-nut', 'M3 hex nut', inOrder(pick(R('M3_Hexnut'), 4)), 'nut', {parent: connector});
    const left = add('panel-rear-left', 'Deck panel rear left', pick(R('deck_panel_rear_left'), 1), 'primary', {parent: connector});
    // The CAD holds both variants of the right half in the same place. The CAD's power supply is
    // the Prusa Black PSU, so that variant is drawn. The silverpsu-meanwellpsu variant is left out.
    const right = add('panel-rear-right', 'Deck panel rear right', pick(R('deck_panel_rear_right_deltablackpsu'), 1), 'primary', {parent: connector, note: 'deltablackpsu variant, for the Prusa Black PSU'});
    // Four of the eight screws join the halves over the connector, four hold the corners on the
    // extrusions. Each screw belongs to the half it passes through: the halves meet at the seam.
    const seam = I[part(left).inst[0]].bbox[1][0];
    const half = i => ({parent: center(i)[0] < seam ? left : right});
    const rearScrewInst = inOrder(pick(R('M3x12 FHCS'), 8));
    const overConnector = i => inside(center(i), part(connector).inst[0]);
    if (rearScrewInst.filter(overConnector).length !== 4) throw Error('rear panel: expected 4 screws over the connector');
    const joinScrews = each('panel-rear-join-screw', 'M3x12 FHCS', rearScrewInst.filter(overConnector), 'bolt', half);
    const rearTnuts = tnuts('Rear Panel Assembly:1', 'panel-rear-tnut', 4);
    const cornerScrews = each('panel-rear-screw', 'M3x12 FHCS', rearScrewInst.filter(i => !overConnector(i)), 'bolt', half);

    // The manual looks at the front deck from the front right and draws it without the Y-carriage
    // and the heatbed, which cover it. Those parts, and what rides on them, are hidden for the
    // front deck steps.
    // The rear panel is seen from straight behind: from there neither the power supply nor the
    // electronics case hides a corner.
    const FRONT = {az: -50, el: 32}, REAR = {az: 90, el: 50}, BENCH = {az: 50, el: 35};
    const OVER_THE_DECK = ['y-carriage', 'y-tensioner-front', 'y-belt', 'bed-heatbed', 'bed-spacer', ...Array.from({length: 8}, (_, k) => `bed-joint-${k + 1}`)];
    // The Y rods run 16.5 mm above the front deck, over both rows of T-nuts, and a bearing clip of
    // the Y carriage hangs 10.6 mm above it. The panels and the front screws start inside that gap.
    const TNUT_IN = [0, 0, 14], LOWERED = [0, 0, 10];
    const ASSEMBLY_NOTE = {kind: 'tip', title: 'Assembly note', text: 'The front panel is required to receive an official serial number when electronics are present in this cavity. The back panel may be omitted if wiring is well secured and tidy, but is recommended.'};
    const TNUT_NOTE = {kind: 'tip', title: 'Printable T-nuts', text: 'Each printable T-nut is a printed part with an M3 hex nut pressed into it. The manual labels it "M3 Printed Roll-in T-Nut for 3030 Extrusion".'};

    return [
      {
        id: 'panel-front-tnuts', section: 'Panels', title: 'T-nuts for the front deck panel', pages: [147, 149],
        view: FRONT, hide: OVER_THE_DECK,
        movers: move(frontTnuts, TNUT_IN, 0, 0.12),
        text: ['Roll three printable M3 T-nuts into the top slot of each front extrusion, six in total.'],
        notes: [ASSEMBLY_NOTE, TNUT_NOTE]
      },
      {
        id: 'panel-front-deck', section: 'Panels', title: 'Front deck panel', pages: [150],
        view: FRONT, hide: OVER_THE_DECK,
        movers: move([front], LOWERED),
        text: ['Place the front deck panel (deck_panel_front) on the front extrusions, with its six holes over the T-nuts.']
      },
      {
        id: 'panel-front-screws', section: 'Panels', title: 'Fasten the front deck panel', pages: [151],
        view: FRONT, hide: OVER_THE_DECK,
        movers: move(frontScrews, LOWERED, 0, 0.12),
        text: ['Fasten the front deck panel with six M3x12 FHCS, into the T-nuts.']
      },
      {
        id: 'panel-rear-nuts', section: 'Panels', title: 'Nuts in the rear panel connector', pages: [147, 152],
        bench: [connector], view: {az: 50, el: -35},
        movers: move(nuts, [0, 0, -22], 0, 0.12),
        text: ['Press four M3 hex nuts into the pockets on the underside of the rear panel connector (deck_panel_rear_connector).', 'Turn the connector over.'],
        notes: [ASSEMBLY_NOTE, {kind: 'tip', title: 'Seen from below', text: 'The manual draws the connector upside down for the nuts and then turns it over. The view here is from below.'}]
      },
      {
        id: 'panel-rear-left', section: 'Panels', title: 'Left half of the rear panel', pages: [152],
        bench: [connector], view: BENCH,
        movers: move([left], [0, 0, 50]),
        text: ['Set the left half of the rear panel (deck_panel_rear_left) on one half of the connector, with the two holes at its edge over two of the nuts.']
      },
      {
        id: 'panel-rear-right', section: 'Panels', title: 'Right half of the rear panel', pages: [153],
        bench: [connector], view: BENCH,
        movers: move([right], [0, 0, 50]),
        text: ['Set the right half of the rear panel (deck_panel_rear_right) on the other half of the connector, against the left half.'],
        notes: [{kind: 'tip', title: 'Rear panel', text: 'There are two variants of the right half of the rear panel. Prusa Black PSU: deck_panel_rear_right_deltablackpsu. Prusa Silver PSU (or the Meanwell LRS-350-24 / RSP-320-24): deck_panel_rear_right_silverpsu_meanwellpsu. The model shows the Prusa Black PSU variant.'}]
      },
      {
        id: 'panel-rear-join', section: 'Panels', title: 'Join the two halves', pages: [153],
        bench: [connector], view: BENCH,
        movers: auto(joinScrews, 0, 0.12),
        text: ['Fasten both halves to the connector with four M3x12 FHCS, into the M3 hex nuts.']
      },
      {
        id: 'panel-rear-tnuts', section: 'Panels', title: 'T-nuts for the rear panel', pages: [154],
        view: REAR,
        movers: move(rearTnuts, TNUT_IN, 0, 0.12),
        text: ['Roll two printable M3 T-nuts into the top slot of each rear extrusion, four in total: one near the frame and one near the rear plate.'],
        notes: [TNUT_NOTE]
      },
      {
        id: 'panel-rear-mount', section: 'Panels', title: 'Rear panel', pages: [155],
        view: REAR,
        movers: move([connector], LOWERED).map(m => ({...m, again: true})),
        text: ['Place the rear panel on the rear extrusions, around the Y motor and the rear Y rod holders, with its corner holes over the T-nuts.']
      },
      {
        id: 'panel-rear-screws', section: 'Panels', title: 'Fasten the rear panel', pages: [156],
        view: REAR,
        movers: auto(cornerScrews, 0, 0.12),
        text: ['Fasten the rear panel with four M3x12 FHCS, one in each corner, into the T-nuts.']
      }
    ];
  }
};
