# transcript: xz axis (manual pp. 39-65)

source and conventions: see [01-frame.md](01-frame.md).

the chapter puts the XZ axis on the frame: a motor assembly at the bottom of each upright (pp. 40-52), a Z linear rod in each (p.53), the X gantry of chapter 03 on the two rods (p.54), an idler block on top of each rod (pp. 55-60), and a bumper and a door puller anchor on the back of the gantry's extrusion (pp. 61-65). left and right are as seen from the front of the printer: the X parts are on the left, the Z parts on the right.

## p.39: overview

shows: a line drawing of the bare frame from the front, with the parts of the chapter in light blue: an idler block on each top corner, a rod down the outside of each upright, a motor assembly at the foot of each upright.

hardware labels: Idler Block - Left, Idler Block - Right, Z Linear Rod (twice), X Motor, Z Motor.

tips: none.

in the app: no step.

## p.40: x and z motor assemblies

shows: a parts table.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | motor_mounts [see note ahead] | 1 set of 2 parts |
| Printed Part | [a]_motor_mount_b | 1 set of 2 parts |
| Printed Part | pulley_alignment_jig [see note ahead] | 1 |
| Hardware | M3 Heat Set Insert | 2 |
| Hardware | M3x10 SHCS | 6 |
| Hardware | M3x20 SHCS | 6 |
| Hardware | M3x30 SHCS | 4 |
| Hardware | GT2 6mm Pulley (with grub screws) | 2 |
| Hardware | X/Z Linear Rod [see note ahead] | 2 |
| Electronics | X/Z Stepper Motor | 2 |

in the app: no step of its own. the page is cited by `xz-x-mount-insert`.

## p.41: x motor assembly

shows: two colour renderings of the finished X motor assembly. left, from the front: the motor, the two lugs of the motor mount B in the accent colour, and behind them the motor mount with the rod hole in its top. right, from the back: the face of the motor mount that lies against the frame, embossed "X", with two screw heads beside it.

hardware labels: none. tips: none.

in the app: no step of its own. the page is cited by `xz-x-mount-insert`.

## p.42: x motor assembly

shows: two views of the X Motor Mount (grey label) from the front left. its left side is embossed "R1 - STD - 16T" and "10 mm - 325 mm".

1. the mount alone. a heat set insert (light blue) in front of a round hole in the upper right of its front face
2. the mount on the front of the Prusa Frame (grey label), at the foot of the upright. three M3x10 SHCS (light blue) in front of three holes in its front face

hardware labels: Heat Set Insert, M3x10 SHCS (Secure to Frame).

tips:

- MOTOR MOUNTS: "Your X and Z motor mount may have different embossed text depending on which mount you need based on the Z rods you are using and what gearing you selected. Prusa MK3 Rods are 8mm x 320mm and Prusa MK4 Rods are 10mm x 325mm. We support a few other rod length combinations to allow flexibility in sourcing. Jump ahead to the section on Linear Rods for more info. Example: motor_mounts_{rod-diameter}_{rod-length}_{gearing} motor_mounts_10mm_325mm_20T"

in the app: `xz-x-mount-insert` (view 1, with the tip and a second tip that says which variant is drawn), `xz-x-mount` and `xz-x-mount-screws` (view 2).

## p.43: x motor assembly

shows: three views of the X Stepper Motor (grey label) standing on its back, the shaft up.

1. the Align_Tool_XZ_Axis (grey label) standing on the face of the motor beside the shaft, held by one screw (light blue) that goes down through the tool into a screw hole of the motor. the face of the tool reads "X" with an arrow that points at a notch low on the tool
2. the GT2 pulley (light blue) above the shaft: its toothed end down, toward the motor, its hub with the two set screw holes up
3. the pulley on the shaft, its teeth level with the notch. the two set screws (light blue) in the hub

hardware labels: GT2 Pulley.

tips:

