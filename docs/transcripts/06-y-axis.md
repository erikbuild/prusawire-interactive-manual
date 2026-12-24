# transcript: y axis (manual pp. 67-100)

source and conventions: see [01-frame.md](01-frame.md).

every page of this chapter carries the orange heading "Y AXIS". the italic sub-heading under it names the section, and is the `section` of the steps.

pages without a step of their own: the overview (p.67), the section title renders (pp. 68, 73, 78, 85, 92) and the parts tables (pp. 69, 74, 79, 84, 86, 90, 93). they are described below, and the tables are cross-checked at the end.

## p.67: overview

shows: the lower part of the frame seen from the front left and above, with the whole Y axis in light blue: the four rod holders, the two rods, the Y-carriage with its bearing clips and nuts, the idler bracket on the front plate, the motor mount on the rear plate, and the belt and the tensioner seen through the openings of the carriage. the carriage is the MK3 one, with a round spacer standing on its middle.

hardware labels: none. tips: none.

in the app: no step.

## p.68: motor mount

shows: a render of the finished motor mount on the rear frame plate, seen from behind and above. the top plate of the bracket lies over the top edge of the rear plate, the pulley stands in its round opening, and two screw heads sit in the rear plate below it.

in the app: no step.

## p.69: motor mount

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | pulley_alignment_jig [see note ahead] | 1 |
| Printed Part | y_motor_bracket [see note ahead] | 1 |
| Printed Part | pulley_alignment_jig [see note ahead] | 1 |
| Hardware | M3 Heat Set Insert | 2 |
| Hardware | M3x10 SHCS | 6 |
| Hardware | GT2 6mm Pulley (with grub screws) | 1 |
| Electronics | Y Stepper Motor | 1 |

in the app: no step.

## p.70: motor mount

shows: three drawings of the Y stepper motor standing on its back, shaft up.

1. the alignment tool standing on the top face of the motor beside the shaft, held by one screw (light blue) that goes down through the tool into a screw hole of the motor. the face of the tool reads "Bearing Clips" with an arrow, its top reads "Y"
2. the GT2 pulley (light blue) above the shaft, its hub with the set screws toward the motor
3. the pulley on the shaft, its teeth in the notch of the tool, the two set screws light blue

hardware labels: GT2 Pulley. grey labels: Align_Tool_Y_Axis, Y Stepper Motor.

tips:

- PULLEY ALIGNMENT: "Use the side of the tool that matches the clips you are using: MK4-style Bearing Clips or MK3-style U-Bolts. Temporarily use a M3x30 SHCS to secure the Y Alignment Tool to the Stepper Motor. The notch on the alignment tool matches up with the teeth on the pulley. Note the correct orientation of the pulley!"
- same block, second paragraph: "We suggest applying a small drop of blue threadlocker (Loctite 242) to the set screws. Tighten the set screws to secure the pulley. Be sure that one set screw aligns against the flat part of the motor shaft!"

in the app: `y-motor-pulley`, seen as the page sees it. the motor is on the bench. the alignment tool comes down the shaft onto the motor's face, its M3x30 SHCS goes in, and the pulley slides onto the shaft. the tool and the screw show in this step only. a tip says that the drawing shows the side marked Bearing Clips. the threadlocker is listed as an item that is not drawn. the first sentence of the block and the three bold sentences are the step's notes, the rest is its text.

## p.71: motor mount

shows:

- left: the motor with its pulley (light blue) inside the y_motor_bracket, seen from above. the top plate of the bracket has a round opening for the pulley and four counterbored holes, and one face reads "16T Pulley R1"
- right: four M3x10 SHCS (light blue) above the four holes of the top plate

hardware labels: M3x10 SHCS. grey label: y_motor_bracket.

tips:

- MOTOR MOUNT: "Your X and Z motor mount may have different embossed text depending on which mount you need based on what gearing you selected. Example: y_motor_bracket_16T_pulley y_motor_bracket_20T_pulley"

in the app: `y-motor-bracket`. the bracket is on the bench, the motor comes in from below and the four screws from above.

## p.72: motor mount

shows:

