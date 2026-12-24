// ABOUTME: Chapter 04, XZ Axis (manual pp. 39-65): the X and Z motor assemblies, the two Z linear rods,
// ABOUTME: the X gantry carried onto them, the idler blocks, the gantry bumper and the door puller anchor.

const pulleyAlignment = require('../pulley-alignment.cjs');

module.exports = {
  chapter: 'XZ Axis',
  steps: ({pick, add, each, part, center, inside, meshVolume, auto, move, placement, assemblies, I, asm}) => {
    const byX = (a, b) => center(a)[0] - center(b)[0];
    const again = m => ({...m, again: true});
    const exactly = (list, n, what) => { if (list.length !== n) throw Error(`${what}: expected ${n}, found ${list.length}`); return list; };

    // The CAD holds the X idler block once and the Z idler block four times in one place, under
    // one name: its four variants, lettered on the back D8mm MK4, D8mm MK3, D10mm MK4 and D10mm MK3.
    // The X idler block is lettered D10mm MK4. Its pair is its mirror image, so it is the one Z
    // variant that encloses the same volume: the meshes of the pair differ by 0.3 mm³, and the
    // nearest other variant by 164 mm³.
    const xIdlerBody = pick(/Idler Block - Left:1\/X_Upper_Idlers/, 1)[0];
    const mirrorsX = i => Math.abs(meshVolume(i) - meshVolume(xIdlerBody)) < 20;
    const idlerBody = {
      x: xIdlerBody,
      z: exactly(pick(/Idler Block - Right:1\/Z_Upper_Idlers/, 4).filter(mirrorsX), 1, 'Z idler block variants that mirror the X idler block')[0]
    };

    // One side of the axis: the motor assembly at the bottom of the frame, the Z linear rod and the
    // idler block at the top. k is the letter in the part names ('x' left, 'z' right).
    const half = (k, side) => {
      const K = k.toUpperCase(), A = `XZ Axis - ${K} Assembly:1/`;
      const M = re => new RegExp(A + `${K} Motor:1/${K} Motor - 16T:1/` + re);
      const B = re => new RegExp(A + `Idler Block - ${side}:1/` + re);

      // Motor assembly. The motor mount lies against the frame. The motor carries the pulley and
      // the motor mount B, and the three come onto the motor mount as one piece.
      const mount = add(`xz-${k}-mount`, `${K} motor mount`, pick(M(`${K} Mount:1`), 1), 'primary', {note: '10mm x 325mm rod, 16T pulley version in the CAD'});
      const mountInsertInst = pick(M('M3 Threaded Insert'), 1)[0];
      const mountInsert = add(`xz-${k}-mount-insert`, 'M3 heat set insert', mountInsertInst, 'insert', {parent: mount});
      const frameScrews = each(`xz-${k}-mount-screw`, 'M3x10 SHCS', pick(M('M3x10 SHCS'), 3), 'bolt', {parent: mount});
      const motor = add(`xz-${k}-motor`, `${K} stepper motor`, pick(M('LDO-42STH40-1684AC'), 1), 'motor');
      const pulley = add(`xz-${k}-pulley`, 'GT2 pulley', pick(M('GT2 16T v1:1/'), 5), 'motion', {parent: motor, note: '16 teeth, with its two grub screws'});
      // The alignment tool of the pulley step, held by one of the motor's own two M3x30 SHCS. The
      // CAD has the tool lying on the bed: it is drawn on the motor's face (y = -36), on the screw
      // hole above the shaft on the side of the printer's middle, which turns the mark in use
      // (X or Z) up. The motor's own origin is on the shaft's axis.
      const [shaftX, , shaftZ] = [3, 7, 11].map(n => I[part(motor).inst[0]].matrix[n]), toMiddle = k === 'x' ? 15.5 : -15.5;
      const align = pulleyAlignment({asm, I, add, placement}, {
        id: `xz-${k}`, name: 'XZ alignment tool', motor, tool: pick(/BA_Pulley_Align_Tool_XZ_Axis/, 1)[0], mark: K, screw: pick(M('M3x30 SHCS v1:1$'), 1)[0],
        shaft: [0, 1, 0], face: [shaftX, -36, shaftZ], hole: [shaftX + toMiddle, -36, shaftZ + 15.5]
      });
      const mountB = add(`xz-${k}-mount-b`, `${K} motor mount B`, pick(M(`\\[a\\]_motor_mounts_${K}`), 1), 'accent', {parent: motor});
      // Three M3x20 SHCS: two hold the motor mount B on the motor, and one goes through the top
      // of the motor mount B into the heat set insert of the motor mount.
      const m3x20 = pick(M('M3x20 SHCS'), 3), reachesInsert = i => inside(center(mountInsertInst), i);
      const motorScrews = each(`xz-${k}-motor-screw`, 'M3x20 SHCS', exactly(m3x20.filter(i => !reachesInsert(i)), 2, `${K} motor screws`), 'bolt', {parent: mountB});
      const topScrew = add(`xz-${k}-top-screw`, 'M3x20 SHCS', exactly(m3x20.filter(reachesInsert), 1, `${K} top screw`), 'bolt', {parent: mountB});
      const longScrews = each(`xz-${k}-long-screw`, 'M3x30 SHCS', pick(M('M3x30 SHCS'), 2), 'bolt', {parent: mount});

      const rod = add(`xz-${k}-rod`, '10mm x 325mm linear rod', pick(new RegExp(A + 'Linear Rods - 10x325mm and 8x320mm:1/Linear Rod - 10x325mm'), 1), 'rod', {parent: mount, note: `${side.toLowerCase()} Z rod`});

      // Idler block. One M3x35 SHCS goes through the idler block B and carries two pairs of F623
      // bearings, with a shim before, between and after the bearings of each pair.
      const idler = add(`xz-${k}-idler`, `${K} idler block`, idlerBody[k], 'accent', {note: '10mm rod, MK4 frame version in the CAD'});
      const idlerInsert = add(`xz-${k}-idler-insert`, 'M3 heat set insert', pick(B('M3 Threaded Insert'), 1), 'insert', {parent: idler, note: 'optional, for a light bar'});
      const idlerScrew = add(`xz-${k}-idler-screw`, 'M3x10 SHCS', pick(B('M3x10 SHCS'), 1), 'bolt', {parent: idler});
      const idlerB = add(`xz-${k}-idler-b`, `${K} idler block B`, pick(B(`${k}_idler_block_b`), 1), 'primary', {parent: idler});
      const axle = add(`xz-${k}-idler-axle`, 'M3x35 SHCS', pick(B('M3x35 SHCS'), 1), 'bolt', {parent: idlerB});
      // The stack, listed from the idler block toward the idler block B.
      const count = {f623: 0, shim: 0};
      const stack = [...pick(B('F623 Bearing Stack:\\d/F623 Bearing'), 4), ...pick(B('F623 Bearing Stack:\\d/M3 Shim'), 6)].sort((a, b) => center(b)[1] - center(a)[1]).map(i => {
        const f623 = /F623 Bearing:/.test(I[i].name), name = f623 ? 'f623' : 'shim';
        return add(`xz-${k}-${name}-${++count[name]}`, f623 ? 'F623 bearing' : 'M3 x 0.5mm shim', i, f623 ? 'bearing' : 'shim', {parent: idler});
      });

      return {k, K, side, mount, mountInsert, frameScrews, motor, pulley, align, mountB, motorScrews, topScrew, longScrews, rod, idler, idlerInsert, idlerScrew, idlerB, axle, stack};
    };
    const left = half('x', 'Left'), right = half('z', 'Right');

    // The 2020 extrusion of the X gantry carries the bumper and the anchor on its back, each on two
    // M3 roll-in T-nuts in the back slot.
    const extrusion = part('xg-extrusion').id;
    const E = re => new RegExp('X Axis - Extrusion Assembly:1/' + re);
    const onExtrusion = (id, name, sub, file) => ({
      body: add(`xz-${id}`, name, pick(E(`${sub}:1/${file}`), 1), 'primary', {parent: extrusion}),
      nuts: each(`xz-${id}-tnut`, 'M3 roll-in T-nut for 2020 extrusion', pick(E(`${sub}:1/M3 Roll-In T Nut`), 2).sort(byX), 'tnut', {parent: extrusion})
    });
    const bumper = onExtrusion('bumper', 'Gantry frame bumper', 'Gantry Frame Bumper', 'gantry_frame_bumper');
    const bumperScrews = each('xz-bumper-screw', 'M3x20 SHCS', pick(E('Gantry Frame Bumper:1/M3x20 SHCS'), 2).sort(byX), 'bolt', {parent: bumper.body});
    const anchor = onExtrusion('anchor', 'Door puller anchor', 'Door Puller Anchor', 'door_puller_anchor');
    const anchorScrews = each('xz-anchor-screw', 'M3x10 SHCS', pick(E('Door Puller Anchor:1/M3x10 SHCS'), 2).sort(byX), 'bolt', {parent: anchor.body});
    const anchorEndScrew = add('xz-anchor-end-screw', 'M3x16 SHCS', pick(E('Door Puller Anchor:1/M3x16 SHCS'), 1), 'bolt', {parent: anchor.body});

    const MOTOR_MOUNTS = {kind: 'tip', title: 'Motor mounts', text: 'Your X and Z motor mount may have different embossed text depending on which mount you need based on the Z rods you are using and what gearing you selected. Prusa MK3 Rods are 8mm x 320mm and Prusa MK4 Rods are 10mm x 325mm. We support a few other rod length combinations to allow flexibility in sourcing. Jump ahead to the section on Linear Rods for more info. Example: motor_mounts_{rod-diameter}_{rod-length}_{gearing}, motor_mounts_10mm_325mm_20T'};
    const MOUNTS_DRAWN = {kind: 'tip', title: 'Drawn here', text: 'The drawing shows the motor mounts for 10mm x 325mm rods and 16T pulleys.'};
    const IDLER_BLOCKS = {kind: 'tip', title: 'Idler blocks', text: 'Four variants of the idler blocks are provided depending on which combination of Prusa Frame and Linear Rod diameter are used. Prusa MK3 Frame: MK3. Prusa MK4 Frame: MK4. 8mm Linear Rods: 8mm. 10mm Linear Rods: 10mm. Example: [a]_idler_block_{rod_diameter}_diameter__{frame-type}_frame, [a]_idler_block_10mm_diameter_MK4_frame'};
    const IDLERS_DRAWN = {kind: 'tip', title: 'Drawn here', text: 'The drawing shows the idler blocks for 10mm rods and the MK4 frame.'};
    const LIGHT = title => ({kind: 'tip', title, text: 'The Heat Set Insert at the top is optional and exists for lighting mods / light bars.'});
    const BACK_SLOT = {kind: 'tip', title: 'M3 T-nuts of the back slot', text: 'The manual inserts these M3 roll-in T-nuts into the back slot when the extrusion is prepared (p.34). They are drawn here, with the part they hold.'};

    // Makes the steps of one side in one section. Views are given for the left side: the right
    // side mirrors the left one, and so do its views.
    const stepIn = (h, section) => {
      const az = a => h === left ? a : ((180 - a + 540) % 360) - 180;
      return (name, title, pages, view, rest) => ({id: `xz-${h.k}-${name}`, section, title, pages, view: {az: az(view[0]), el: view[1]}, ...rest});
    };

    // `intro` holds the pages before the first instruction page p: the parts table (X only) and
    // the page with the rendering of the assembly. `pulleyEnd` is the end of the pulley that
    // goes onto the shaft first.
    const motorSteps = (h, intro, p, pulleyEnd, notes) => {
      const {K} = h, step = stepIn(h, `${K} Motor Assembly`), upright = h.side.toLowerCase();
      return [
        step('mount-insert', 'Heat set insert', [...intro, p], [-120, 25], {
          bench: [h.mount], movers: move(h.mountInsert, [0, -25, 0]),
          text: [`Install an M3 heat set insert in the ${K} motor mount.`], notes
        }),
        step('mount', 'Motor mount onto the frame', [p], [-120, 22], {
          movers: move(h.mount, [0, -70, 0]).map(again),
          text: [`Hold the ${K} motor mount against the front of the Prusa frame, at the bottom of the ${upright} upright.`]
        }),
        step('mount-screws', 'M3x10 SHCS', [p], [-120, 22], {
          movers: auto(h.frameScrews, 0, 0.25),
          text: [`Secure the ${K} motor mount to the frame with three M3x10 SHCS.`]
        }),
        step('pulley', 'Pulley on the motor', [p + 1], [125, 22], {
          bench: [h.motor], movers: [...move(h.align.tool, [0, 45, 0]), ...auto([h.align.screw], 1), ...move(h.pulley, [0, 45, 0], 2)],
          text: [
            `Temporarily secure the XZ alignment tool to the ${K} stepper motor with an M3x30 SHCS.`,
            `Slide the GT2 pulley onto the motor shaft, with its ${pulleyEnd} toward the motor. The notch on the alignment tool matches up with the teeth on the pulley.`,
            'Tighten the set screws to secure the pulley.'
          ],
          notes: [
            {kind: 'warn', title: 'Pulley orientation', text: 'Note the correct orientation of the pulley!'},
            {kind: 'tip', title: 'Alignment tool', text: `The arrow beside the ${K} on the tool points at the notch.`},
            {kind: 'tip', title: 'Threadlocker', text: 'We suggest applying a small drop of blue threadlocker (Loctite 242) to the set screws.'},
            {kind: 'warn', title: 'Flat of the shaft', text: 'Be sure that one set screw aligns against the flat part of the motor shaft!'}
          ],
          extras: [{name: 'Blue threadlocker (Loctite 242)', qty: 1, kind: 'misc', reused: true}]
        }),
        step('mount-b', 'Motor mount B', [p + 2], [125, 22], {
          bench: [h.motor], movers: move(h.mountB, [0, 50, 0]),
          text: [`Place the ${K} motor mount B on the ${K} stepper motor, around the pulley.`]
        }),
        step('mount-b-screws', 'M3x20 SHCS, motor mount B', [p + 2], [125, 22], {
          bench: [h.motor], movers: auto(h.motorScrews, 0, 0.3),
          text: [`Fasten the ${K} motor mount B to the motor with two M3x20 SHCS.`]
        }),
        step('motor', 'Motor onto the motor mount', [p + 3], [-125, 25], {
          movers: move(h.motor, [0, -90, 0]).map(again),
          text: [`Fit the ${K} motor, with its ${K} motor mount B, into the ${K} motor mount on the frame.`]
        }),
        step('motor-screws', 'M3x30 SHCS', [p + 3], [125, 20], {
          movers: auto(h.longScrews, 0, 0.3),
          text: [`Fasten the ${K} motor with two M3x30 SHCS, from the back of the ${K} motor mount.`]
        }),
        step('top-screw', 'M3x20 SHCS, top', [p + 4], [-125, 25], {
          movers: auto([h.topScrew]),
          text: [`Insert one M3x20 SHCS through the top of the ${K} motor mount B, from the front.`]
        })
      ];
    };

    // `intro` holds the pages before the first instruction page p: the variants and the parts
    // table (left only).
    const idlerSteps = (h, intro, p, notes) => {
      const {K} = h, step = stepIn(h, `Idler Block - ${h.side}`), side = h.side.toLowerCase();
      return [
        step('idler-insert', 'Heat set insert', [...intro, p], [-120, 30], {
          bench: [h.idler], movers: move(h.idlerInsert, [0, 0, 25]),
          text: [`Install an M3 heat set insert in the top of the ${K} idler block.`], notes
        }),
        step('idler', 'Idler block onto the frame', [p], [-120, 25], {
          movers: move(h.idler, [0, 0, 60]).map(again),
          text: [`Set the ${K} idler block on the top end of the ${side} Z rod, against the front of the Prusa frame.`]
        }),
        step('idler-screw', 'M3x10 SHCS', [p], [-120, 25], {
          movers: auto([h.idlerScrew]),
          text: [`Fasten the ${K} idler block to the frame with one M3x10 SHCS.`]
        }),
        // The stack starts spread out along the screw, as the manual draws it.
        step('idler-bearings', 'F623 bearings and idler block B', [p + 1], [-125, 25], {
          movers: [...h.stack.flatMap((id, n) => move([id], [0, -(16 + 9 * n), 0], 0, 0, 0.12 * n)), ...move([h.idlerB], [0, -140, 0], 1), ...move([h.axle], [0, -15, 0], 1)],
          text: [
            `Put an M3x35 SHCS through the ${K} idler block B.`,
            'On the screw, stack an M3 x 0.5mm shim, an F623 bearing, a shim, a second F623 bearing and a shim. Then stack the same five parts once more.',
            'The flanges of the two bearings of each pair face away from each other.',
            `Push the screw, with the stack, into the hole in the front of the ${K} idler block and tighten it.`
          ]
        })
      ];
    };

    // The manual looks at the bumper and at the anchor from behind, each from the middle of the
    // printer toward the upright it is next to.
    const BUMPER_VIEW = {az: 125, el: 22}, ANCHOR_VIEW = {az: 55, el: 22};

    return [
      ...motorSteps(left, [40, 41], 42, 'teeth', [MOTOR_MOUNTS, MOUNTS_DRAWN]),
      ...motorSteps(right, [47], 48, 'set screws'),
      {
        id: 'xz-rods', section: 'Linear Rods', title: 'Z linear rods', pages: [53],
        view: {az: -75, el: 15},
        movers: move([left.rod, right.rod], [0, 0, 150], 0, 0.3),
        text: ['Insert one Z linear rod into the hole on top of the X motor mount, and one into the hole on top of the Z motor mount.'],
        notes: [
          {kind: 'tip', title: 'Z linear rods', text: 'NOTE: The Prusawire design is designed to accommodate a range of linear rod diameters and lengths that you may already have. 10mm diameter is preferred for stability, but 8mm (MK3 spec) is extremely usable! Currently: 10mm x 320mm, 10mm x 325mm (Prusa MK4 Stock Z Rods), 10mm x 330mm, 10mm x 341mm, 8mm x 320mm (Prusa MK3 Stock Z Rods), 8mm x 325mm, 8mm x 330mm.'},
          {kind: 'tip', title: 'Parts for your rod size', text: 'STLs have been provided for the different rod sizes. Choose the version of the following parts that accommodate your desired Z Linear Rod size: [a]_x_idler_block_{diameter}, [a]_z_idler_block_{diameter}, x_motor_mount_{diameter}_{length}_{gearing}, z_motor_mount_{diameter}_{length}_{gearing}'},
          {kind: 'tip', title: 'Drawn here', text: 'The drawing shows 10mm x 325mm rods, the Prusa MK4 stock Z rods.'}
        ]
      },
      {
        id: 'xz-gantry-on', section: 'X Gantry ON', title: 'X gantry onto the rods', pages: [54],
        view: {az: -75, el: 15},
        movers: move(assemblies.xGantry, [0, 0, 230], 0, 0).map(again),
        text: ['Slide the X gantry onto the two Z linear rods, from the top.']
      },
      ...idlerSteps(left, [55, 56], 57, [LIGHT('Light bar mount'), IDLER_BLOCKS, IDLERS_DRAWN]),
      ...idlerSteps(right, [], 59, [LIGHT('Lighting mount')]),
      {
        id: 'xz-bumper', section: 'Gantry Bumper', title: 'Gantry frame bumper', pages: [61, 62, 63],
        view: BUMPER_VIEW,
        movers: [...move(bumper.nuts, [0, 25, 0], 0, 0.3), ...move(bumper.body, [0, 60, 0], 1)],
        text: ['Place the gantry frame bumper on the back of the 2020 extrusion, over the two M3 roll-in T-nuts near the right XZ block.'],
        notes: [BACK_SLOT]
      },
      {
        id: 'xz-bumper-screws', section: 'Gantry Bumper', title: 'M3x20 SHCS', pages: [63],
        view: BUMPER_VIEW,
        movers: auto(bumperScrews, 0, 0.3),
        text: ['Fasten the gantry frame bumper with two M3x20 SHCS, into the two T-nuts.']
      },
      {
        id: 'xz-anchor', section: 'Door Puller Anchor', title: 'Door puller anchor', pages: [64],
        view: ANCHOR_VIEW,
        movers: [...move(anchor.nuts, [0, 25, 0], 0, 0.3), ...move(anchor.body, [0, 70, 0], 1)],
        text: ['Place the door puller anchor on the back of the 2020 extrusion, over the two M3 roll-in T-nuts near the left XZ block.'],
        notes: [BACK_SLOT]
      },
      {
        id: 'xz-anchor-screws', section: 'Door Puller Anchor', title: 'M3x10 SHCS', pages: [64],
        view: ANCHOR_VIEW,
        movers: auto(anchorScrews, 0, 0.3),
        text: ['Fasten the door puller anchor with two M3x10 SHCS, into the two T-nuts.']
      },
      {
        id: 'xz-anchor-end-screw', section: 'Door Puller Anchor', title: 'M3x16 SHCS', pages: [65],
        view: ANCHOR_VIEW,
        movers: auto([anchorEndScrew]),
        text: ['Screw one M3x16 SHCS into the end of the door puller anchor.']
      }
    ];
  }
};