- PULLEY ALIGNMENT: "Temporarily use a M3x30 SHCS to secure the XZ Alignment Tool to the Stepper Motor. The notch on the alignment tool matches up with the teeth on the pulley. Note the correct orientation of the pulley!" and "We suggest applying a small drop of blue threadlocker (Loctite 242) to the set screws. Tighten the set screws to secure the pulley. Be sure that one set screw aligns against the flat part of the motor shaft!" the last sentence of each paragraph is bold

in the app: `xz-x-pulley`. the motor is on the bench. the alignment tool comes down the shaft onto the motor's face, its M3x30 SHCS goes in, and the pulley slides onto the shaft. the tool and the screw show in this step only. the two bold sentences and the threadlocker sentence are notes, the rest is the step text. the threadlocker is listed as an item that is not drawn.

## p.44: x motor assembly

shows: two views of the X Stepper Motor (grey label) lying down, its shaft and pulley toward the viewer.

1. the X Motor Mount B (light blue) on the face of the motor, around the pulley: a bar under the pulley and two lugs that stand up beside it
2. two M3x20 SHCS (light blue) in front of two holes on the left of the mount B, one in the left lug and one in the left end of the bar

hardware labels: X Motor Mount B, M3x20 SHCS.

tips: none.

in the app: `xz-x-mount-b` (view 1), `xz-x-mount-b-screws` (view 2).

## p.45: x motor assembly

shows: two views from behind the frame, at its edge.

1. the "X Motor + X Motor Mount B Assembly" (light blue) in the "Prusa Frame + X Motor Mount Assembly" (grey label)
2. two M3x30 SHCS (light blue) in front of two holes in the back of the motor mount, beside the edge of the frame, one above the other

hardware labels: X Motor + X Motor Mount B Assembly, M3x30 SHCS.

tips: none.

in the app: `xz-x-motor` (view 1), `xz-x-motor-screws` (view 2).

## p.46: x motor assembly

shows: the motor on the frame, from the front left. one M3x20 SHCS (light blue) in front of the hole in the top of the right lug of the motor mount B.

hardware labels: M3x20 SHCS.

tips: none.

in the app: `xz-x-top-screw`.

## p.47: z motor assembly

shows: two colour renderings of the finished Z motor assembly, the mirror image of p.41. the back of the motor mount is embossed "Z".

hardware labels: none. tips: none.

in the app: no step of its own. the page is cited by `xz-z-mount-insert`.

## p.48: z motor assembly

shows: two views of the Z Motor Mount (grey label) from the front right, the mirror image of p.42. its right side is embossed "R1 - STD - 16T" and "10 mm - 325 mm".

1. the mount alone. a heat set insert (light blue) in front of a round hole in the upper left of its front face
2. the mount on the front of the Prusa Frame (grey label). three M3x10 SHCS (light blue) in front of three holes in its front face

hardware labels: Heat Set Insert, M3x10 SHCS (Secure to Frame).

tips: none.

in the app: `xz-z-mount-insert`, `xz-z-mount`, `xz-z-mount-screws`.

## p.49: z motor assembly

shows: three views of the Z Stepper Motor (grey label) standing on its back, the shaft up.

1. the Align_Tool_XZ_Axis (grey label) on the face of the motor, held by one screw (light blue). the face of the tool reads "Z" with an arrow that points at a notch halfway up the tool
2. the GT2 pulley (light blue) above the shaft: its hub with the two set screw holes down, toward the motor, its toothed end up
3. the pulley on the shaft, its teeth level with the notch. the two set screws (light blue) in the hub, next to the motor

hardware labels: GT2 Pulley.

tips: PULLEY ALIGNMENT, word for word as on p.43.

in the app: `xz-z-pulley`.

## p.50: z motor assembly

shows: two views of the Z Stepper Motor (grey label), the mirror image of p.44: the Z Motor Mount B (light blue) on the face of the motor, then two M3x20 SHCS (light blue) in front of two holes on the right of the mount B.

hardware labels: Z Motor Mount B, M3x20 SHCS.

tips: none.

in the app: `xz-z-mount-b`, `xz-z-mount-b-screws`.

## p.51: z motor assembly