- left: two M3 heat set inserts (light blue) at the two holes in the face of the bracket that reads "16T Pulley R1". the motor is already in the bracket
- top right: two M3x10 SHCS (light blue) that go through two holes of the rear frame plate toward the bracket behind it
- bottom right, framed: the finished mount, with the two screw heads in the rear plate

hardware labels: M3 Heat Set Inserts, M3x10 SHCS. grey label: Prusa Rear Frame.

tips: none.

in the app: `y-motor-inserts` (left), `y-motor-mount` (right).

## p.73: idler bracket

shows: a render of the finished idler bracket on the front frame plate, seen from the front and above. the bracket hangs over the top edge of the plate and the two bearings stand on top of it.

in the app: no step.

## p.74: idler bracket

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | y_idler_bracket | 1 |
| Hardware | M3 Heat Set Insert | 2 |
| Hardware | M3 Hex Nut | 1 |
| Hardware | M3 Nylon Lock Nut | 1 |
| Hardware | M3 x 0.5mm Shim | 3 |
| Hardware | F623 Bearing | 2 |
| Hardware | M3x30 BHCS | 1 |
| Hardware | M3x10 SHCS | 2 |

in the app: no step.

## p.75: idler bracket

shows: three views of the y_idler_bracket.

1. left: two M3 heat set inserts (light blue) at the two holes in the back face, the face that reads "R1"
2. top right: an M3 hex nut (light blue) above the hexagonal recess in the top face
3. bottom right: the bracket upside down, with an M3 nylon lock nut (light blue) above the hexagonal recess in its underside

hardware labels: M3 Heat Set Insert, M3 Hex Nut, M3 Nylon Lock Nut. grey label: y_idler_bracket.

tips: none.

in the app: `y-idler-inserts` (view 1), `y-idler-hex-nut` (view 2), `y-idler-lock-nut` (view 3, seen from below).

## p.76: idler bracket

shows:

- left: a column of parts (light blue) above the hole with the hex nut. from the top: M3x30 BHCS, shim, F623 bearing with its flange up, shim, F623 bearing with its flange down, shim
- right, framed: the finished stack on the bracket

hardware labels: M3x30 BHCS, F623 Bearing, M3 x 0.5mm Shim.

tips: none.

in the app: `y-idler-bearings`.

## p.77: idler bracket

shows:

- left: the bracket with its bearings (light blue) hooked over the top edge of the front frame plate, seen from inside the frame
- right: two M3x10 SHCS (light blue) that go through the front plate from the inside

hardware labels: M3x10 SHCS (Secure to frame). grey label: Prusa Front Frame.

tips: none.

in the app: `y-idler-mount`.

## p.78: y rod holder - front left

shows: a render of the finished front left rod holder on the front frame plate, seen from the front right. the rod ends flush with the front of the holder, the clamp screw stands beside it, and two brass inserts sit in the front face.

in the app: no step.

## p.79: y rod holder - front left

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | y_rod_holder_front [see note ahead] | 1 set of 2 parts |
| Hardware | M3 Heat Set Insert | 6 |
| Hardware | M3 Square Nut | 1 |
| Hardware | M3x10 SHCS | 5 |

in the app: no step.

## p.80: y rod holder - front left

shows:

- left: the y_rod_holder_front_left seen from the front, with two M3 heat set inserts (light blue) at the two holes in its front face
- right: the holder seen from the back, with four M3 heat set inserts (light blue) at four holes in its back face. the face reads "M3S R1"

hardware labels: M3 Heat Set Insert (twice). grey label: y_rod_holder_front_left.

tips:

- Y Rod Holders: "Two variants of the front and rear Y Rod Holders are provided depending on which type of M3 Square Nut you are using. Prusa (slim)-style M3 Square Nuts: M3S // Voron V0-style square nuts: V0S Example: y_rod_holder_front_M3S.stl y_rod_holder_rear_V0S.stl"

in the app: `y-rod-fl-front-inserts` (left), `y-rod-fl-back-inserts` (right).

## p.81: y rod holder - front left

shows:

- left: an M3 square nut (light blue) at the slot in the side of the rod clamp, under the screw hole
- right: an M3x10 SHCS (light blue) above the screw hole of the clamp

