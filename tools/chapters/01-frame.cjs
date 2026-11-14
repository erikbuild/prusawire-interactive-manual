// ABOUTME: Chapter 01, Frame (manual pp. 10-11): the bare Prusa i3 frame every later chapter builds on.
// ABOUTME: One reference step, because the manual points to Prusa's own frame assembly guides.

module.exports = {
  chapter: 'Frame',
  steps: ({pick, at, add}) => {
    // Front is y < 0 and left is the low-x side: the front extrusions run from the front plate
    // (y = -210) to the frame, the rear ones from the frame to the rear plate (y = 121).
    const frame = [
      add('frame', 'Prusa i3 frame', pick(/Frame Assembly:1\/Prusa MK4 Frame v6/, 1), 'frame', {note: 'MK4 frame in the CAD'}),
      add('frame-front-plate', 'Front plate', pick(/Frame Assembly:1\/Prusa i3 Front Plate/, 1), 'frame'),
      add('frame-rear-plate', 'Rear plate', pick(/Frame Assembly:1\/Prusa i3 Rear Plate/, 1), 'frame'),
      add('frame-ext-front-left', '3030 extrusion · 205 mm', at(/HFS6-3030-205/, [100, -107, 20]), 'extrusion', {note: 'front left'}),
      add('frame-ext-front-right', '3030 extrusion · 205 mm', at(/HFS6-3030-205/, [270, -107, 20]), 'extrusion', {note: 'front right'}),
      add('frame-ext-rear-left', '3030 extrusion · 120 mm', at(/HFS6-3030-120/, [63, 61, 20]), 'extrusion', {note: 'rear left'}),
      add('frame-ext-rear-right', '3030 extrusion · 120 mm', at(/HFS6-3030-120/, [307, 61, 20]), 'extrusion', {note: 'rear right'}),
      // The frame's own screws come with the frame: one part, so they stay out of the hardware counts.
      add('frame-screws', 'Frame screws · M5x16 BHCS', pick(/Frame Assembly:1\/M5x16 BHCS/, 32), 'frame')
    ];

    return [
      {
        id: 'frame-assembled', section: 'Frame', title: 'Start from an assembled frame', pages: [11],
        bench: frame, view: {az: -55, el: 22}, movers: [],
        text: ['Start with a bare, assembled Prusa i3 frame.', 'Make sure the frame is square and securely fastened together.'],
        notes: [
          {kind: 'tip', title: 'Prusa MK4 frame', text: 'For reference, see the Prusa MK4 frame assembly guide: chapter 2, steps 1 through 11.', link: 'https://help.prusa3d.com/guide/2-frame-assembly_707740#708424'},
          {kind: 'tip', title: 'Prusa MK3 frame', text: 'For the MK3 frame, see the Prusa MK3 guide: chapter 2, steps 1 through 10.', link: 'https://help.prusa3d.com/guide/2a-y-axis-assembly_406654#406662'}
        ]
      }
    ];
  }
};