shows: two views from behind the frame, the mirror image of p.45: the "Z Motor + Z Motor Mount B Assembly" (light blue) in the "Prusa Frame + Z Motor Mount A Assembly" (grey label), then two M3x30 SHCS (light blue) in front of two holes in the back of the motor mount.

hardware labels: Z Motor + Z Motor Mount B Assembly, M3x30 SHCS.

tips: none.

in the app: `xz-z-motor`, `xz-z-motor-screws`.

## p.52: z motor assembly

shows: the motor on the frame, from the front right, the mirror image of p.46. one M3x20 SHCS (light blue) in front of the hole in the top of the left lug of the motor mount B.

hardware labels: M3x20 SHCS.

tips: none.

in the app: `xz-z-top-screw`.

## p.53: linear rods

shows: two views of the foot of the frame from the front. in each, a rod (light blue) stands in the hole in the top of the motor assembly: on the left the X Motor Assembly (grey label), on the right the Z Motor Assembly (grey label).

hardware labels: none.

tips:

- Z LINEAR RODS: "NOTE: The Prusawire design is designed to accommodate a range of linear rod diameters and lengths that you may already have. 10mm diameter is preferred for stability, but 8mm (MK3 spec) is extremely usable!"
- "Currently: 10mm x 320mm / 10mm x 325mm (Prusa MK4 Stock Z Rods) / 10mm x 330mm / 10mm x 341mm / 8mm x 320mm (Prusa MK3 Stock Z Rods) / 8mm x 325mm / 8mm x 330mm" (one size per line, in bold)
- "STLs have been provided for the different rod sizes. Choose the version of the follow parts that accommodate your desired Z Linear Rod size: [a]_x_idler_block_{diameter} [a]_z_idler_block_{diameter} x_motor_mount_{diameter}_{length}_{gearing} z_motor_mount_{diameter}_{length}_{gearing}"

in the app: `xz-rods`. the text of the page is two notes. the second reads "the following parts" where the page has "the follow parts". a third note says which rods are drawn.

## p.54: x gantry on

shows: the frame from the front with the two motor assemblies and the two rods. the X gantry of chapter 03 (light blue) sits on the rods at about half height, a rod through each XZ block.

hardware labels: none. tips: none.

in the app: `xz-gantry-on`. the gantry comes down over the top ends of the rods.

## p.55: idler blocks

shows: two colour renderings of the finished idler blocks, left and right: the idler block in the accent colour with a brass insert in its top, and in front of it the idler block B with the bearings behind it.

hardware labels: none.

tips:

- Idler Blocks: "Four variants of the idler blocks are provided depending on which combination of Prusa Frame and Linear Rod diameter are used. Prusa MK3 Frame: MK3 // Prusa MK4 Frame: MK4 8mm Linear Rods: 8mm // 10mm Linear Rods: 10mm Example: [a]_idler_block_{rod_diameter}_diameter__{frame-type}_frame [a]_idler_block_10mm_diameter_MK4_frame"

in the app: no step of its own. the tip is on `xz-x-idler-insert`, with a second tip that says which variant is drawn.

## p.56: idler blocks

shows: a parts table.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame with XZ Motor Assemblies and X Gantry | 1 |
| Printed Part | [a]_idler_block [see preceding note] | 1 set of 2 parts |
| Printed Part | idler_blocks_b | 1 set of 2 parts |
| Hardware | M3 Heat Set Insert [optional; only used for light bar mounting] | 2 |
| Hardware | M3x10 SHCS | 2 |
| Hardware | M3x35 SHCS | 2 |
| Hardware | F623 Bearing | 8 |
| Hardware | M3 x 0.5mm Shim | 12 |

in the app: no step of its own. the page is cited by `xz-x-idler-insert`.

## p.57: idler block - left

shows: two views of the X Idler Block (grey label) from the front left and above.

1. the block alone. an M3 heat set insert (light blue) above a round hole in its top, beside a hexagonal hole
2. the block on the top end of the Left Z Rod (grey label), against the front of the Prusa Frame (grey label). one M3x10 SHCS (light blue) in front of a notch at the lower right of its front face

