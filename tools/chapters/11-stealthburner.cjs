// ABOUTME: Chapter 11, Stealthburner (manual p. 117): the finished Voron Stealthburner toolhead, drawn
// ABOUTME: as one part and mounted on the X carriage. The manual points to Voron's own manual for building it.

module.exports = {
  chapter: 'Stealthburner',
  steps: ({pick, add, move}) => {
    const toolhead = add('sb-toolhead', 'Voron Stealthburner', pick(/X Carriage:1\/Stealthburner:1\//, 1070), 'toolhead',
      {parent: 'xc-right', note: 'Clockwork 2 extruder, E3D Revo Voron hotend and LDO Nitehawk-SB toolhead board in the CAD'});

    return [
      {
        id: 'sb-toolhead', section: 'Stealthburner', title: 'Voron Stealthburner', pages: [117],
        view: {az: -60, el: 15},
        movers: move([toolhead], [0, -120, 0]),
        text: ['Build the Voron Stealthburner by following the Voron Stealthburner assembly manual.', 'Mount it on the X carriage.'],
        notes: [
          {kind: 'tip', title: 'Voron Stealthburner', text: 'The Voron Stealthburner is the officially supported Toolhead for Prusawire. Voron Stealthburner Assembly Manual:', link: 'https://github.com/VoronDesign/Voron-Stealthburner/blob/main/Manual/Assembly_Manual_SB.pdf'},
          {kind: 'tip', title: 'Other toolheads', text: 'Other toolheads are possible and an left as an exercise for the user. For example, an experimental AntHead mount is available on the Prusawire GitHub.'}
        ]
      }
    ];
  }
};
