// ABOUTME: Chapter 08, Door Puller (manual pp. 102-108): the idler bracket with its bearing stack and
// ABOUTME: the bracket that holds the door puller, both on the back of the frame's left upright.

module.exports = {
  chapter: 'Door Puller',
  steps: ({pick, add, each, center, auto, move}) => {
    const IDLER = re => new RegExp('XZ Axis:1/Door Puller Idler:1/' + re);
    const MOUNT = re => new RegExp('XZ Axis:1/Door Puller:1/' + re);
    const byX = (a, b) => center(a)[0] - center(b)[0];
    const byY = (a, b) => center(a)[1] - center(b)[1];

    // Idler: the bearing stack sits on the back of the bracket, on an M3x30 SHCS that reaches
    // the heat set insert in the face that lies against the frame.
    const idler = add('door-idler-bracket', 'Door puller idler bracket', pick(IDLER('door_puller_idler_bracket'), 1), 'primary');
    const idlerInsert = add('door-idler-insert', 'M3 heat set insert', pick(IDLER('M3 Threaded Insert'), 1), 'insert', {parent: idler});
    const [shimIn, shimOut] = each('door-idler-shim', 'M3 x 0.5mm shim', pick(IDLER('F623 Bearing Stack_Keyback:1/M3 Shim'), 2).sort(byY), 'shim', {parent: idler});
    const [bearingIn, bearingOut] = each('door-idler-bearing', 'F623 bearing', pick(IDLER('F623 Bearing Stack_Keyback:1/F623 Bearing'), 2).sort(byY), 'bearing', {parent: idler});
    const idlerScrew = add('door-idler-screw', 'M3x30 SHCS', pick(IDLER('M3x30 SHCS'), 1), 'bolt', {parent: idler});
    const idlerMount = each('door-idler-m3x16', 'M3x16 SHCS', pick(IDLER('M3x16 SHCS'), 3), 'bolt', {parent: idler});

    // Mount: the door puller sits between the two sides of the bracket, on two M5x30 BHCS.
    const bracket = add('door-bracket', 'Door puller bracket', pick(MOUNT('door_puller_bracket'), 1), 'primary');
    const nuts = each('door-nut', 'M5 nut', pick(MOUNT('M5 Hexnut'), 2), 'nut', {parent: bracket});
    const puller = add('door-puller', 'Door puller', pick(MOUNT('Door Puller 63mm'), 1), 'misc', {parent: bracket});
    const m5 = each('door-m5', 'M5x30 BHCS', pick(MOUNT('M5x30 BHCS'), 2), 'bolt', {parent: bracket});
    // Three M3x10 SHCS hold the bracket to the frame. Sorted by x: the outer bottom one and the
    // top one are on p.107, the inner bottom one (x = 43) on p.108.
    const mountScrews = each('door-m3x10', 'M3x10 SHCS', pick(MOUNT('M3x10 SHCS'), 3).sort(byX), 'bolt', {parent: bracket});

    const again = m => ({...m, again: true});
    // The stack starts spread out along the screw, as the manual draws it.
    const stack = [shimIn, bearingIn, bearingOut, shimOut].flatMap((id, n) => move([id], [0, 14 + 9 * n, 0], 0, 0, 0.15 * n));
    const FROM_BEHIND = {az: 118, el: 20};

    return [
      {
        id: 'door-idler-insert', section: 'Idler', title: 'Heat set insert', pages: [104],
        bench: [idler], view: {az: -60, el: 20},
        movers: auto([idlerInsert]),
        text: ['Set an M3 heat set insert into the flat face of the door puller idler bracket.']
      },
      {
        id: 'door-idler-bearings', section: 'Idler', title: 'Bearing stack', pages: [104],
        bench: [idler], view: {az: 125, el: 20},
        movers: [...stack, ...move([idlerScrew], [0, 78, 0], 1)],
        text: ['Put an M3 x 0.5mm shim, two F623 bearings and a second M3 x 0.5mm shim on an M3x30 SHCS. The flanges of the bearings face outward.', 'Screw the M3x30 SHCS through the bracket into the heat set insert.']
      },
      {
        id: 'door-idler-mount', section: 'Idler', title: 'Idler onto the frame', pages: [105],
        view: FROM_BEHIND,
        movers: move([idler], [0, 70, 0]).map(again),
        text: ['Place the idler on the back of the Prusa frame, at the top of the left upright.'],
        notes: [{kind: 'tip', title: 'Wiring tip', text: 'The recess in door_puller_idler_bracket is designed to allow you to zip-tie your toolhead cabling. This functions as a strain relief and helps route the toolhead cabling down to the control board. There are zip-tie points on the door_puller_bracket as well.'}]
      },
      {
        id: 'door-idler-screws', section: 'Idler', title: 'Idler screws', pages: [105],
        view: FROM_BEHIND,
        movers: auto(idlerMount, 0, 0.15),
        text: ['Fasten the idler to the frame with three M3x16 SHCS.']
      },
      {
        id: 'door-nuts', section: 'Mount', title: 'M5 nuts', pages: [106],
        bench: [bracket], view: {az: 40, el: 20},
        movers: move(nuts, [30, 0, 0], 0, 0.2),
        text: ['Press two M5 nuts into the hexagonal pockets of the door puller bracket.']
      },
      {
        id: 'door-puller', section: 'Mount', title: 'Door puller', pages: [106],
        bench: [bracket], view: {az: 140, el: 20},
        movers: [...move([puller], [0, 75, 0]), ...auto(m5, 1, 0.2)],
        text: ['Place the door puller in the bracket.', 'Fasten it with two M5x30 BHCS, through the door puller into the M5 nuts.']
      },
      {
        id: 'door-mount', section: 'Mount', title: 'Mount onto the frame', pages: [107],
        view: FROM_BEHIND,
        movers: move([bracket], [0, 80, 0]).map(again),
        text: ['Place the mount on the back of the Prusa frame, below the idler.']
      },
      {
        id: 'door-mount-screws', section: 'Mount', title: 'Mount screws', pages: [107],
        view: {az: 125, el: 20},
        movers: auto(mountScrews.slice(0, 2), 0, 0.15),
        text: ['Fasten the mount with two M3x10 SHCS: one in the top slot and one in the outer bottom slot.']
      },
      {
        id: 'door-mount-third-screw', section: 'Mount', title: 'Third mount screw', pages: [108],
        view: {az: 50, el: 20},
        movers: auto(mountScrews.slice(2)),
        text: ['Fasten the inner bottom slot with a third M3x10 SHCS.']
      },
      {
        id: 'door-cord', section: 'Mount', title: 'Route the cord', pages: [108],
        view: {az: 115, el: 15}, focus: [puller, bearingIn, bearingOut], movers: [],
        text: ['Pull the cord out of the door puller and lead it up, over the two F623 bearings of the idler.', 'Bring it down to the door puller anchor on the gantry.']
      }
    ];
  }
};