hardware labels: M3 Heat Set Insert, M3x10 SHCS.

tips:

- LIGHT BAR MOUNT: "The Heat Set Insert at the top is optional and exists for lighting mods / light bars." ("optional" is bold)

in the app: `xz-x-idler-insert` (view 1), `xz-x-idler` and `xz-x-idler-screw` (view 2).

## p.58: idler block - left

shows: the X idler block on the frame, from the front left.

- left: a row of parts (light blue) on one axis, in front of a hole in the front face of the idler block. the M3x35 SHCS sits in the X Idler Block B (grey label). from the screw's head toward the idler block: an M3 x 0.5mm shim, an F623 bearing with its flange toward the head, a shim, an F623 bearing with its flange away from the head, a shim, then the same five parts again
- right, framed: the result. the idler block B against the idler block, and between them the two pairs of bearings, each pair a spool with a flange at each end

hardware labels: M3 x 0.5mm Shim, M3x35 SHCS, F623 Bearings.

tips: none.

in the app: `xz-x-idler-bearings`.

## p.59: idler block - right

shows: two views of the Z Idler Block (grey label), the mirror image of p.57: the M3 heat set insert (light blue) above the hole in its top, then the block on the top end of the Right Z Rod (grey label) against the Prusa Frame (grey label), with one M3x10 SHCS (light blue) in front of the notch at the lower left of its front face.

hardware labels: M3 Heat Set Insert, M3x10 SHCS.

tips:

- LIGHTING MOUNT: "The Heat Set Insert at the top is optional and exists for lighting mods / light bars." the same words as on p.57 under another title

in the app: `xz-z-idler-insert`, `xz-z-idler`, `xz-z-idler-screw`.

## p.60: idler block - right

shows: the mirror image of p.58: the row of shims and bearings (light blue) on the M3x35 SHCS in the Z Idler Block B (grey label), in front of the hole in the Z idler block, and framed, the result.

hardware labels: M3 x 0.5mm Shim, M3x35 SHCS, F623 Bearing.

tips: none.

in the app: `xz-z-idler-bearings`.

## p.61: gantry bumper & door puller anchor

shows: two colour renderings from behind the frame. left: the bumper, a block with two screws, on the back of the 2020 extrusion beside an upright of the frame. right: the anchor on the back of the extrusion beside the other upright: a plate with two screws and an arm that reaches back past the upright, with a screw head in its round end.

hardware labels: none. tips: none.

in the app: no step of its own. the page is cited by `xz-bumper`.

## p.62: gantry bumper & door puller anchor

shows: a parts table.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame as installed so far | 1 |
| Printed Part | gantry_frame_bumper | 1 |
| Printed Part | door_puller_anchor | 1 |
| Hardware | M3x10 SHCS | 2 |
| Hardware | M3x20 SHCS | 2 |
| Hardware | M3x16 SHCS | 1 |

in the app: no step of its own. the page is cited by `xz-bumper`.

## p.63: gantry bumper

shows: two views from behind the frame.

1. the gantry_frame_bumper (light blue) behind the 2020 extrusion, next to an upright of the frame. two T-nuts (darker blue) in the back slot of the extrusion
2. the bumper on the extrusion. two M3x20 SHCS (light blue) in front of its two holes

hardware labels: gantry_frame_bumper, M3x20 SHCS.

tips: none.

in the app: `xz-bumper` (view 1), `xz-bumper-screws` (view 2).

## p.64: door puller anchor

shows: two views from behind the frame, at the other upright.

1. the door_puller_anchor (light blue) behind the 2020 extrusion. two T-nuts (darker blue) in the back slot of the extrusion
2. the anchor on the extrusion. two M3x10 SHCS (light blue) in front of the two holes in its plate

hardware labels: door_puller_anchor, M3x10 SHCS.

tips: none.

in the app: `xz-anchor` (view 1), `xz-anchor-screws` (view 2).

## p.65: door puller anchor

shows: two views of the anchor from behind.

