// ABOUTME: Chapter 15, Electronics (manual pp. 132-146): the control board in its housing on the back
// ABOUTME: left of the frame, four brackets under the printer, and the layout and wiring pages.

module.exports = {
  chapter: 'Electronics',
  steps: ({pick, at, add, each, part, hostOf, center, auto, move}) => {
    const extrusions = ['frame-ext-front-left', 'frame-ext-front-right', 'frame-ext-rear-left', 'frame-ext-rear-right'].map(id => [id, part(id).inst[0]]);
    // Every mount hangs on two printable T-nuts in an extrusion, with an M3x12 SHCS into each. The
    // manual lists the printed T-nut and its M3 hex nut as one item. The screws hang on the
    // extrusion as well, so they wait in place while their bracket comes in.
    const fixing = (prefix, P) => {
      const tnuts = [1, 2].map(n => {
        const inst = [...pick(P(`M3 Hex Nut Assembly:${n}/M3 hex nut T-Nut 3030`), 1), ...pick(P(`M3 Hex Nut Assembly:${n}/M3_Hexnut`), 1)];
        return add(`${prefix}-tnut-${n}`, 'Printable M3 T-nut', inst, 'primary', {parent: hostOf(inst[0], extrusions), note: 'printed part + M3 hex nut'});
      });
      return {tnuts, screws: each(`${prefix}-m3x12`, 'M3x12 SHCS', pick(P('M3x12 SHCS'), 2), 'bolt', {parent: part(tnuts[0]).parent})};
    };
    const under = sub => re => new RegExp(sub + '/' + re);

    // Control board: the housing stands on the outside of the back left extrusion, open to the left.
    const R = under('Mainboards:1/Rambo Assembly:1');
    const base = add('elec-mcu-base', 'MCU base Einsy', pick(R('mcu_base_einsy'), 1), 'primary');
    // Four inserts sit in the back wall (x > 40) for the board; five on the open side for the cover and the cable clip.
    const inserts = pick(R('M3 Threaded Insert'), 9);
    const backInserts = each('elec-insert-back', 'M3 heat set insert', inserts.filter(i => center(i)[0] > 40), 'insert', {parent: base});
    const openInserts = each('elec-insert-open', 'M3 heat set insert', inserts.filter(i => center(i)[0] < 40), 'insert', {parent: base});
    const baseFixing = fixing('elec-base', R);
    // One of the five M3x8 SHCS in the CAD points into the frame. The other four hold the board,
    // where the manual calls for M3x10 SHCS.
    const frameScrewInst = at(R('M3x8 SHCS'), [43, 6, 71]);
    const frameScrew = add('elec-base-m3x8', 'M3x8 SHCS', frameScrewInst, 'bolt', {parent: 'frame'});
    // What goes into the base hangs on the base, so a screw waits in place while its part comes in.
    const einsy = add('elec-einsy', 'Einsy RAMbo', pick(R('Einsy RAMbo:1/'), 653), 'electronics', {parent: base});
    const einsyScrews = each('elec-einsy-screw', 'M3x10 SHCS', pick(R('M3x8 SHCS'), 5).filter(i => i !== frameScrewInst), 'bolt', {parent: base, note: 'M3x8 SHCS in the CAD'});
    const clip = add('elec-cable-clip', 'Heatbed cable clip', pick(R('heatbed_cable_clip'), 1), 'primary', {parent: base});
    const clipScrews = each('elec-clip-screw', 'M3x10 SHCS', pick(R('M3x10 SHCS'), 2), 'bolt', {parent: base});
    const cover = add('elec-mcu-cover', 'MCU cover Einsy', pick(R('mcu_cover_einsy'), 1), 'primary', {parent: base});
    const coverScrews = each('elec-cover-screw', 'M3x20 SHCS', pick(R('M3x20 SHCS'), 3), 'bolt', {parent: base});

    // The four brackets hang on the inner side of the extrusions, under the printer. A board and its
    // screws both hang on the bracket.
    const P = under('Electronics:1/Raspberry Pi:1');
    const piBracket = add('elec-pi-bracket', 'Raspberry Pi bracket', pick(P('raspberry_pi_bracket'), 1), 'primary');
    const pi = add('elec-pi', 'Raspberry Pi', pick(P('Raspberry Pi 4 Model B\\+:2/'), 109), 'electronics', {parent: piBracket, note: 'Raspberry Pi 4 Model B in the CAD'});
    const piScrews = each('elec-pi-screw', 'M2x10 STS', pick(P('M2x10 STS'), 4), 'bolt', {parent: piBracket, note: 'self tapping screw'});
    const piFixing = fixing('elec-pi', P);

    const B = under('Power:1/Buck Converter Assembly:1');
    const buckBracket = add('elec-buck-bracket', 'Daygreen MOSFET bracket', pick(B('daygreen_mosfet_bracket'), 1), 'primary');
    const buck = add('elec-buck', 'Daygreen 24V to 5V buck', pick(B('Daygreen 24V to 5V Converter'), 1), 'electronics', {parent: buckBracket});
    const buckScrews = each('elec-buck-screw', 'M3x10 SHCS', pick(B('M3x10 SHCS'), 4), 'bolt', {parent: buckBracket});
    const buckFixing = fixing('elec-buck', B);

    const W = under('Power:1/Wago Mount:1');
    const wagoMount = add('elec-wago-mount', 'Wago mount', pick(W('wago_mount'), 1), 'primary');
    const wagos = each('elec-wago', 'WAGO 221-413', pick(W('221-413'), 4).sort((a, b) => center(a)[1] - center(b)[1]), 'electronics', {parent: wagoMount});
    const wagoFixing = fixing('elec-wago', W);

    const N = under('Toolhead Boards:1/Nitehawk-SB USB:1');
    const nhBracket = add('elec-nh-bracket', 'NiteHawk-SB USB bracket', pick(N('nitehawk_sb_usb_bracket'), 1), 'primary');
    const nh = add('elec-nh', 'NiteHawk-SB breakout board', pick(N('nitehawk-usb-adapter-board'), 2), 'electronics', {parent: nhBracket});
    const nhScrews = each('elec-nh-screw', 'M3x10 SHCS', pick(N('M3x10 SHCS'), 3), 'bolt', {parent: nhBracket});
    const nhFixing = fixing('elec-nh', N);

    const FROM_LEFT = {az: 150, el: 14};
    const BENCH_VIEW = {kind: 'tip', title: 'Seen from below', text: 'The manual draws the bracket the other way up. Here it is shown as it sits on the printer, seen from below.'};
    const BOTTOM_VIEW = {kind: 'tip', title: 'Seen from below', text: 'The manual shows the frame in a bottom view. The view here is from below, with the printer upright.'};
    const TNUT = {kind: 'tip', title: 'Printable T-nuts', text: 'Each printable T-nut is a printed part with an M3 hex nut pressed into it.'};
    const LAYOUT = page => ({kind: 'tip', title: 'Layout and wiring', text: `You have flexibility in the placement of certain components and how to wire them. A possible layout is shown on manual page ${page}, but you may choose your own adventure.`});
    const TIDY = {kind: 'warn', title: 'Tidy wiring', text: 'To receive a serial, wiring must be tidy and secured from any motion component.'};
    const controlBoard = [base, einsy, clip, cover];

    // A bracket under the printer: two T-nuts roll into the inner slot of an extrusion (side = the
    // direction they come from along x), then the finished bracket comes up from below and is
    // screwed to them. The screws wait beside the bracket's path, clear of the board it carries.
    // `hide` names installed parts that cover the bracket and that the manual page leaves out.
    const underMount = m => [
      {
        id: `${m.id}-tnuts`, section: m.section, title: 'Printable T-nuts', pages: m.pages, view: m.view, hide: m.hide,
        movers: move(m.fixing.tnuts, [m.side * 28, 0, 0], 0, 0.15),
        text: [`Insert two printable M3 T-nuts into the slot on the inner side of the ${m.corner} extrusion.`],
        notes: [BOTTOM_VIEW]
      },
      {
        id: `${m.id}-mount`, section: m.section, title: m.title, pages: m.pages, view: m.view, hide: m.hide,
        movers: [...move(m.bracket, [m.side * 30, 0, -90]).map(x => ({...x, again: true})), ...auto(m.fixing.screws, 1, 0.15)],
        text: [`Hold the ${m.name} against the ${m.corner} extrusion, over the two T-nuts.`, 'Fasten it with two M3x12 SHCS.'],
        notes: [BOTTOM_VIEW]
      }
    ];

    return [
      {
        id: 'elec-base-inserts-back', section: 'Control Board', title: 'Heat set inserts, back of the base', pages: [132, 134],
        bench: [base], view: {az: 40, el: 20},
        movers: move(backInserts, [14, 0, 0], 0, 0.12),
        text: ['Press four M3 heat set inserts into the back of the MCU base, one at each corner.'],
        notes: [
          {kind: 'tip', title: 'Control board options', text: 'We demonstrate installation and usage of the Prusa Einsy RAMbo and housing. If re-using a MK2/MK3 RAMbo, discard the original housing. The BTT SKR Mini E3 is an excellent (cheaper and more powerful) option as well. Housing assembly for both is similar.'},
          {kind: 'tip', title: 'Printed parts', text: 'Einsy RAMbo: mcu_box_einsy.stl and mcu_cover_einsy.stl. BTT SKR Mini E3: mcu_box_skr_mini_e3.stl and mcu_cover_skr_mini_e3.stl.'}
        ]
      },
      {
        id: 'elec-base-inserts-open', section: 'Control Board', title: 'Heat set inserts, open side of the base', pages: [134],
        bench: [base], view: {az: 150, el: 22},
        movers: move(openInserts, [-14, 0, 0], 0, 0.12),
        text: ['Press five M3 heat set inserts into the open side of the MCU base: two in the bosses on one edge, and three at the opposite lower corner.']
      },
      {
        id: 'elec-base-tnuts', section: 'Control Board', title: 'Printable T-nuts', pages: [135],
        view: {az: 140, el: 18},
        movers: move(baseFixing.tnuts, [-28, 0, 0], 0, 0.15),
        text: ['Insert two printable M3 T-nuts into the slot on the outer side of the back left extrusion.'],
        notes: [TNUT]
      },
      {
        id: 'elec-base-place', section: 'Control Board', title: 'Base on the frame', pages: [135],
        view: FROM_LEFT,
        movers: move(base, [-110, 0, 0]).map(x => ({...x, again: true})),
        text: ['Hold the MCU base against the back left extrusion and the frame, over the two T-nuts.']
      },
      {
        id: 'elec-base-fasten', section: 'Control Board', title: 'Fasten the base', pages: [135],
        view: FROM_LEFT,
        movers: [...auto(baseFixing.screws, 0, 0.15), ...auto([frameScrew], 1)],
        text: ['Fasten the MCU base to the T-nuts with two M3x12 SHCS.', 'Fasten it to the frame with one M3x8 SHCS.']
      },
      // From here a part and its screws come in along the same axis, the part first. The screws
      // wait beyond the part's start, so the part does not pass through them.
      {
        id: 'elec-einsy', section: 'Control Board', title: 'Einsy RAMbo', pages: [136],
        view: FROM_LEFT,
        movers: [...move(einsy, [-45, 0, 0]), ...move(einsyScrews, [-78, 0, 0], 1, 0.12)],
        text: ['Place the Einsy RAMbo in the MCU base.', 'Fasten it with four M3x10 SHCS, one at each corner.']
      },
      {
        id: 'elec-cable-clip', section: 'Control Board', title: 'Heatbed cable clip', pages: [137],
        view: FROM_LEFT,
        movers: [...move(clip, [-30, 0, 0]), ...move(clipScrews, [-56, 0, 0], 1, 0.15)],
        text: ['Place the heatbed cable clip on the MCU base.', 'Fasten it with two M3x10 SHCS.']
      },
      {
        id: 'elec-cover', section: 'Control Board', title: 'Cover', pages: [138],
        view: FROM_LEFT,
        movers: [...move(cover, [-45, 0, 0]), ...move(coverScrews, [-72, 0, 0], 1, 0.15)],
        text: ['Close the MCU base with the MCU cover.', 'Fasten it with three M3x20 SHCS.']
      },

      {
        id: 'elec-pi-bracket', section: 'Raspberry Pi Mount', title: 'Raspberry Pi on its bracket', pages: [140],
        bench: [piBracket], view: {az: 30, el: -32},
        movers: [...move(pi, [0, 0, -35]), ...move(piScrews, [0, 0, -66], 1, 0.12)],
        text: ['Place the Raspberry Pi on the Raspberry Pi bracket.', 'Fasten it with four M2x10 STS (self tapping screws), one in each corner hole.'],
        notes: [BENCH_VIEW]
      },
      ...underMount({id: 'elec-pi', section: 'Raspberry Pi Mount', title: 'Mount the Raspberry Pi', pages: [140], view: {az: 20, el: -34}, corner: 'front left', side: 1, name: 'Raspberry Pi bracket', bracket: piBracket, fixing: piFixing}),

      {
        id: 'elec-buck-bracket', section: '24V to 5V Buck Mount', title: 'Buck converter on its bracket', pages: [141],
        bench: [buckBracket], view: {az: 150, el: -32},
        movers: [...move(buck, [0, 0, -35]), ...move(buckScrews, [0, 0, -68], 1, 0.12)],
        text: ['Place the Daygreen 24V to 5V buck on the Daygreen MOSFET bracket.', 'Fasten it with four M3x10 SHCS.'],
        notes: [BENCH_VIEW]
      },
      // The Y motor and its bracket (chapter 06) sit 3 mm from the buck bracket, between it and the
      // camera. Manual page 141 is drawn without them.
      ...underMount({id: 'elec-buck', section: '24V to 5V Buck Mount', title: 'Mount the buck converter', pages: [141], view: {az: 200, el: -40}, hide: ['y-motor', 'y-motor-bracket'], corner: 'back right', side: -1, name: 'Daygreen MOSFET bracket', bracket: buckBracket, fixing: buckFixing}),

      {
        id: 'elec-wago-bracket', section: 'Wago Mount', title: 'WAGOs in their mount', pages: [142],
        bench: [wagoMount], view: {az: 30, el: -32},
        movers: move(wagos, [0, 0, -40], 0, 0.15),
        text: ['Place four WAGO 221-413 in the Wago mount.'],
        notes: [BENCH_VIEW]
      },
      ...underMount({id: 'elec-wago', section: 'Wago Mount', title: 'Mount the WAGOs', pages: [142], view: {az: 10, el: -36}, corner: 'back left', side: 1, name: 'Wago mount', bracket: wagoMount, fixing: wagoFixing}),

      {
        id: 'elec-nh-bracket', section: 'Toolhead Board Breakout Mount', title: 'Breakout board on its bracket', pages: [143],
        bench: [nhBracket], view: {az: 150, el: -32},
        movers: [...move(nh, [0, 0, -30]), ...move(nhScrews, [0, 0, -52], 1, 0.12)],
        text: ['Place the NiteHawk-SB breakout board on the NiteHawk-SB USB bracket.', 'Fasten it with three M3x10 SHCS.'],
        notes: [BENCH_VIEW, {kind: 'tip', title: 'Toolhead board options', text: 'The parts list also allows the BTT SB2209 USB breakout, on the btt_sb2209_usb_bracket.'}]
      },
      ...underMount({id: 'elec-nh', section: 'Toolhead Board Breakout Mount', title: 'Mount the breakout board', pages: [143], view: {az: 160, el: -34}, corner: 'front right', side: -1, name: 'NiteHawk-SB USB bracket', bracket: nhBracket, fixing: nhFixing}),

      {
        id: 'elec-layout-power', section: 'General Layout', title: 'Power layout', pages: [144],
        view: {az: 180, el: -70}, focus: [...controlBoard, wagoMount, ...wagos, buckBracket, buck, piBracket, pi, nhBracket, nh], movers: [],
        text: ['Lay out and wire the power: 24VDC positive, ground and 5VDC USB power.', 'For the wiring diagram, see manual page 144.', 'Prioritize clean runs and secure wires where possible.'],
        notes: [LAYOUT(144), TIDY]
      },
      {
        id: 'elec-layout-data', section: 'General Layout', title: 'Data layout', pages: [145],
        view: {az: 180, el: -70}, focus: [...controlBoard, piBracket, pi, nhBracket, nh], movers: [],
        text: ['Lay out and wire the data: stepper motor wires, toolhead cable, USB and display cable.', 'For the wiring diagram, see manual page 145.', 'Prioritize clean runs and secure wires where possible.'],
        notes: [LAYOUT(145), TIDY]
      },
      {
        id: 'elec-heatbed-wiring', section: 'Heatbed and Toolhead Wiring', title: 'Heatbed wiring', pages: [146],
        view: FROM_LEFT, focus: controlBoard, movers: [],
        text: ['Wire and assemble the heatbed cabling.'],
        notes: [{kind: 'tip', title: 'Prusa MK4S heatbed assembly', text: 'The Prusa Assembly Guides are a good reference for wiring and assembly of the heatbed cabling. Reference Chapter 7, Steps 3 through 11.', link: 'https://help.prusa3d.com/guide/7-y-carriage-heatbed-assembly_707785#717694'}]
      },
      {
        id: 'elec-toolhead-wiring', section: 'Heatbed and Toolhead Wiring', title: 'Toolhead wiring', pages: [146],
        view: {az: 160, el: -34}, focus: [nhBracket, nh], movers: [],
        text: ['Wire the toolhead. This will vary based on your chosen toolhead and toolhead board (if using).'],
        notes: [
          {kind: 'tip', title: 'Protect the wiring', text: 'We suggest using the textile sleeve and nylon support to protect the wiring going to the toolhead.'},
          {kind: 'tip', title: 'Secure the umbilical', text: 'You can secure one end of the toolhead wiring to the recess on the door puller idler part. There are small passages for zip ties to pass through and secure the umbilical to the part. The other end can use the printed umbilical support on the toolhead (again, with zip ties).'}
        ]
      }
    ];
  }
};
