// ABOUTME: Chapter 06, Y Axis (manual pp. 67-100): the Y motor mount, the idler bracket, the four
// ABOUTME: rod holders, the belt tensioner under the Y-carriage, the linear rods and the Y-belt.

const pulleyAlignment = require('../pulley-alignment.cjs');

module.exports = {
  chapter: 'Y Axis',
  steps: ({I, asm, pick, add, each, part, center, auto, move, placement}) => {
    const size = (i, k) => I[i].bbox[1][k] - I[i].bbox[0][k];
    const upright = i => size(i, 2) > size(i, 1);
    const exactly = (list, n, what) => { if (list.length !== n) throw Error(`${what}: expected ${n}, found ${list.length}`); return list; };
    const byHeight = (a, b) => center(a)[2] - center(b)[2];
    // A sub-assembly built on the bench is carried to its place by movers marked `again`.
    const carry = (ids, vec, phase) => move(ids, vec, phase, 0).map(m => ({...m, again: true}));

    // Motor mount. The CAD holds two motors in the same place, 38 mm and 40 mm long;
    // the 38 mm one ends inside the pulley, as the manual draws it.
    const motorBracket = add('y-motor-bracket', 'Y motor bracket', pick(/Y Motor_16T:1\/y_motor_bracket/, 1), 'primary', {note: '16T pulley version in the CAD'});
    const motor = add('y-motor', 'Y stepper motor', pick(/Y Motor_16T:1\/LDO-42STH38-1684MAC/, 1), 'motor');
    const pulley = add('y-motor-pulley', 'GT2 pulley', pick(/Y Motor_16T:1\/GT2 16T v1:1\//, 5), 'motion', {parent: motor, note: '16 teeth, with its two grub screws'});
    // The alignment tool of the pulley step. The CAD has it lying on the bed: it is drawn on the
    // motor's face (z = 38.35), on the screw hole at +x, +y of the shaft, with the side marked
    // Bearing Clips at the shaft. The motor's own origin is on the shaft's axis. The Y motor
    // mount has no M3x30 SHCS, so the screw that holds the tool is one of the X motor's.
    const [shaftX, shaftY] = [3, 7].map(n => I[part(motor).inst[0]].matrix[n]);
    const align = pulleyAlignment({asm, I, add, placement}, {
      id: 'y', name: 'Y alignment tool', motor, tool: pick(/BA_Pulley_Align_Tool_Y_Axis/, 1)[0], mark: 'Bearing Clips', screw: pick(/X Motor - 16T:1\/M3x30 SHCS v1:1$/, 1)[0],
      shaft: [0, 0, 1], face: [shaftX, shaftY, 38.35], hole: [shaftX + 15.5, shaftY + 15.5, 38.35]
    });
    const motorMountScrews = pick(/Y Motor_16T:1\/M3x10 SHCS/, 6);
    const motorScrews = each('y-motor-screw', 'M3x10 SHCS', exactly(motorMountScrews.filter(upright), 4, 'motor screws'), 'bolt', {parent: motorBracket});
    const motorInserts = each('y-motor-insert', 'M3 heat set insert', pick(/Y Motor_16T:1\/M3 Threaded Insert/, 2), 'insert', {parent: motorBracket});
    const motorFrameScrews = each('y-motor-frame-screw', 'M3x10 SHCS', exactly(motorMountScrews.filter(i => !upright(i)), 2, 'motor mount frame screws'), 'bolt', {parent: 'frame-rear-plate'});

    // Idler bracket. The stack on the bracket, from the bottom up: shim, bearing, shim, bearing, shim.
    const idler = add('y-idler-bracket', 'Y idler bracket', pick(/Y Idler_Assembly:1\/IdlerBracket/, 1), 'primary');
    const idlerInserts = each('y-idler-insert', 'M3 heat set insert', pick(/Y Idler_Assembly:1\/M3 Threaded Insert/, 2), 'insert', {parent: idler});
    const idlerHexNut = add('y-idler-hex-nut', 'M3 hex nut', pick(/Y Idler_Assembly:1\/M3_Hexnut \(1\):1\/M3_Hexnut/, 1), 'nut', {parent: idler});
    const idlerLockNut = add('y-idler-lock-nut', 'M3 nylon lock nut', pick(/Y Idler_Assembly:1\/M3 Nyloc Nut/, 2), 'nut', {parent: idler});
    const idlerShims = each('y-idler-shim', 'M3 x 0.5mm shim', pick(/Y Idler_Assembly:1\/F623 Bearing Stack:1\/M3 Shim/, 3).sort(byHeight), 'shim', {parent: idler});
    const idlerBearings = each('y-idler-bearing', 'F623 bearing', pick(/Y Idler_Assembly:1\/F623 Bearing Stack:1\/F623 Bearing/, 2).sort(byHeight), 'bearing', {parent: idler});
    const idlerAxle = add('y-idler-axle', 'M3x30 BHCS', pick(/Y Idler_Assembly:1\/M3x30 BHCS/, 1), 'bolt', {parent: idler});
    const idlerFrameScrews = each('y-idler-frame-screw', 'M3x10 SHCS', pick(/Y Idler_Assembly:1\/M3x10 SHCS/, 2), 'bolt', {parent: 'frame-front-plate'});

    // Rod holders. A front holder stands in front of the front plate, a rear holder hangs on
    // the front of the rear plate. Each clamps its rod with one upright screw into a flat square
    // nut. `n` holds how many pieces of each other kind the holder has.
    const rodHolder = (key, name, base, plate, n) => {
      const P = re => new RegExp(base + re);
      const [bodyInst] = pick(P('=>'), 1);
      const body = add(`y-rod-${key}`, name, bodyInst, 'primary');
      const front = i => center(i)[1] < center(bodyInst)[1];
      const flat = i => size(i, 2) < size(i, 1);
      const inserts = pick(P('M3 Threaded Insert'), n.frontInserts + n.backInserts);
      const nuts = pick(P('M3 Square Nut'), 1 + n.plateNuts);
      const screws = pick(P('M3x10 SHCS'), 1 + n.frameScrews);
      const hardware = (id, label, list, count, kind, parent = body) => each(`y-rod-${key}-${id}`, label, exactly(list, count, `${name}, ${id}`), kind, {parent});
      return {
        body,
        frontInserts: hardware('front-insert', 'M3 heat set insert', inserts.filter(front), n.frontInserts, 'insert'),
        backInserts: hardware('back-insert', 'M3 heat set insert', inserts.filter(i => !front(i)), n.backInserts, 'insert'),
        clampNut: hardware('clamp-nut', 'M3 square nut', nuts.filter(flat), 1, 'nut'),
        plateNuts: hardware('plate-nut', 'M3 square nut', nuts.filter(i => !flat(i)), n.plateNuts, 'nut'),
        clampScrew: hardware('clamp-screw', 'M3x10 SHCS', screws.filter(upright), 1, 'bolt'),
        frameScrews: hardware('frame-screw', 'M3x10 SHCS', screws.filter(i => !upright(i)), n.frameScrews, 'bolt', plate)
      };
    };
    const FRONT = {frontInserts: 2, backInserts: 4, plateNuts: 0, frameScrews: 4}, REAR = {frontInserts: 0, backInserts: 0, plateNuts: 2, frameScrews: 2};
    const FL = rodHolder('fl', 'Y rod holder front left', 'Left Rod Assembly:1/Y Rod Front Left:1/', 'frame-front-plate', FRONT);
    const FR = rodHolder('fr', 'Y rod holder front right', 'Right Rod Assembly:1/Y Rod Front Right:1/', 'frame-front-plate', FRONT);
    const BL = rodHolder('bl', 'Y rod holder rear left', 'Left Rod Assembly:1/Y Rod Rear Left:1/', 'frame-rear-plate', REAR);
    const BR = rodHolder('br', 'Y rod holder rear right', 'Right Rod Assembly:1/Y Rod Rear Right:1/', 'frame-rear-plate', REAR);

    // Y-carriage. The builder brings it assembled (p.91): the clip screws and nuts are one
    // part, so they stay out of the hardware counts. The CAD also holds an MK4 carriage in the
    // same place; the bearings, clips and tensioner sit on the MK3 one.
    const carriage = add('y-carriage', 'Y-carriage', pick(/Bed Assembly:1\/Prusa MK3 Y Carriage/, 1), 'bed', {note: 'Prusa MK3 Y-carriage in the CAD'});
    const carriageBearings = each('y-lm8uu', 'LM8UU bearing', pick(/Bed Assembly:1\/LM8UU/, 3), 'bearing', {parent: carriage});
    const bearingClips = each('y-bearing-clip', 'Bearing clip', pick(/Bed Assembly:1\/Bearing Clip/, 3), 'misc', {parent: carriage});
    const clipScrews = add('y-bearing-clip-screws', 'Bearing clip screws · M3x12 SHCS and M3 nylon lock nuts', [...pick(/Bed Assembly:1\/M3x12 SHCS/, 6), ...pick(/Bed Assembly:1\/M3 Nyloc Nut/, 12)], 'bed', {parent: carriage});
    const carriageParts = [carriage, ...carriageBearings, ...bearingClips, clipScrews];

    // Tensioner, under the carriage. The front half has no parent: it gets its nut on the
    // bench. The rear half hangs on the front half, so the two can be shown alone.
    const tensFront = add('y-tensioner-front', 'Y belt tensioner front', pick(/Y_Belt_Tensioner:1\/M3S Bearing Clip 16T:1\/Front_Y_Tensioner/, 1), 'primary', {note: 'bearing clips, M3S, 16T version in the CAD'});
    const tensRear = add('y-tensioner-rear', 'Y belt tensioner rear', pick(/Y_Belt_Tensioner:1\/M3S Bearing Clip 16T:1\/Rear_Y_Tensioner/, 1), 'primary', {parent: tensFront, note: 'bearing clips, M3S, 16T version in the CAD'});
    const tensNut = add('y-tensioner-nut', 'M3 square nut', pick(/Y_Belt_Tensioner:1\/M3 Square Nut/, 1), 'nut', {parent: tensFront});
    const tensFrontScrew = add('y-tensioner-front-screw', 'M3x16 BHCS', pick(/Y_Belt_Tensioner:1\/M3x16 BHCS/, 1), 'bolt', {parent: tensFront});
    const tensScrew = add('y-tensioner-screw', 'M3x20 SHCS', pick(/Y_Belt_Tensioner:1\/M3x20 SHCS/, 1), 'bolt', {parent: tensRear});
    const tensShim = add('y-tensioner-shim', 'M3 x 0.5mm shim', pick(/Y_Belt_Tensioner:1\/M3 Shim/, 1), 'shim', {parent: tensRear});
    const tensSlotScrew = add('y-tensioner-slot-screw', 'M3x10 BHCS', pick(/Y_Belt_Tensioner:1\/M3x10 BHCS/, 1), 'bolt', {parent: tensRear});
    // One belt clip sits in each half, at the outer end.
    const [clipInRear, clipInFront] = pick(/Y_Belt_Tensioner:1\/\[a\]_belt_clip/, 2).sort((a, b) => center(a)[1] - center(b)[1]);
    const beltClipRear = add('y-belt-clip-1', 'Belt clip', clipInRear, 'accent', {parent: tensRear});
    const beltClipFront = add('y-belt-clip-2', 'Belt clip', clipInFront, 'accent', {parent: tensFront});

    const rods = each('y-rod', '8mm x 370mm linear rod', pick(/Rod Assembly:1\/Linear Rod - 8x370mm/, 2), 'rod', {parent: carriage});
    const belt = add('y-belt', 'Y-belt', pick(/Y_Belts_Toothed:1\/16T Belt/, 1), 'belt');

    const UPSIDE_DOWN = {kind: 'tip', title: 'Seen from below', text: 'The manual draws the Y-carriage upside down, with the bearings on top. The view here is from below.'};
    const HOLDER_VARIANTS = {kind: 'tip', title: 'Y rod holders', text: 'Two variants of the front and rear Y rod holders are provided depending on which type of M3 square nut you are using. Prusa (slim)-style M3 square nuts: M3S. Voron V0-style square nuts: V0S. Example: y_rod_holder_front_M3S.stl, y_rod_holder_rear_V0S.stl.'};
    const MOUNT = 'Motor Mount', IDLER = 'Idler Bracket', TENSIONER = 'Y Tensioner';
    const ROD_FL = 'Y Rod Holder - Front Left', ROD_FR = 'Y Rod Holder - Front Right', ROD_BL = 'Y Rod Holder - Back Left', ROD_BR = 'Y Rod Holder - Back Right';

    return [
      {
        id: 'y-motor-pulley', section: MOUNT, title: 'Pulley on the motor', pages: [70],
        bench: [motor], view: {az: 135, el: 26},
        movers: [...move(align.tool, [0, 0, 45]), ...auto([align.screw], 1), ...move(pulley, [0, 0, 45], 2)],
        text: [
          'Temporarily secure the Y alignment tool to the Y stepper motor with an M3x30 SHCS.',
          'Slide the GT2 pulley onto the motor shaft. The notch on the alignment tool matches up with the teeth on the pulley.',
          'Tighten the set screws to secure the pulley.'
        ],
        notes: [
          {kind: 'tip', title: 'Pulley alignment', text: 'Use the side of the tool that matches the clips you are using: MK4-style bearing clips or MK3-style U-bolts.'},
          {kind: 'tip', title: 'Drawn here', text: 'The drawing shows the side of the tool marked Bearing Clips at the pulley.'},
          {kind: 'warn', title: 'Pulley orientation', text: 'Note the correct orientation of the pulley!'},
          {kind: 'tip', title: 'Threadlocker', text: 'We suggest applying a small drop of blue threadlocker (Loctite 242) to the set screws.'},
          {kind: 'warn', title: 'Flat of the shaft', text: 'Be sure that one set screw aligns against the flat part of the motor shaft!'}
        ],
        extras: [{name: 'Blue threadlocker (Loctite 242)', qty: 1, kind: 'misc', reused: true}]
      },
      {
        id: 'y-motor-bracket', section: MOUNT, title: 'Motor in the bracket', pages: [71],
        bench: [motorBracket], view: {az: -55, el: 28},
        movers: [...carry(motor, [0, 0, -75], 0), ...auto(motorScrews, 1, 0.12)],
        text: ['Place the Y stepper motor, with its pulley, in the Y motor bracket.', 'Fasten the motor with four M3x10 SHCS through the top of the bracket.'],
        notes: [{kind: 'tip', title: 'Motor mount', text: 'Your X and Z motor mount may have different embossed text depending on which mount you need based on what gearing you selected. Example: y_motor_bracket_16T_pulley, y_motor_bracket_20T_pulley.'}]
      },
      {
        id: 'y-motor-inserts', section: MOUNT, title: 'Heat set inserts', pages: [72],
        bench: [motorBracket, motor], view: {az: 125, el: 18},
        movers: auto(motorInserts, 0, 0.2),
        text: ['Install two M3 heat set inserts in the back of the Y motor bracket.']
      },
      {
        id: 'y-motor-mount', section: MOUNT, title: 'Mount on the rear frame', pages: [72],
        view: {az: 118, el: 24},
        movers: [...carry([motorBracket, motor], [0, 0, 100], 0), ...auto(motorFrameScrews, 1, 0.15)],
        text: ['Set the motor mount on the Prusa rear frame, with the motor inside the frame.', 'Fasten it with two M3x10 SHCS through the rear frame.']
      },

      {
        id: 'y-idler-inserts', section: IDLER, title: 'Heat set inserts', pages: [75],
        bench: [idler], view: {az: 125, el: 20},
        movers: auto(idlerInserts, 0, 0.2),
        text: ['Install two M3 heat set inserts in the back of the Y idler bracket.']
      },
      {
        id: 'y-idler-hex-nut', section: IDLER, title: 'Hex nut', pages: [75],
        bench: [idler], view: {az: -55, el: 32},
        movers: move(idlerHexNut, [0, 0, 28]),
        text: ['Insert an M3 hex nut into the recess on top of the bracket.']
      },
      {
        id: 'y-idler-lock-nut', section: IDLER, title: 'Nylon lock nut', pages: [75],
        bench: [idler], view: {az: -55, el: -32},
        movers: move(idlerLockNut, [0, 0, -28]),
        text: ['Insert an M3 nylon lock nut into the recess on the underside of the bracket.'],
        notes: [{kind: 'tip', title: 'Seen from below', text: 'The manual draws the bracket upside down for this nut. The view here is from below.'}]
      },
      {
        id: 'y-idler-bearings', section: IDLER, title: 'Idler bearings', pages: [76],
        bench: [idler], view: {az: -55, el: 22},
        movers: [
          ...move(idlerShims[0], [0, 0, 14], 0), ...move(idlerBearings[0], [0, 0, 22], 1), ...move(idlerShims[1], [0, 0, 32], 2),
          ...move(idlerBearings[1], [0, 0, 40], 3), ...move(idlerShims[2], [0, 0, 50], 4), ...move(idlerAxle, [0, 0, 90], 5)
        ],
        text: [
          'Stack on the bracket: an M3 x 0.5mm shim, an F623 bearing, a shim, a second F623 bearing and a third shim.',
          'The flanges of the two bearings face away from each other.',
          'Fasten the stack with an M3x30 BHCS.'
        ]
      },
      {
        id: 'y-idler-mount', section: IDLER, title: 'Mount on the front frame', pages: [77],
        view: {az: 80, el: 20},
        movers: [...carry(idler, [0, -70, 0], 0), ...auto(idlerFrameScrews, 1, 0.15)],
        text: ['Hook the idler bracket over the top edge of the Prusa front frame.', 'Secure it to the frame with two M3x10 SHCS.']
      },

      {
        id: 'y-rod-fl-front-inserts', section: ROD_FL, title: 'Heat set inserts, front', pages: [80],
        bench: [FL.body], view: {az: -62, el: 22},
        movers: auto(FL.frontInserts, 0, 0.2),
        text: ['Install two M3 heat set inserts in the front face of the Y rod holder.'],
        notes: [HOLDER_VARIANTS]
      },
      {
        id: 'y-rod-fl-back-inserts', section: ROD_FL, title: 'Heat set inserts, back', pages: [80],
        bench: [FL.body], view: {az: 118, el: 22},
        movers: auto(FL.backInserts, 0, 0.15),
        text: ['Install four M3 heat set inserts in the back face of the Y rod holder.']
      },
      {
        id: 'y-rod-fl-clamp', section: ROD_FL, title: 'Square nut and clamp screw', pages: [81],
        bench: [FL.body], view: {az: -40, el: 26},
        movers: [...move(FL.clampNut, [26, 0, 0], 0), ...auto(FL.clampScrew, 1)],
        text: ['Slide an M3 square nut into the slot under the rod clamp.', 'Install an M3x10 SHCS loosely in the clamp.']
      },
      {
        id: 'y-rod-fl-mount', section: ROD_FL, title: 'Mount on the front frame', pages: [82],
        view: {az: 68, el: 22},
        movers: [...carry(FL.body, [0, -80, 0], 0), ...auto(FL.frameScrews, 1, 0.12)],
        text: ['Hold the Y rod holder assembly against the Prusa front frame.', 'Fasten it with four M3x10 SHCS through the front frame.']
      },

      {
        id: 'y-rod-fr-build', section: ROD_FR, title: 'Repeat for the front right holder', pages: [83],
        bench: [FR.body], view: {az: -158, el: 20},
        movers: [...auto(FR.frontInserts, 0, 0.15), ...auto(FR.backInserts, 1, 0.12), ...move(FR.clampNut, [-26, 0, 0], 2), ...auto(FR.clampScrew, 3)],
        text: [
          'Repeat the steps just shown for the front right Y rod holder. The parts are mirrored, but otherwise identical.',
          'Install six M3 heat set inserts: two in the front face and four in the back face.',
          'Slide an M3 square nut into the slot under the rod clamp and install an M3x10 SHCS loosely.'
        ]
      },
      {
        id: 'y-rod-fr-mount', section: ROD_FR, title: 'Mount on the front frame', pages: [83],
        view: {az: 112, el: 22},
        movers: [...carry(FR.body, [0, -80, 0], 0), ...auto(FR.frameScrews, 1, 0.12)],
        text: ['Fasten the front right Y rod holder to the Prusa front frame with four M3x10 SHCS.']
      },

      {
        id: 'y-rod-bl-nuts', section: ROD_BL, title: 'Square nuts', pages: [87],
        bench: [BL.body], view: {az: 112, el: -24},
        movers: [...move(BL.clampNut, [26, 0, 0], 0), ...move(BL.plateNuts, [0, 0, -26], 1, 0.2)],
        text: ['Slide an M3 square nut into the slot under the rod clamp.', 'Insert two M3 square nuts through the bottom of the Y rod holder.'],
        notes: [
          HOLDER_VARIANTS,
          {kind: 'tip', title: 'Tip', text: 'The two square nuts inserted through the bottom of the y_rod_holder_rear may be prone to falling out depending on part tolerances. A small piece of tape can be used to temporarily retain them until the next step!'}
        ],
        extras: [{name: 'Tape (optional)', qty: 1, kind: 'misc', reused: true}]
      },
      {
        id: 'y-rod-bl-clamp', section: ROD_BL, title: 'Clamp screw', pages: [87],
        bench: [BL.body], view: {az: 55, el: 30},
        movers: auto(BL.clampScrew, 0),
        text: ['Install an M3x10 SHCS loosely in the clamp.']
      },
      {
        id: 'y-rod-bl-mount', section: ROD_BL, title: 'Mount on the rear frame', pages: [88],
        view: {az: 112, el: 24},
        movers: [...carry(BL.body, [0, -70, 0], 0), ...auto(BL.frameScrews, 1, 0.15)],
        text: ['Hold the Y rod holder against the Prusa rear frame.', 'Fasten it with two M3x10 SHCS through the rear frame, into the two square nuts.']
      },

      {
        id: 'y-rod-br-build', section: ROD_BR, title: 'Repeat for the back right holder', pages: [89],
        bench: [BR.body], view: {az: 68, el: -14},
        movers: [...move(BR.clampNut, [-26, 0, 0], 0), ...move(BR.plateNuts, [0, 0, -26], 1, 0.2), ...auto(BR.clampScrew, 2)],
        text: [
          'Repeat the steps just shown for the back right Y rod holder. The parts are mirrored, but otherwise identical.',
          'Insert three M3 square nuts and install an M3x10 SHCS loosely in the clamp.'
        ],
        extras: [{name: 'Tape (optional)', qty: 1, kind: 'misc', reused: true}]
      },
      {
        id: 'y-rod-br-mount', section: ROD_BR, title: 'Mount on the rear frame', pages: [89],
        view: {az: 68, el: 24},
        movers: [...carry(BR.body, [0, -70, 0], 0), ...auto(BR.frameScrews, 1, 0.15)],
        text: ['Fasten the back right Y rod holder to the Prusa rear frame with two M3x10 SHCS.']
      },

      {
        id: 'y-carriage-assembled', section: 'Y-Carriage', title: 'Start from an assembled Y-carriage', pages: [91],
        bench: carriageParts, view: {az: -60, el: -30}, movers: [],
        text: ['Start with an assembled Prusa MK3 or MK4 Y-carriage, with its bearings.'],
        notes: [
          {kind: 'tip', title: 'Bearing clips', text: 'The Prusawire Team recommends upgrading to the newer bearing clips (introduced with the MK3S+/MK4-style) in lieu of the original MK3 U-bolts. Both are supported, however.'},
          {kind: 'tip', title: 'Prusa MK3 Y-carriage (with U-bolts)', text: 'For reference, see the Prusa MK3 guide: chapter 2, steps 24 through 27.', link: 'https://help.prusa3d.com/guide/2-y-axis-assembly_25488#26528'},
          {kind: 'tip', title: 'Prusa MK3S+/MK4 Y-carriage (with bearing clips)', text: 'For reference, see the Prusa guide: chapter 7, steps 12 through 11.', link: 'https://help.prusa3d.com/guide/7-y-carriage-heatbed-assembly_707785#718723'},
          UPSIDE_DOWN
        ]
      },

      {
        id: 'y-tensioner-nut', section: TENSIONER, title: 'Square nut', pages: [94],
        bench: [tensFront], view: {az: -125, el: 30},
        movers: move(tensNut, [0, 0, 26]),
        text: ['Insert an M3 square nut into the slot of the Y belt tensioner front.'],
        notes: [{kind: 'tip', title: 'Y belt tensioner', text: 'Multiple variants of the y_belt_tensioner are provided depending on which type of M3 square nut, bearing clip, and motor pulley you are using. MK4-style bearing clips: Bearing_Clips. MK3-style U-bolts: U_Bolts. Prusa (slim)-style M3 square nuts: M3S. Voron V0-style square nuts: V0S. Prusa-spec 16T gears: 16T. Switchwire-spec 20T gears: 20T. Example: y_belt_tensioner_Bearing_Clips_M3S_16T.stl.'}]
      },
      {
        id: 'y-tensioner-front', section: TENSIONER, title: 'Tensioner front', pages: [94, 95],
        bench: [carriage], view: {az: -60, el: -32},
        movers: [...carry(tensFront, [0, 0, -55], 0), ...auto([tensFrontScrew], 1)],
        text: ['Place the Y belt tensioner front on the Y-carriage, on the side of the bearings.', 'Fasten it with an M3x16 BHCS.'],
        notes: [UPSIDE_DOWN]
      },
      {
        id: 'y-tensioner-rear', section: TENSIONER, title: 'Tensioner rear', pages: [95],
        bench: [carriage, tensFront], view: {az: -60, el: -32},
        movers: move(tensRear, [0, 0, -55]),
        text: ['Place the Y belt tensioner rear on the Y-carriage, around the tensioner front.'],
        notes: [UPSIDE_DOWN]
      },
      {
        id: 'y-tensioner-screw', section: TENSIONER, title: 'Tension screw', pages: [96],
        bench: [tensFront], view: {az: -60, el: -32},
        movers: auto([tensScrew], 0),
        text: ['Install an M3x20 SHCS loosely through the tensioner rear, into the square nut of the tensioner front.'],
        notes: [
          {kind: 'tip', title: 'Tip', text: 'Make sure not to fully tighten the M3x20 SHCS and keep the two tensioner halves spread apart. This is how you tension the Y-Axis Belt later!'},
          {kind: 'tip', title: 'Shown without the Y-carriage', text: 'The two tensioner halves are shown alone here, seen from below. They stay on the Y-carriage.'}
        ]
      },
      {
        id: 'y-tensioner-slot-screw', section: TENSIONER, title: 'Slot screw', pages: [97],
        bench: [carriage, tensFront], view: {az: -60, el: -32},
        movers: move([tensShim, tensSlotScrew], [0, 0, -30], 0, 0),
        text: ['Install an M3x10 BHCS with an M3 x 0.5mm shim through the slot of the tensioner rear, into the Y-carriage.'],
        notes: [UPSIDE_DOWN]
      },

      {
        id: 'y-rods', section: 'Y Linear Rods', title: 'Linear rods', pages: [98],
        bench: [carriage, tensFront], view: {az: -60, el: -28},
        movers: move(rods, [0, -300, 0], 0, 0.3),
        text: ['Carefully insert the two 8mm x 370mm linear rods into the bearings of the Y-carriage.'],
        notes: [{kind: 'tip', title: 'Tip', text: 'Make sure the linear rods are clean and debris free before carefully inserting into the bearings.'}, UPSIDE_DOWN]
      },
      {
        id: 'y-carriage-mount', section: 'Y-Carriage and Rod Assembly', title: 'Carriage and rods on the frame', pages: [99],
        view: {az: -112, el: 34},
        movers: carry([carriage, tensFront], [0, -70, 45], 0),
        text: [
          'Insert the rods into the rear holders first.',
          'Slide the rod and Y-carriage assembly toward the back until you are able to insert the front of the rods into the front holders.',
          'Slide the rods forward until flush with the front of the front rod holders.',
          'Tighten the M3x10 SHCS until snug.'
        ],
        notes: [{kind: 'tip', title: 'Tip', text: 'Make sure the M3x10 SHCS for each of the four rod holders is loose before inserting.'}]
      },
      {
        id: 'y-belt', section: 'Y-Belt', title: 'Y-belt', pages: [100],
        view: {az: -122, el: 34},
        movers: [...move(belt, [55, 0, 0], 0), ...move(beltClipRear, [0, -30, 0], 1), ...move(beltClipFront, [0, 30, 0], 1)],
        text: ['Install the Y-belt and tension it. Follow the complete procedure on the Prusawire documentation site.'],
        notes: [
          {kind: 'tip', title: 'Y-belt installation and tensioning', text: 'The Y-Belt must be installed and tensioned properly to ensure smooth and accurate motion. The complete procedure can be found on the Prusawire Documentation Site.', link: 'https://prusawire.positron3d.com/hardware/y-belt.html'},
          {kind: 'tip', title: 'Extra belt length', text: 'Extra belt length has been specified in the BOM; it is expected to have some leftover belt afterwards.'},
          {kind: 'warn', title: 'Do not cut your belt', text: 'DO NOT cut your belt until you certain you have done it correctly. It is okay to leave a little extra length hanging out of the tensioner until final assembly and validation.'}
        ]
      }
    ];
  }
};