1. one M3x16 SHCS (light blue) behind the round opening in the end of the anchor's arm
2. the result: the head of the screw inside the opening

hardware labels: M3x16 SHCS.

tips: none.

in the app: `xz-anchor-end-screw`.

## CAD vs manual

the lines of the parts tables (pp. 40, 56 and 62) that the CAD does not match. every other line has the same count in the CAD and in the app:

| item | manual | CAD | in the app |
|---|---|---|---|
| pulley_alignment_jig | 1 (p.40) | one `BA_Pulley_Align_Tool_XZ_Axis`, lying on the bed (`Bed Assembly (1):1`), outside this chapter's subtrees | drawn on the motor in `xz-x-pulley` and in `xz-z-pulley`, as two temporary parts named "XZ alignment tool". the parts list counts one |
| M3 Roll-in T-Nut for 2020 Extrusion | none on p.62. they are four of the ten of p.32 | two in `Gantry Frame Bumper:1`, two in `Door Puller Anchor:1` | four, in `xz-bumper` and `xz-anchor` |

- **four M3 T-nuts of the back slot:** the manual inserts them on p.34, when the extrusion is prepared (chapter 03). the CAD files them with the bumper (x = 277 and 293) and the anchor (x = 93 and 113), and pp. 63-64 draw them in a darker blue. the app draws them in `xz-bumper` and `xz-anchor`, as children of the 2020 extrusion, with a tip that says where the manual inserts them. the CAD has no M3x8 SHCS with these T-nuts: the screws into them are the M3x20 SHCS of the bumper and the M3x10 SHCS of the anchor.
- **variant:** the CAD's motor subtrees are `X Motor - 16T` and `Z Motor - 16T`, and its rods are `Linear Rod - 10x325mm`. this matches the mounts on pp. 42 and 48, which are embossed "R1 - STD - 16T" and "10 mm - 325 mm". the app draws them and says so in a tip. the example file name in the tip of p.42 is a 20T mount.
- **names:** the CAD and the manual name the printed parts differently.

  | CAD | manual label | parts table | in the app |
  |---|---|---|---|
  | `X Mount`, `Z Mount` | X Motor Mount, Z Motor Mount ("Z Motor Mount A" on p.51) | motor_mounts | X motor mount, Z motor mount |
  | `[a]_motor_mounts_X`, `[a]_motor_mounts_Z` | X Motor Mount B, Z Motor Mount B | [a]_motor_mount_b | X motor mount B, Z motor mount B |
  | `X_Upper_Idlers`, `Z_Upper_Idlers` | X Idler Block, Z Idler Block | [a]_idler_block | X idler block, Z idler block |
  | `x_idler_block_b`, `z_idler_block_b` | X Idler Block B, Z Idler Block B | idler_blocks_b | X idler block B, Z idler block B |
  | `LDO-42STH40-1684AC` | X Stepper Motor, Z Stepper Motor | X/Z Stepper Motor | X stepper motor, Z stepper motor |
  | `Linear Rod - 10x325mm` | Z Linear Rod, Left Z Rod, Right Z Rod | X/Z Linear Rod | 10mm x 325mm linear rod |

