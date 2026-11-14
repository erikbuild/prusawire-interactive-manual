// ABOUTME: Chapter 05, Gantry Deracking (manual p. 66): one informational step that sums up the
// ABOUTME: de-racking of the X gantry and links to the full procedure on the documentation site.

module.exports = {
  chapter: 'Gantry Deracking',
  steps: ({assemblies}) => [
    {
      id: 'derack-gantry', section: 'Gantry Deracking', title: 'Gantry deracking', pages: [66],
      view: {az: -75, el: 15}, focus: [...assemblies.xGantry, 'xz-x-mount', 'xz-z-mount'], movers: [],
      text: [
        'De-rack the gantry: loosen certain screws on the gantry, bump the bottom of the gantry against the X and Z motor joints to align, and tighten the screws.',
        'This is the general idea. Follow the complete procedure on the Prusawire Documentation Site.'
      ],
      notes: [
        {kind: 'warn', title: 'Gantry deracking', text: 'The gantry de-racking procedure is critical to ensure smooth motion in X and Z.'},
        {kind: 'tip', title: 'Complete procedure', text: 'The complete procedure can be found on the Prusawire Documentation Site:', link: 'https://positron3d.github.io/Prusawire/hardware/gantry-deracking.html'}
      ]
    }
  ]
};