hardware labels: M3 Square Nut, M3x10 SHCS (Loosely installed).

tips: none.

in the app: `y-rod-fl-clamp`.

## p.82: y rod holder - front left

shows:

- left: the holder assembly (light blue) on the front of the front frame plate
- middle: four M3x10 SHCS (light blue) that go through the front plate from the inside, two above the extrusion and two beside it
- top right, framed: the four screw heads in the plate

hardware labels: Y_rod_holder_front Assembly, M3x10 SHCS. grey label: Prusa Front Frame.

tips: none.

in the app: `y-rod-fl-mount`.

## p.83: y rod holder - front right

shows: a render of the finished front right rod holder, the mirror image of p.78.

text:

- Y ROD HOLDER - FRONT RIGHT: "Repeat the steps just shown for Y Rod Holder - Front Right. The parts are mirrored, but otherwise identical."

in the app: `y-rod-fr-build` (all inserts, the square nut and the clamp screw in one step) and `y-rod-fr-mount`.

## p.84: y rod holder - front right

parts table: the same as p.79.

in the app: no step.

## p.85: y rod holder - back left

shows: a render of the finished back left rod holder on the rear frame plate, seen from inside the frame. the holder hangs on the plate beside the extrusion.

in the app: no step.

## p.86: y rod holder - back left

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | y_rod_holder_rear [see note ahead] | 1 set of 2 parts |
| Hardware | M3 Square Nut | 3 |
| Hardware | M3x10 SHCS | 3 |

in the app: no step.

## p.87: y rod holder - back left

shows:

- left: the y_rod_holder_rear_left seen from behind and below, with three M3 square nuts (light blue): one at the slot under the rod clamp, two below two slots in the underside, behind the two screw holes of the back face. the back face reads "M3S R1" and "L"
- right: the holder seen from above, with an M3x10 SHCS (light blue) above the screw hole of the clamp

hardware labels: M3 Square Nuts, M3x10 SHCS (Loosely installed). grey label: y_rod_holder_rear_left.

tips:

- TIP: "The two square nuts inserted through the bottom of the y_rod_holder_rear may be prone to falling out depending on part tolerances. A small piece of tape can be used to temporarily retain them until the next step!"

in the app: `y-rod-bl-nuts` (left, seen from below), `y-rod-bl-clamp` (right). the tape is listed as an optional item that is not drawn.

## p.88: y rod holder - back left

shows: the holder (light blue) on the front of the rear frame plate, seen from behind, and two M3x10 SHCS (light blue) that go through the plate from behind.

hardware labels: y_rod_holder_back_left, M3x10 SHCS. grey label: Prusa Rear Frame.

tips: none.

in the app: `y-rod-bl-mount`.

## p.89: y rod holder - back right

shows: a render of the finished back right rod holder, the mirror image of p.85.

text:

- Y ROD HOLDER - BACK RIGHT: "Repeat the steps just shown for Y Rod Holder - Back Right. The parts are mirrored, but otherwise identical."

in the app: `y-rod-br-build` (the three square nuts and the clamp screw in one step) and `y-rod-br-mount`.

## p.90: y rod holder - back right

parts table: the same as p.86.

in the app: no step.

## p.91: y-carriage

shows: text only, with a QR code beside each of the two links.

text:

- Y CARRIAGE ASSEMBLY: "You likely already have an assembled Prusa MK3 or MK4 Y-Carriage."
- "The Prusawire Team recommends upgrading to the newer bearing clips (introduced with the MK3S+/MK4-style) in lieu of the original MK3 U-Bolts. Both are supported, however."
- "However, for reference, you can refer to either of the Prusa heatbed assembly instructions for further guidance:"
- "Prusa MK3 Y-Carriage Assembly (with U-Bolts): https://help.prusa3d.com/guide/2-y-axis-assembly_25488#26528 Reference Chapter 2, Steps 24 through 27."
- "Prusa MK3S+/MK4 Y-Carriage Assembly (with Bearing Clips): https://help.prusa3d.com/guide/7-y-carriage-heatbed-assembly_707785#718723 Reference Chapter 7, Steps 12 through 11."