- **file name patterns:** the manual gives two patterns for the motor mounts, `motor_mounts_{rod-diameter}_{rod-length}_{gearing}` (p.42) and `x_motor_mount_{diameter}_{length}_{gearing}` (p.53), and two for the idler blocks, `[a]_x_idler_block_{diameter}` (p.53) and `[a]_idler_block_{rod_diameter}_diameter__{frame-type}_frame` (p.55). the notes quote each as its page has it.
- **the Z idler block is in the CAD four times:** `Idler Block - Right:1/Z_Upper_Idlers:1` holds four solids in the same place, the four variants of p.55. the lettering on their back faces, read from the meshes, is "R1 D8mm MK4", "R1 D8mm MK3", "R1 D10mm MK4" and "R1 D10mm MK3", in CAD order. `X_Upper_Idlers:1` holds one solid, lettered "R1 D10mm MK4". the app draws the pair of the X block, the "R1 D10mm MK4" Z solid, and leaves the other three out. it finds the pair by geometry, not by its place in the list: the pair is the mirror image of the X block, and the two meshes enclose the same volume (16,730.2 and 16,730.5 mm³). the other three enclose 16,894.9, 17,128.1 and 16,963.4 mm³.
- **idler block and frame height:** the idler blocks have a lip that reaches over the top edge of the frame. on the two MK4 variants its underside is at z = 373.9, on the two MK3 variants at z = 373.0. the top edge of the CAD's frame (`Prusa MK4 Frame v6`) is at z = 373.0, so the MK4 blocks the CAD uses stand 0.9 mm clear of it.
- **pulley orientation:** in the CAD the X pulley has its teeth toward the motor and its set screws at the end of the shaft, and the Z pulley has its set screws toward the motor and its teeth at the end of the shaft. pp. 43 and 49 draw the same. the step text says which end goes on first.
- **alignment tool:** on p.43 the tool shows the letter X and an arrow that points at a notch low on the tool. on p.49 it shows the letter Z and an arrow that points at a notch halfway up. each pulley step says in a tip that the arrow beside the letter points at the notch. the table calls the tool pulley_alignment_jig, the label Align_Tool_XZ_Axis, the text "XZ Alignment Tool".
- **the alignment tool, measured:** the CAD has no tool on a motor, only the one lying on the bed. `tools/pulley-alignment.cjs` holds these measurements of the solid, in its own coordinates (mm), and stops the build when the solid's box differs. the Y tool (chapter 06) has the same outline.

  | feature | where |
  |---|---|
  | box | x 91.44 to 109.43, y 59.42 to 90.09, z -28.31 to 2.69: 18 x 30.7 x 31 mm |
  | foot | the plane z = -28.31. around each place for the shaft a recess 2.1 mm high and 11.19 mm in radius clears the motor's boss (11.0 mm, 2 mm high) |
  | screw hole | through, along z, 1.75 mm in radius, at (103.93, 83.58). a counterbore 3.0 mm in radius from the top down to z = -1.31 takes the screw's head |
  | two places for the shaft | (108.15, 62.07), beside the face marked X, and (88.43, 68.08), beside the face marked Z. each is 21.92 mm from the screw hole, as a NEMA 17 screw hole is from its shaft (15.5 mm x √2). the wall around each is 8.61 mm from it |
  | the notch | a lip that reaches to 6.31 mm from the shaft, 6 mm high: 4.65 to 10.65 mm above the foot at the X place, 14.15 to 20.15 mm at the Z place |

- **where the tool stands:** on the motor's face (y = -36), its hole over a screw hole of the motor, the shaft at the place marked X on the X motor and Z on the Z motor. an M3x30 SHCS through the tool (27 mm from the foot to the head's seat) reaches 3 mm into the motor's 4.5 mm deep hole. the check is the pulley, which the CAD has on the shaft: its teeth lie between its flanges 4.1 to 11.1 mm above the face on the X motor and 13.6 to 20.7 mm on the Z motor, so the lip sits in the middle of the teeth, 0.55 and 0.45 mm from the flanges on X and 0.55 mm from both on Z. `tests/model.test.cjs` measures this on the built model, and that the tool touches the face and the screw points down a hole.
- **which screw hole:** all four fit. seen from the end of the shaft with the connector down, p.49 draws the tool on the upper left hole of the Z motor, with the motor standing on its back. p.43 hides the X motor's connector, so two holes fit it: the upper left and the lower left. in the app the motors lie as in the CAD, connector down. the X motor's tool is on the upper left hole (x = 24.6, z = 43.75), which fits p.43 and turns the X mark up. on the Z motor the upper left hole (x = 376.4) would turn the Z mark toward the floor, so the app uses the upper right one (x = 345.4, z = 43.75), which turns it up. on both motors that is the hole above the shaft on the side of the printer's middle.
- **the M3x30 SHCS that holds the alignment tool:** the tip says to use one temporarily. the p.40 table lists four M3x30 SHCS, and the four are the motor screws of pp. 45 and 51. the app draws one of the motor's own two in the tool for the pulley step, as a temporary part, and does not count it as a further screw.
- **the pulley's way past the tool:** the pages put the tool on first and then the pulley (views 1 to 3), and the app follows them. in the CAD the pulley's flanges are 13.9 mm wide and the tool's lip leaves 12.6 mm, so the pulley on its way down the shaft passes 0.64 mm through the lip. in place the two do not touch.
- **one manual item, several CAD solids:** the GT2 pulley is five solids (body, two flanges, two grub screws) and one part.
- **what the screws of a motor assembly hold** (the manual shows where they enter):
  - three M3x10 SHCS enter the front face of the motor mount and end in the frame (pp. 42, 48: "Secure to Frame")
  - two M3x20 SHCS enter the motor mount B from the side of the pulley and end in the face of the motor (pp. 44, 50)
  - two M3x30 SHCS enter the back of the motor mount, outside the edge of the frame (x = -6 on the left, x = 376 on the right), pass through the motor mount and the motor mount B, and end in the face of the motor (pp. 45, 51)
  - one M3x20 SHCS enters the top of the motor mount B from the front and ends in the heat set insert of the motor mount (pp. 46, 52). the step text says where it enters
