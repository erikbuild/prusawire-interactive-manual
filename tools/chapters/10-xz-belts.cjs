// ABOUTME: Chapter 10, XZ Belts (manual p. 116): the X-belt and the Z-belt as the CAD models them, and
// ABOUTME: the belt clips at their ends on the X carriage. Routing and tensioning stay text and a link.

module.exports = {
  chapter: 'XZ Belts',
  steps: ({pick, add, each, center, part, hostOf, move}) => {
    const byY = (a, b) => center(a)[1] - center(b)[1];
    // The two belts lie side by side, each one long solid and four short ones. The front belt
    // runs over the pulley of the X motor, the rear belt over the pulley of the Z motor.
    const solids = pick(/16T_Toothed:1\/=>/, 10), inFront = i => center(i)[1] < -23.5;
    const xBelt = add('belt-x', 'X-belt', solids.filter(inFront), 'belt');
    const zBelt = add('belt-z', 'Z-belt', solids.filter(i => !inFront(i)), 'belt');
    if (part(xBelt).inst.length !== 5 || part(zBelt).inst.length !== 5) throw Error('XZ Belts: the belt solids are not 5 + 5');

    // Four clips sit at the belt ends on the X carriage: two accent ones in the X carriage left,
    // and a primary one in each belt tensioner retainer.
    const leftClips = each('belt-clip', 'Belt clip', pick(/X Carriage:1\/\[a\]_belt_clip_x4/, 2).sort(byY), 'accent', {parent: 'xc-left'});
    const retainers = ['xc-retainer-1', 'xc-retainer-2'].map(id => [id, part(id).inst[0]]);
    const rightClips = each('belt-retainer-clip', 'X carriage belt clip', pick(/X Belt Tension Block Assembly:1\/X Carriage_belt_clip_x2/, 2).sort(byY), 'primary', i => ({parent: hostOf(i, retainers), note: 'in the belt tensioner retainer'}));

    const PROCEDURE = {kind: 'tip', title: 'XZ-belt installation and tensioning', text: 'The X-Belt and Z-Belt must be installed and tensioned properly to ensure smooth and accurate gantry motion. The complete procedure can be found on the Prusawire Documentation Site.', link: 'https://prusawire.positron3d.com/hardware/xz-belt.html'};

    return [
      {
        id: 'belt-xz', section: 'XZ-Belts', title: 'X-belt and Z-belt', pages: [116],
        view: {az: -75, el: 12},
        movers: move([xBelt, zBelt], [0, 0, 0], 0, 0),
        text: ['Match your belt lengths exactly before you start.', 'Install the X-belt and the Z-belt and tension them. Follow the complete procedure on the Prusawire documentation site (see manual page 116).'],
        notes: [
          PROCEDURE,
          {kind: 'tip', title: 'Extra belt length', text: 'Extra belt length has been specified in the BOM; it is expected to have some leftover belt afterwards.'},
          {kind: 'warn', title: 'Do not cut your belt', text: 'DO NOT cut your belt until you certain you have done it correctly. It is okay to leave a little extra length hanging out of the tensioner until final assembly and validation.'},
          {kind: 'tip', title: 'Drawn here', text: 'The drawing shows the two belts in place. It does not show how they are routed or tensioned.'}
        ]
      },
      {
        id: 'belt-clips', section: 'XZ-Belts', title: 'Belt clips', pages: [116],
        view: {az: -108, el: 16},
        movers: [...move(rightClips, [45, 0, 0], 0, 0.3), ...move(leftClips, [-30, 0, 0], 1, 0.3)],
        text: ['Fit the belt clips at the belt ends on the X carriage, as the complete procedure on the Prusawire documentation site describes (see manual page 116).'],
        notes: [
          PROCEDURE,
          {kind: 'tip', title: 'Belt clips', text: 'You will require both of the apex clips [a]_belt_clip_x2.stl (1 set of 2 parts).'},
          {kind: 'tip', title: 'Drawn here', text: 'The drawing shows four clips, as the CAD has them: two in the X carriage left and one in each belt tensioner retainer.'}
        ]
      }
    ];
  }
};
