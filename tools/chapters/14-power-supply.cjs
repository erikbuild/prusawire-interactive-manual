// ABOUTME: Chapter 14, Power Supply (manual p. 131): the Prusa Black PSU on the back of the frame's
// ABOUTME: right upright. One step, because the manual points to Prusa's guide for each PSU type.

module.exports = {
  chapter: 'Power Supply',
  steps: ({pick, add, each, center, auto, move}) => {
    const PSU = re => new RegExp('PSU Assembly:1/Prusa Black PSU:1/' + re);
    const MODS = 'https://github.com/Positron3D/Prusawire/tree/main/Mods';
    // Four M3x10 SHCS, sorted by x: the first two reach the T-nuts in the extrusion, the last
    // two hold the cover on the PSU.
    const m3x10 = pick(PSU('M3x10 SHCS'), 4).sort((a, b) => center(a)[0] - center(b)[0]);

    // The PSU as one unit: the Delta power supply with its mains inlet, switch and wiring, the
    // cover over them and the cover's two screws. The CAD holds two covers in the same place;
    // the Prusawire one is drawn.
    const psu = add('psu', 'Prusa Black PSU', [...pick(PSU('Delta PMZ-24V240WDAL:1/'), 43), ...pick(PSU('black_psu_cover_prusawire'), 1), ...m3x10.slice(2)], 'electronics');
    // The printable T-nuts sit in the outer slot of the rear right extrusion. The manual counts
    // the printed body and its M3 hex nut as one item.
    const tnuts = [1, 2].map(n => add(`psu-tnut-${n}`, 'Printable M3 T-nut', pick(PSU(`M3 Hex Nut Assembly:${n}/`), 2), 'primary', {parent: 'frame-ext-rear-right', note: 'printed part + M3 hex nut'}));
    // The screws hang on the frame parts, so they wait in place while the PSU comes in.
    const m3 = each('psu-m3x10', 'M3x10 SHCS', m3x10.slice(0, 2), 'bolt', {parent: 'frame-ext-rear-right'});
    const m4 = each('psu-m4x10', 'M4x10 BHCS', pick(PSU('M4x10 BHCS'), 2), 'bolt', {parent: 'frame'});

    return [
      {
        id: 'psu-mount', section: 'Power Supply', title: 'Power supply', pages: [131],
        view: {az: -25, el: 15},
        // The M3x10 SHCS start outside the PSU and reach the T-nuts through its cover.
        movers: [...move(tnuts, [25, 0, 0], 0, 0.2), ...move([psu], [120, 0, 0], 1), ...move(m3, [55, 0, 0], 2, 0.15), ...auto(m4, 2, 0.15, 0.3)],
        text: ['Mount the power supply (PSU) on the back of the Prusa frame.', 'Follow the guide for your PSU.'],
        notes: [
          {kind: 'tip', title: 'Power supply installation', text: 'The Power Supply (PSU) is a critical structural member of the Prusa i3 Frame Design. Installation will vary based on your chosen PSU. The BOM assumes hardware for the Prusa Black PSU.'},
          {kind: 'tip', title: 'Prusa Black PSU (easiest, most expensive)', text: 'See the Prusa guide: chapter 2, steps 17 through 17.', link: 'https://help.prusa3d.com/guide/2-frame-assembly_427481#428125'},
          {kind: 'tip', title: 'Prusa Silver PSU (not recommended)', text: 'Visit the Mods directory on GitHub.', link: MODS},
          {kind: 'tip', title: 'Meanwell LRS-350 / RSP-320 (more work, a little less expensive)', text: 'Visit the Mods directory on GitHub.', link: MODS},
          {kind: 'tip', title: 'Shown here', text: 'The CAD has the Prusa Black PSU: two printable M3 T-nuts in the rear right extrusion, two M3x10 SHCS through the PSU into them, and two M4x10 BHCS through the frame.'}
        ]
      }
    ];
  }
};
