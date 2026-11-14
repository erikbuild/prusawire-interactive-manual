// ABOUTME: Chapter 07, Heatbed (manual p. 101): the assembled heatbed goes onto the Y-carriage.
// ABOUTME: Two reference steps, because the manual points to Prusa's own heatbed guides.

module.exports = {
  chapter: 'Heatbed',
  steps: ({I, pick, add, inside, center, move}) => {
    // The builder brings the heatbed assembled, with its cable and cable cover. Its screws and
    // nuts are grouped into a few parts, so they stay out of the hardware counts.
    const bed = add('bed-heatbed', 'Prusa MK52 heatbed', pick(/Bed Assembly:1\/Prusa MK52 Bed/, 1), 'bed');
    const assembled = [
      bed,
      // The CAD holds a 2 mm and a 3 mm nylon version of the cover bottom in the same place.
      add('bed-cable-cover-bottom', 'Heatbed cable cover bottom', pick(/Bed Assembly:1\/heatbed_cable_cover_bottom_3mm_nylon/, 1), 'primary', {parent: bed, note: '3 mm nylon version in the CAD'}),
      add('bed-cable-cover-top', 'Bed cable cover top', pick(/Bed Assembly:1\/bed_cable_cover_top/, 1), 'primary', {parent: bed}),
      add('bed-cable-cover-screws', 'Cable cover screws', [...pick(/Bed Assembly:1\/M3x8 BHCS/, 3), ...pick(/Bed Assembly:1\/M3 Hex Nut \(1\)/, 3)], 'bed', {parent: bed, note: '3 M3x8 BHCS and 3 M3 hex nuts in the CAD'}),
      add('bed-power-cable', 'Heatbed power cable', [...pick(/Bed Assembly:1\/Ring Terminal/, 8), ...pick(/Bed Assembly:1\/M3x10 BHCS/, 2), ...pick(/Bed Assembly \(1\):1\/M3 Nyloc Nut/, 4)], 'electronics', {parent: bed, note: 'the two ring terminals, with 2 M3x10 BHCS and 2 M3 nylon lock nuts in the CAD'})
    ];

    // What holds the bed on the carriage. An expansion joint is hollow: its M3x6 BHCS sits
    // inside it and goes down into the carriage, so the joint and its screw are one part.
    const jointScrews = pick(/Bed Assembly:1\/M3x6 BHCS/, 8);
    const joints = pick(/Bed Assembly:1\/Expansion Joints:1\//, 8).map((joint, n) => {
      const screw = jointScrews.filter(s => inside(center(s), joint, 2));
      if (screw.length !== 1) throw Error(`expansion joint ${I[joint].path.at(-2)}: expected 1 screw, found ${screw.length}`);
      return add(`bed-joint-${n + 1}`, 'Bed expansion joint', [joint, screw[0]], 'bed', {note: 'MK4 style, with its M3x6 BHCS'});
    });
    const spacer = add('bed-spacer', 'Round bed spacer', pick(/Bed Assembly:1\/Bushing 3\.1x6x8mm/, 1), 'bed', {note: 'MK3 style, at the centre of the bed'});
    const screws = add('bed-screws', 'Heatbed screws', [...pick(/Bed Assembly:1\/M3x4 FHCS/, 8), ...pick(/Bed Assembly:1\/M3x16 FHCS/, 1)], 'bed', {parent: bed, note: '8 M3x4 FHCS and 1 M3x16 FHCS in the CAD'});
    // The sheet and the marks printed on it are 41 solids in the CAD.
    const sheet = add('bed-steel-sheet', 'Textured PEI steel sheet', pick(/Bed Assembly:1\/Prusa Textured PEI Sheet/, 41), 'bed', {parent: bed});

    const MK3_GUIDE = 'https://help.prusa3d.com/guide/7-heatbed-psu-assembly_172872#172915';
    const MK4_GUIDE = 'https://help.prusa3d.com/guide/7-y-carriage-heatbed-assembly_707785#717626';

    return [
      {
        id: 'bed-assembled', section: 'Heatbed', title: 'Start from an assembled heatbed', pages: [101],
        bench: assembled, view: {az: 122, el: 28}, movers: [],
        text: ['Start with an assembled Prusa MK52 heatbed, or another clone bed such as the LDO Switchwire one.'],
        notes: [
          {kind: 'tip', title: 'Prusa MK3 heatbed assembly', text: 'For reference, see the Prusa MK3 guide: chapter 7, steps 1 through 11 for heatbed assembly.', link: MK3_GUIDE},
          {kind: 'tip', title: 'Prusa MK4 heatbed assembly', text: 'For reference, see the Prusa MK4 guide: chapter 7, steps 2 through 11 for heatbed assembly.', link: MK4_GUIDE}
        ]
      },
      {
        id: 'bed-mount', section: 'Heatbed', title: 'Mount the heatbed on the Y-carriage', pages: [101],
        view: {az: -122, el: 26},
        // Everything stays under the X gantry, which stands 100 mm above the heatbed in the CAD.
        movers: [
          ...move([...joints, spacer], [0, 0, 40], 0, 0.08),
          ...move(bed, [0, 0, 50], 1).map(m => ({...m, again: true})),
          ...move(screws, [0, 0, 25], 2), ...move(sheet, [0, 0, 45], 3)
        ],
        text: ['Mount the heatbed on the Y-carriage.'],
        notes: [
          {kind: 'tip', title: 'Bed spacers or expansion joints', text: 'The MK3 style round bed spacers are fine to use, however, the Prusawire Team strongly recommends the upgrade to the MK4 style bed expansion joints. They are both easier to install/maintain as well as a better design.'},
          {kind: 'tip', title: 'Prusa MK3 heatbed mounting', text: 'For reference, see the Prusa MK3 guide: chapter 7, steps 12 through 16 for heatbed mounting to the Y-carriage.', link: MK3_GUIDE},
          {kind: 'tip', title: 'Prusa MK4 heatbed mounting', text: 'For reference, see the Prusa MK4 guide: chapter 7, steps 33 through 38 for heatbed mounting to the Y-carriage.', link: MK4_GUIDE},
          {kind: 'tip', title: 'As drawn here', text: 'The CAD shows eight MK4 style bed expansion joints, one round spacer at the centre of the bed and a textured steel sheet.'}
        ]
      }
    ];
  }
};