in the app: one step, `y-carriage-assembled`. the carriage with its bearings and clips lies on the bench, seen from below, and the two links are tips.

## p.92: y tensioner

shows: a render of the Y-carriage upside down, the three bearings in their clips on top and the finished tensioner in the middle. two orange parts show in the end of the tensioner. the carriage has wide pointed arms: the MK4 one.

in the app: no step.

## p.93: y tensioner

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | y_belt_tensioner [see note ahead] | 1 set of 2 parts |
| Hardware | M3 Square Nut | 1 |
| Hardware | M3x16 BHCS | 1 |
| Hardware | M3x20 SHCS | 1 |
| Hardware | M3x10 BHCS | 1 |
| Hardware | M3 x 0.5mm Shim | 1 |

in the app: no step.

## p.94: y tensioner

shows:

- left: the y_belt_tensioner_front, its carriage side up, with an M3 square nut (light blue) above a slot in that side
- right: the Y-carriage upside down, bearings on top, with the tensioner front (light blue) in its middle. the carriage is the MK4 one, and expansion joints hang from the ends of its arms

hardware labels: M3 Square Nut. grey labels: y_belt_tensioner_front, Y-Carriage with Bearings.

tips:

- Y BELT TENSIONER: "Multiple variants of the y_belt_tensioner are provided depending on which type of M3 Square Nut, Bearing Clip, and Motor Pulley you are using. MK4-style Bearing Clips: Bearing_Clips // MK3-style U-Bolts: U_Bolts Prusa (slim)-style M3 Square Nuts: M3S // Voron V0-style square nuts: V0S Prusa-spec 16T Gears: 16T // Switchwire-spec 20T Gears: 20T Example: y_belt_tensioner_Bearing_Clips_M3S_16T.stl"

in the app: `y-tensioner-nut` (left), `y-tensioner-front` (right, with p.95).

## p.95: y tensioner

shows:

- left: an M3x16 BHCS (light blue) above the hole of the tensioner front, which sits on the upside-down carriage
- right: the y_belt_tensioner_rear (light blue) on the carriage, around the tensioner front

hardware labels: M3x16 BHCS, y_belt_tensioner_rear.

tips: none.

in the app: `y-tensioner-front` (left), `y-tensioner-rear` (right).

## p.96: y tensioner

shows:

- left: an M3x20 SHCS (light blue) that goes into the end of the tensioner rear, along the carriage
- right, framed: the two halves seen straight on, apart from each other, with the screw (light blue) through the rear half and the square nut of the front half

hardware labels: M3x20 SHCS (Install Loosely).

tips:

- TIP: "Make sure not to fully tighten the M3x20 SHCS and keep the two tensioner halves spread apart. This is how you tension the Y-Axis Belt later!"

in the app: `y-tensioner-screw`. the two halves are shown alone, without the carriage, like the framed drawing.

## p.97: y tensioner

shows:

- left: an M3x10 BHCS and an M3 x 0.5mm shim (light blue) above the slot of the tensioner rear
- right, framed: a section through the slot, with the screw (light blue) through the tensioner into the carriage

hardware labels: M3x10 BHCS, M3 x 0.5mm Shim.

tips: none.

in the app: `y-tensioner-slot-screw`.

## p.98: y linear rods

shows: the Y-carriage upside down with the two rods (light blue) through its bearings: one rod through two bearings, the other through one.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Y-Carriage | 1 |
| Hardware | 8mm x 370mm Linear Rod | 2 |

hardware labels: 8mm x 370mm Linear Rod.

tips:

- TIP: "Make sure the linear rods are clean and debris free before carefully inserting into the bearings."

in the app: `y-rods`.

## p.99: y-carriage and rod assembly

shows: the frame seen from the front and above, with the carriage and its two rods (light blue) in the four rod holders.

hardware labels: none.

tips:

- TIP: "Make sure the M3x10 SHCS for each of the four rod holders is loose before inserting."
- same block: "Insert the rods into the rear holders first."
- "Slide the rod and y-carriage assembly toward the back until you are able to insert the front of the rods into the front holders."
- "Slide the rods forward until flush with the front of the front rod holders."
- "Tighten the M3x10 SHCS until snug."