- **what the screws of an idler block hold:** the M3x10 SHCS ends in the frame. the M3x35 SHCS passes through the idler block B, the ten parts of the stack and the idler block, and its tip reaches 5 mm into a hole of the frame (x = 10 on the left, x = 360 on the right, z = 363). the step text follows the page: the screw goes into the hole in the front of the idler block.
- **F623 flanges:** in the CAD the flanges of each pair of bearings face away from each other, as pp. 58 and 60 draw them. the step text says so.
- **rods:** in the CAD each rod (z = 48 to 373) reaches 15 mm down into its motor mount, and its top end is inside the idler block. the rods are children of the motor mounts.
- **X gantry ON:** p.54 shows the gantry in place and no direction. in the app the gantry comes down over the top ends of the rods: the lower ends are in the motor mounts and the idler blocks are not on yet. the step moves the roots that chapter 03 publishes as `assemblies.xGantry`.
- **bench:** in the CAD every part sits in its place on the printer. the app shows three kinds of step off the printer, with the parts where the CAD has them: the heat set insert of each motor mount (pp. 42, 48), the pulley and the motor mount B on each motor (pp. 43-44, 49-50), and the heat set insert of each idler block (pp. 57, 59). on pp. 43 and 49 the motor stands with its shaft up. in the app the shaft is level and points to the back, as on the printer.
- **one view, two steps:** view 2 of pp. 42 and 48 (the mount on the frame and its three screws) and view 2 of pp. 57 and 59 (the idler block on the frame and its screw) are two steps each: the part comes onto the frame, then its screws go in.
- **bumper and anchor:** the opening of the CAD's frame is x = 50 to 320. the bumper is at x = 265 to 305, 15 mm from the right upright, and the anchor at x = 65 to 125, 15 mm from the left upright. the arm of the anchor reaches back through the opening to y = 36. the bumper and the anchor are children of the 2020 extrusion.
- **views:** the app looks at each part from the side the manual does. pp. 45 and 51 show the motor assembly from behind the frame. `xz-x-motor` and `xz-z-motor` look from the front, where the motor comes from, and the steps for the M3x30 SHCS look from behind. the right side's steps mirror the left side's.

## not drawn

- three of the four `Z_Upper_Idlers` solids (CAD instances 250, 251 and 253): the D8mm MK4, D8mm MK3 and D10mm MK3 variants of the Z idler block. they share the place of the D10mm MK4 variant
- the other variants the manual names: 8 mm rods, the other rod lengths, 20T pulleys, and the motor mounts and X idler blocks for them. the CAD does not hold them
- the threadlocker of pp. 43 and 49. `xz-x-pulley` and `xz-z-pulley` list it
- the light bar that the heat set insert of an idler block is for (pp. 57, 59)
