// ABOUTME: Chapter 17, Accessories (manual pp. 157-160): the Prusawire supplemental badge on the frame,
// ABOUTME: the ADXL mount on the Y-Carriage, and the spool holder with its filament guide and spools.

module.exports = {
  chapter: 'Accessories',
  steps: ({pick, add, each, auto, move}) => {
    const B = re => new RegExp('Prusawire Supplemental Badge \\(Combined\\):1/' + re);
    const badge = add('acc-badge', 'Prusawire supplemental badge', pick(B('Badge'), 1), 'primary');
    const vhb = add('acc-vhb', 'VHB tape · 10 mm x 80 mm', pick(B('VHB'), 1), 'misc', {parent: badge});

    // The mount clamps on the heatbed's front left expansion joint. The CAD repeats that joint
    // inside the ADXL assembly; it belongs to the heatbed and is left out here.
    const A = re => new RegExp('ADXL_Assembly:1/' + re);
    const mount = add('acc-adxl-mount', 'ADXL bed mount', pick(A('ADXL Mount Square:1/ADXL_Bed_Mount'), 1), 'primary', {note: 'ADXL_Bed_Mount_Square_Expansion_Joints, for MK4-style expansion joints'});
    const insert = add('acc-adxl-insert', 'M3 heat set insert', pick(A('M3 Threaded Insert'), 1), 'insert', {parent: mount});
    const clampScrew = add('acc-adxl-screw', 'M3x30 SHCS', pick(A('M3x30 SHCS'), 1), 'bolt', {parent: mount});
    const board = add('acc-adxl-board', 'ADXL board', pick(A('ADXL345'), 1), 'electronics', {parent: mount, note: 'ADXL345'});
    const sts = each('acc-adxl-sts', 'M2x10 STS', pick(A('M2x10 STS'), 2), 'bolt', {parent: board, note: 'self tapping plastic screw'});

    // Prusa's own spool holder and filament guide: one part each, as bought. The CAD hangs a
    // Prusament spool on each arm.
    const S = re => new RegExp('Accessories:1/Spool Holder:1/' + re);
    const holder = add('acc-spool-holder', 'Spool holder', pick(S('Spool Holder v1:1/'), 3), 'misc');
    const guide = add('acc-filament-guide', 'Filament guide', pick(S('Filament Guide:1/'), 9), 'misc', {parent: holder});
    const spoolLeft = add('acc-spool-left', 'Filament spool', pick(S('Prusament Spool v2 \\(1\\):1/'), 4), 'misc', {parent: holder, note: 'Prusament spool'});
    const spoolRight = add('acc-spool-right', 'Filament spool', pick(S('Prusament Spool v2:1/'), 4), 'misc', {parent: holder, note: 'Prusament spool'});

    const again = movers => movers.map(m => ({...m, again: true}));
    const SPOOLS = {az: -65, el: 15}, MOUNT_FROM_BELOW = {az: -110, el: -35};
    const UPSIDE_DOWN = {kind: 'tip', title: 'Seen from below', text: 'The manual draws the mount upside down for the ADXL board. The view here is from below.'};

    return [
      {
        id: 'acc-badge-vhb', section: 'Badge', title: 'VHB tape on the badge', pages: [158],
        bench: [badge], view: {az: 125, el: 25},
        movers: move([vhb], [0, 30, 0]),
        text: ['Stick a 10 mm x 80 mm strip of VHB tape to the back of the Prusawire Supplemental Badge.'],
        notes: [{kind: 'tip', title: 'Did you know?', text: 'VHB can be used in many structural applications. It is critical to cut the VHB to precisely 10mm x 80mm to maximize Core-XZ acceleration.'}]
      },
      {
        id: 'acc-badge', section: 'Badge', title: 'Badge on the frame', pages: [158],
        view: {az: -75, el: 12},
        movers: again(move([badge], [0, -60, 0])),
        text: ['Stick the badge to the top of the frame, right after the PRUSA lettering.']
      },
      {
        id: 'acc-adxl-insert', section: 'ADXL', title: 'Heat set insert in the ADXL mount', pages: [159],
        bench: [mount], view: {az: -110, el: 35},
        // The clamp runs at an angle across the mount: the insert goes into the end of its ear
        // along the clamp screw, from the side away from the screw head.
        movers: move([insert], [-5.5, -12.9, 0]),
        text: ['Install an M3 heat set insert in the ADXL bed mount.'],
        notes: [
          {kind: 'tip', title: 'I have a need… a need for speed', text: 'While many toolhead boards feature an onboard ADXL/accelerometer, that doesn’t help us with Y-Axis input shaping since Prusawire is a bed-slinger. We’ve included two ADXL mounts to attach to the front left Y-Carriage corner.'},
          {kind: 'tip', title: 'Two mounts', text: 'ADXL_Bed_Mount_by_Steve_Builds.stl when using MK3-style round bushings. ADXL_Bed_Mount_Square_Expansion_Joints.stl when using MK4-style expansion joints (shown here).'}
        ]
      },
      {
        id: 'acc-adxl-screw', section: 'ADXL', title: 'Screw in the ADXL mount', pages: [159],
        bench: [mount], view: {az: 20, el: 35},
        movers: auto([clampScrew]),
        text: ['Thread an M3x30 SHCS through the mount into the heat set insert.'],
        notes: [{kind: 'tip', title: 'Screw length', text: 'The parts list calls for an M3x20 SHCS. The drawing shows an M3x30 SHCS.'}]
      },
      {
        id: 'acc-adxl-board', section: 'ADXL', title: 'ADXL board', pages: [159],
        bench: [mount], view: MOUNT_FROM_BELOW,
        movers: move([board], [0, 0, -30]),
        text: ['Place the ADXL board on the underside of the mount.'],
        notes: [UPSIDE_DOWN]
      },
      {
        id: 'acc-adxl-sts', section: 'ADXL', title: 'Fasten the ADXL board', pages: [159],
        bench: [mount], view: MOUNT_FROM_BELOW,
        movers: auto(sts, 0, 0.15),
        text: ['Fasten the ADXL board with two M2x10 STS (self tapping screws).'],
        notes: [UPSIDE_DOWN]
      },
      {
        // The mount's opening closes around the expansion joint on every side but a gap narrower
        // than the joint, so no straight path leads the mount onto the installed joint. The manual
        // shows the mount in place and not how it gets there: the mount appears in its place, with
        // the heatbed that covers this corner hidden, as on the page.
        id: 'acc-adxl-mount', section: 'ADXL', title: 'ADXL mount on the Y-Carriage', pages: [159],
        view: {az: -125, el: 35}, hide: ['bed-heatbed'],
        movers: again(move([mount], [0, 0, 0])),
        text: ['Attach the ADXL mount to the front left corner of the Y-Carriage, around the expansion joint.'],
        notes: [{kind: 'tip', title: 'Shown in place', text: 'The manual draws this corner without the heatbed and shows the mount in place, not how it goes around the expansion joint. The model shows the same. The mount sits between the Y-Carriage and the heatbed.'}]
      },
      {
        id: 'acc-spool-holder', section: 'Spool Holder', title: 'Spool holder', pages: [160],
        view: SPOOLS,
        // The holder's clip reaches under the top beam of the frame from behind and ends in a short
        // lip over the beam's front edge, so the holder comes on from the back.
        movers: move([holder], [0, 80, 0]),
        text: ['Fit the spool holder on the top of the frame.']
      },
      {
        id: 'acc-filament-guide', section: 'Spool Holder', title: 'Filament guide', pages: [160],
        view: SPOOLS,
        movers: move([guide], [0, -90, 0]),
        text: ['Add the filament guide to the front of the spool holder.'],
        notes: [{kind: 'tip', title: 'Filament guide', text: 'Prusa’s instructions can be found at:', link: 'https://help.prusa3d.com/guide/filament-guide-addon-mk4s-mk4_413227'}]
      },
      {
        id: 'acc-spools', section: 'Spool Holder', title: 'Filament spools', pages: [160],
        view: SPOOLS,
        movers: [...move([spoolLeft], [-110, 0, 0]), ...move([spoolRight], [110, 0, 0], 0, 0.1, 0.2)],
        text: ['Hang a filament spool on each arm of the spool holder.']
      }
    ];
  }
};