in the app: `y-carriage-mount`. the first sentence is the step's tip, the four that follow are its text.

## p.100: y-belt

shows: text only, with a QR code under the link.

text:

- Y-BELT INSTALLATION AND TENSIONING: "The Y-Belt must be installed and tensioned properly to ensure smooth and accurate motion."
- "Extra belt length has been specified in the BOM; it is expected to have some leftover belt afterwards."
- "DO NOT cut your belt until you certain you have done it correctly. It is okay to leave a little extra length hanging out of the tensioner until final assembly and validation."
- "The complete procedure can be found on the Prusawire Documentation Site: https://prusawire.positron3d.com/hardware/y-belt.html"

in the app: one step, `y-belt`. the belt and the two belt clips of the tensioner move in. routing and tensioning stay text and the link.

## parts tables against the app

| section | table | app | difference |
|---|---|---|---|
| Motor Mount (p.69) | pulley_alignment_jig 1, listed twice | one "Y alignment tool", drawn on the motor in `y-motor-pulley` as a temporary part | the table lists the jig twice. p.70 calls it Align_Tool_Y_Axis and "Y Alignment Tool" |
| Motor Mount (p.69) | y_motor_bracket 1, M3 Heat Set Insert 2, M3x10 SHCS 6, GT2 6mm Pulley 1, Y Stepper Motor 1 | the same | none. the M3x30 SHCS of p.70 is used temporarily and is not in the table. the app draws one for the step and the parts list counts it once |
| Idler Bracket (p.74) | all nine lines | the same | none |
| Front Left (p.79), Front Right (p.84) | y_rod_holder_front "1 set of 2 parts" | one holder in each section | the set is the left and the right holder. both tables list the whole set |
| Front Left (p.79), Front Right (p.84) | M3 Heat Set Insert 6, M3 Square Nut 1, M3x10 SHCS 5 | the same, per holder | none |
| Back Left (p.86), Back Right (p.90) | y_rod_holder_rear "1 set of 2 parts" | one holder in each section | as for the front holders |
| Back Left (p.86), Back Right (p.90) | M3 Square Nut 3, M3x10 SHCS 3 | the same, per holder | none |
| Y Tensioner (p.93) | Sub-Assembly: Prusa Frame 1 | the tensioner goes on the Y-carriage | pp. 94-97 show the Y-carriage, not the frame |
| Y Tensioner (p.93) | y_belt_tensioner 1 set of 2 parts, M3 Square Nut 1, M3x16 BHCS 1, M3x20 SHCS 1, M3x10 BHCS 1, M3 x 0.5mm Shim 1 | the same | none. the two belt clips in the tensioner are not in the table, see below |
| Y Linear Rods (p.98) | Y-Carriage 1, 8mm x 370mm Linear Rod 2 | the same | none |

## CAD vs manual

