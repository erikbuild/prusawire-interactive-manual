// ABOUTME: Chapter 12, SuperPINDA (manual pp. 118-121): the SuperPINDA mount on the right side of the
// ABOUTME: X carriage and the SuperPINDA probe clamped in its ring.

module.exports = {
  chapter: 'SuperPINDA',
  steps: ({pick, add, each, center, inside, auto, move, I}) => {
    const C = re => new RegExp('X Carriage:1/' + re);
    const byZ = (a, b) => center(a)[2] - center(b)[2];

    const mountInst = pick(C('superpinda_mount'), 2);
    const mount = add('pinda-mount', 'SuperPINDA mount', mountInst, 'primary');
    // Of the heat set inserts that lie directly in the X carriage, one sits in the mount.
    const insertInst = pick(C('M3 Threaded Insert'), 11).filter(i => mountInst.some(j => inside(center(i), j)));
    if (insertInst.length !== 1) throw Error('SuperPINDA: the mount does not hold one heat set insert');
    const insert = add('pinda-insert', 'M3 heat set insert', insertInst, 'insert', {parent: mount});
    // Three M3x10 SHCS: two along x hold the mount on the X carriage, the third closes the clamp.
    const screws = pick(C('M3x10 SHCS'), 3), alongX = i => I[i].bbox[1][1] - I[i].bbox[0][1] < 6;
    const mountScrews = each('pinda-mount-screw', 'M3x10 SHCS', screws.filter(alongX).sort(byZ), 'bolt', {parent: mount});
    const clampInst = screws.filter(i => !alongX(i));
    if (mountScrews.length !== 2 || clampInst.length !== 1) throw Error('SuperPINDA: the M3x10 SHCS are not 2 + 1');
    const clampScrew = add('pinda-clamp-screw', 'M3x10 SHCS', clampInst, 'bolt', {parent: mount});
    const probe = add('pinda-probe', 'SuperPINDA', pick(C('SuperPINDA v1:1'), 3), 'electronics', {parent: mount});

    // The manual draws these pages without the toolhead.
    const hide = ['sb-toolhead'], FROM_RIGHT = {az: -30, el: 15};
    const again = m => ({...m, again: true});
    // The clamp screw and the insert it ends in lie on one horizontal axis, 25 degrees off x.
    // The screw comes in from its head end, the insert from the other end, the side of the mount
    // that faces the X carriage.
    const CLAMP_AXIS = [0.906, 0.423, 0], along = mm => CLAMP_AXIS.map(x => +(x * mm).toFixed(1));

    return [
      {
        id: 'pinda-insert', section: 'SuperPINDA Mount', title: 'Heat set insert', pages: [118, 119, 120],
        bench: [mount], view: {az: -120, el: 20},
        movers: move([insert], along(-14)),
        text: ['Install an M3 heat set insert in the SuperPINDA mount.'],
        notes: [{kind: 'tip', title: 'SuperPINDA', text: 'If re-using a Prusa SuperPINDA for bed mesh leveling, utilize the included toolhead mount. Configuration files assume this mounting positioning for bed meshing.'}]
      },
      {
        id: 'pinda-mount', section: 'SuperPINDA Mount', title: 'Mount onto the X carriage', pages: [120],
        hide, view: FROM_RIGHT,
        movers: move([mount], [40, 0, 0]).map(again),
        text: ['Hold the SuperPINDA mount against the right side of the X carriage.']
      },
      {
        id: 'pinda-mount-screws', section: 'SuperPINDA Mount', title: 'Mount screws', pages: [121],
        hide, view: FROM_RIGHT,
        movers: auto(mountScrews, 0, 0.3),
        text: ['Fasten the mount to the X carriage with two M3x10 SHCS.']
      },
      {
        id: 'pinda-probe', section: 'SuperPINDA Mount', title: 'SuperPINDA', pages: [121],
        hide, view: FROM_RIGHT,
        movers: move([probe], [0, 0, 60]),
        text: ['Put the SuperPINDA into the ring of the mount.']
      },
      {
        id: 'pinda-clamp-screw', section: 'SuperPINDA Mount', title: 'Clamp screw', pages: [118, 121],
        hide, view: FROM_RIGHT,
        movers: move([clampScrew], along(29)),
        text: ['Clamp the SuperPINDA in the ring with an M3x10 SHCS.'],
        notes: [{kind: 'check', title: 'Probe height', text: 'The SuperPINDA should be set so the probe is exactly 1.5mm from the build plate. A printed spacer can be used to set this more easily.', link: 'https://www.printables.com/model/57192-super-pinda-spinda-spinda-height-adjustment-tool-m'}]
      }
    ];
  }
};