- **which chapter draws what:** `Y Axis:1/Bed Assembly (1):1/Bed Assembly:1` holds the Y-carriage and the heatbed together. chapter 06 draws the Y-carriage, its three LM8UU bearings, the three bearing clips with their screws and nuts, and the tensioner. chapter 07 draws the heatbed, its cable cover and cable ends, the expansion joints, the round spacer, the bed screws and the steel sheet. the ADXL mount belongs to chapter 17.
- **two Y-carriages:** the CAD holds a `Prusa MK3 Y Carriage v4` and a `Prusa MK4 Y Carriage` in the same place, 0.5 mm apart in height (z = 64.5 to 70.5 and z = 65.0 to 71.0). the bearing clips, their nuts, the tensioner and the expansion joints sit exactly on the MK3 one. both carriages have openings at the screw positions that were checked: clip screws, tensioner screws, the bed centre and two expansion joints. the manual's typical build re-uses MK3 parts (p.8), and p.91 recommends the bearing clips "in lieu of the original MK3 U-Bolts". the MK3 carriage is drawn.
- **the manual draws both carriages:** the overview on p.67 shows the MK3 carriage, with narrow arms and the I-shaped openings at the bearings. pp. 92, 94, 95, 98 and 99 show the MK4 carriage, with wide pointed arms and no I-shaped openings. the steps of the app that follow those pages therefore show a carriage of a different outline than the page.
- **expansion joints on the carriage:** pp. 94, 95, 98 and 99 draw the carriage with the bed's expansion joints already on the ends of its arms. the app adds them in chapter 07.
- **bearing clips:** the CAD has the MK3S+/MK4-style bearing clips p.91 recommends, each with two M3x12 SHCS from below and two M3 nylon lock nuts on top of the carriage. the U-bolts are not in the CAD.
- **the Y-carriage comes assembled:** p.91 expects an assembled carriage. the six clip screws and six nuts are drawn as one part, "Bearing clip screws", so they stay out of the hardware counts. no Prusawire parts table asks for them.
- **two motors:** the CAD holds `LDO-42STH38-1684MAC` and `LDO-42STH40-1684AC` in the same place, the same shape at 38 mm and 40 mm body length. the shaft of the 38 mm motor ends 0.9 mm inside the top of the pulley, as on pp. 68 and 70. the shaft of the 40 mm motor stands 1.1 mm out of it. the 38 mm motor is drawn, as "Y stepper motor".
- **pulley:** the CAD pulley has 16 teeth (`GT2 16T`), five solids with its two grub screws. it is one part. the hub with the grub screws is toward the motor, as on p.70.
- **motor bracket:** the CAD has `y_motor_bracket_16T_Pulley`. the 20T version is not in the CAD.
- **p.71 says "X and Z":** the tip on the Y motor page reads "Your X and Z motor mount may have different embossed text". the app keeps the sentence as printed.
- **order at the motor mount:** p.72 installs the two heat set inserts after the motor is in the bracket. the app keeps that order.
- **how the motor mount sits:** in the CAD the bracket stands on the front of the rear plate, its top plate over the top edge of the plate, and the motor hangs inside the frame. the two M3x10 SHCS come from behind the rear plate.
- **idler stack:** in the CAD the M3x30 BHCS passes through the three shims, the two bearings and the hex nut in the top of the bracket, and ends in the nylon lock nut under it. the flanges of the two bearings face away from each other, as on p.76.
- **rod holders are unnamed solids:** the four holders are `=>[0:1:1:21]`, `=>[0:1:1:17]`, `=>[0:1:1:12]` and `=>[0:1:1:8]` in the CAD. they are named after the page labels: "Y rod holder front left", "Y rod holder rear left" and their mirror images. the CAD holders read "M3S", the variant for Prusa-style square nuts.
- **front or back, rear or back:** the section is "Back Left", the table and the label on p.87 say y_rod_holder_rear, and the label on p.88 says y_rod_holder_back_left. the part is named "rear", after the file name.
- **where the holders sit:** the front holders stand in front of the front plate, each with four screws from inside the frame. the rear holders hang on the front of the rear plate, beside the rear extrusions and not on them: the rear extrusions are at x = 48 to 78 and x = 292 to 322, the holders at x = 88 to 117 and x = 253 to 282.
- **clamp side:** each holder clamps its rod on the side toward the middle of the printer. the square nut of the clamp slides in from that side: from the right on the left holders, from the left on the right holders.
- **the variants note on the back left step:** the table on p.86 says "see note ahead" and the section has no note of its own. the app repeats the "Y Rod Holders" note of p.80 on `y-rod-bl-nuts`.
- **front right and back right:** the manual gives each one page that says to repeat the steps. the app gives each two steps: all the hardware of the holder in one bench step, and the mounting.
- **tensioner variant:** the CAD has `M3S Bearing Clip 16T`: the halves for bearing clips, Prusa-style square nuts and a 16T pulley.
- **which half is the front:** the CAD's `Front_Y_Tensioner` is the half toward the back of the printer (y = -117 to -85), its `Rear_Y_Tensioner` the half toward the front (y = -145 to -97). the app uses the names of the manual's labels, which match the CAD's.
- **tensioner screws:** in the CAD the M3x16 BHCS and the M3x10 BHCS both go up into the carriage from below, and the M3x20 SHCS lies along the carriage, with its head toward the front of the printer. this matches pp. 95-97, which draw the carriage upside down.
- **p.93 lists the frame:** the table's sub-assembly is "Prusa Frame". the pages work on the Y-carriage.
- **belt clips:** the CAD has two `[a]_belt_clip_x4` in the tensioner, one at the outer end of each half. the render on p.92 shows them in orange. no page of this chapter names them, and the table on p.93 does not list them. p.116 names them for the XZ belts ("[a]_belt_clip_x2.stl"). the app moves them in with the belt, in `y-belt`, and does not mention them in the step text.
- **orientation:** the manual draws the Y-carriage upside down from p.92 to p.98. the app keeps it as it sits on the printer and looks from below, with a tip that says so. the same holds for the nylon lock nut of the idler bracket (p.75).
- **rods:** in the CAD the rods end flush with the front of the front holders (y = -269.4), as p.99 says, and reach 10 mm into the rear holders.
- **how the carriage goes on:** p.99 describes three moves: into the rear holders, back, then forward. the app shows one move, from the front and above, and carries the three moves as text.
- **p.99 is one tip block:** the whole procedure stands under the orange "TIP". the first sentence is the step's tip, the rest is the step text.
- **the belt:** the CAD belt is one solid, around the motor pulley and the idler bearings, with its ends in the tensioner. the app slides it in from the side.
- **p.91, "Steps 12 through 11":** the reference for the MK3S+/MK4 Y-carriage reads "Reference Chapter 7, Steps 12 through 11". the app keeps the numbers as printed.

- **the alignment tool of p.70:** the CAD has `Bed Assembly (1):1/BA_Pulley_Align_Tool_Y_Axis` lying on the bed and no tool on the motor. the app draws it on the motor's face (z = 38.35) for the pulley step, placed by `tools/pulley-alignment.cjs` from the measurements in [04-xz-axis.md](04-xz-axis.md): the Y tool has the outline of the XZ tool. its two faces are marked U Bolts and Bearing Clips, each with an arrow, and its top Y. its lip is 13.65 to 19.65 mm above the foot at the place beside the U Bolts mark and 14.75 to 20.75 mm at the place beside the Bearing Clips mark. the CAD's pulley has its teeth 14.25 to 21.25 mm above the motor's face, so the Bearing Clips side puts the lip in the middle of the teeth, 0.5 mm from each flange, and the U Bolts side would put it 0.6 mm into a flange. the CAD's carriage has bearing clips, and p.70 draws that side. the tool stands on the screw hole at x = 199.6, y = 102.2, the hole the page draws it on: the upper left one, seen from the end of the shaft with the connector down. the pulley on its way down the shaft passes 0.64 mm through the lip, as in chapter 04.
- **the M3x30 SHCS of p.70:** the p.69 table lists none and `Y Motor_16T:1` holds none. the app borrows the solid of one of the X motor's (`X Motor - 16T:1/M3x30 SHCS v1:1`) and draws it in the tool for the step.

## not drawn

in the manual and not in the CAD at its place:

- the threadlocker of p.70. listed in `y-motor-pulley` as an item that is not drawn
- the tape of the tip on p.87
- the MK3 U-bolts, the 20T pulley and bracket, the V0S holders and tensioner

in the CAD and left out:

| CAD item | instances | reason |
|---|---|---|
| `Y Motor_16T:1/LDO-42STH40-1684AC` | 1 | the second motor in the same place, see above |
| `Bed Assembly:1/Prusa MK4 Y Carriage` | 1 | the second carriage in the same place, see above |
| `Bed Assembly:1/[a]_heat_set_practice v4` and its five `M3 Threaded Insert` | 6 | a practice piece lying on the bed |
| `Bed Assembly (1):1/mgn12_rail_guide_x2` | 2 | tools of another chapter, lying on the bed |
| `Y_Belts_Toothed:1/BeltPath` | 1 | a construction body |
| `Bed Assembly (1):1/ADXL_Assembly:1` | 7 | chapter 17 |
