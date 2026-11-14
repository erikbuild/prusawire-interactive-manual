# transcript: x carriage (manual pp. 109-115)

source and conventions: see [01-frame.md](01-frame.md).

the carriage block goes onto the MGN12H carriage of the X gantry (p.111). the X carriage itself, two halves and two belt tensioner retainers, is built on the bench (pp. 112-115) and then mounted on the carriage block (p.115). left and right are as seen from the front of the printer.

## p.109: x carriage

shows: a colour rendering of the finished X carriage on the linear rail, seen from the front right. black printed parts, brass heat set inserts in the front and in the right side, the two M3x12 SHCS standing out of the front, four screw heads in the middle of the front, hex nuts in the right side.

hardware labels: none. tips: none.

in the app: no step.

## p.110: x carriage

shows: a parts table only.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | carriage_block | 1 |
| Printed Part | x_carriage_left | 1 |
| Printed Part | x_carriage_right | 1 |
| Printed Part | [a]_belt_tensioner_retainers | 1 set of 2 parts |
| Hardware | M3 Heat Set Insert | 12 |
| Hardware | M3x25 SHCS | 4 |
| Hardware | M3 Hex Nut | 3 |
| Hardware | M3x40 SHCS | 5 |
| Hardware | M3x12 SHCS | 2 |
| Hardware | M3x14 SHCS | 4 |

in the app: no step of its own. the page is cited by `xc-block-inserts`. the cross-check is under "CAD vs manual".

## p.111: x carriage

shows: three views.

- left: the carriage block alone (grey pill: carriage_block), a block with a vertical groove down the middle of its front. four M3 heat set inserts (light blue) in front of four holes in the front face, two on each side of the groove. a larger hole sits in each corner of the face, and a notch in each side near one end
- top right: the carriage block (light blue) on the MGN12H carriage (grey pill: MGN12H Carriage) of the linear rail. the two notches are at the top
- bottom right: the same view with four M3x25 SHCS (light blue) pointing at the four corner holes of the block

hardware labels: M3 Heat Set Insert, M3x25 SHCS.

tips:

- ORIENTATION: "Note that the two notches on the left and right sides go UP!"

in the app: `xc-block-inserts` (left), `xc-block` (top right, with the tip), `xc-block-screws` (bottom right).

## p.112: x carriage

shows: three views of the two halves, each alone.

- left: x_carriage_left (grey pill). two M3 heat set inserts (light blue) in front of two holes in its front, one at the top and one at the bottom. the arm that reaches back under the extrusion has two square windows with a round hole under each
- top right: x_carriage_right (grey pill). two M3 heat set inserts (light blue) in front of two holes in its front, one at the top and one at the bottom. three M3 hex nuts (light blue) beside three hexagonal pockets in its right side: one at the top, one at the end of the arm, one at the bottom. the arm has two square windows: two dots above the one nearer the front, one dot above the one nearer the end
- bottom right: the lower part of x_carriage_right, closer. two M3 heat set inserts (light blue) in its right side, one beside the large opening and one beside the bottom hex nut

hardware labels: M3 Heat Set Insert (three times), M3 Hex Nut.

tips:

- TIP: "These two heat set inserts are just for the SuperPINDA mount. You can skip if not using!"

in the app: `xc-left-inserts` (left), `xc-right-inserts` and `xc-right-hex-nuts` (top right), `xc-pinda-inserts` (bottom right, with the tip).

## p.113: x carriage

shows:

- left: the two halves put together, seen from the front left. three M3x40 SHCS (light blue) point at the left side of x_carriage_left: one at the top, one at the end of the arm, one at the bottom. two M3x12 SHCS (light blue) point at the front, one at each half, near the top
- top right, framed: a section of the printed part with an M3x12 SHCS (light blue) screwed in part of the way, its head standing off the surface

hardware labels: M3x40 SHCS, M3x12 SHCS.

tips:

- SCREW DEPTH: "Don’t tighten the M3x12 SHCS all the way. Leave 3-4mm of exposed thread. The screws thread directly into the printed part."

in the app: `xc-halves` (the halves and the M3x40 SHCS), `xc-front-screws` (the M3x12 SHCS, with the tip).

## p.114: x carriage

shows: three views.

- left: the two belt tensioner retainers alone (grey pill: [a]_belt_tensioner_retainers), two small upright blocks. each has a square window in one face, a round hole under it, and dots above it: two dots on one retainer, one dot on the other. an M3 heat set insert (light blue) in front of each round hole
- middle: the X carriage seen from the front right, with the two retainers (light blue) above the pocket in the arm of x_carriage_right
- right: the same view with the retainers (light blue) seated in the pocket

hardware labels: M3 Heat Set Insert.

tips:

- DOTS? DOTS.: "x_carriage_right and [a]_belt_tensioner_retainers are marked with either one or two dots. Match the position to the dots. The tensioners are NOT interchangeable!"

in the app: `xc-retainer-inserts` (left), `xc-retainers` (middle and right, with the tip).

## p.115: x carriage

shows: three views.

- left: the X carriage alone, seen from the front left. two M3x40 SHCS (light blue) point at the two round holes under the square windows in the arm of x_carriage_left
- top right: the X carriage (light blue) on the carriage block, on the gantry, seen from the front right. grey pill: MGN12H Carriage with carriage_block
- bottom right: the same view with four M3x14 SHCS (light blue) pointing at four holes in the middle of the front, two in each half

hardware labels: M3x40 SHCS, M3x14 SHCS.

tips:

- SCREW DEPTH: "Thread the M3x40 SHCS into the [a]_belt_tensioner parts until just seated. Don’t tighten the tensioners just yet, you will do so when installing the XZ Belts."

in the app: `xc-tension-screws` (left, with the tip), `xc-mount` (top right), `xc-mount-screws` (bottom right).

## CAD vs manual

parts table against the app:

| p.110 line | quantity | in the app | match |
|---|---|---|---|
| Prusa Frame | 1 | the printer so far: the parts go onto the MGN12H carriage of the X gantry (chapter 03) | yes |
| carriage_block | 1 | 1 "Carriage block" | yes |
| x_carriage_left | 1 | 1 "X carriage left" | yes |
| x_carriage_right | 1 | 1 "X carriage right" | yes |
| [a]_belt_tensioner_retainers | 1 set of 2 parts | 2 "Belt tensioner retainer" | yes |
| M3 Heat Set Insert | 12 | 12 | yes |
| M3x25 SHCS | 4 | 4 | yes |
| M3 Hex Nut | 3 | 2 drawn, 1 listed as not in the 3D drawing | no (below) |
| M3x40 SHCS | 5 | 5 | yes |
| M3x12 SHCS | 2 | 2 | yes |
| M3x14 SHCS | 4 | 4 | yes |

- **third M3 hex nut:** the table and the p.112 drawing have three M3 hex nuts in x_carriage_right. the CAD has two: at the bottom (y = -62, z = 161) and at the end of the arm (y = -12, z = 169). the hexagonal pocket at the top (y = -65, z = 220) is empty, and the top M3x40 SHCS ends in it. `xc-right-hex-nuts` draws two, says three in its text, has a tip that says the third is not drawn, and lists the third as an item that is not in the 3D drawing
- **left and right:** in the CAD x_carriage_left is the low-x half (x = 160 to 181) and x_carriage_right the high-x half (x = 172 to 203). this is left and right seen from the front
- **where the 12 heat set inserts are:** four in the front of the carriage block (y = -75). two in the front of each half, at the top (z = 217) and at the bottom (z = 165). two in the right side of x_carriage_right (x = 203), for the SuperPINDA mount. one in each belt tensioner retainer, in the face with the dots (x = 197). the 13th insert that lies directly in `X Carriage:1` belongs to the SuperPINDA mount (chapter 12)
- **which M3x40 SHCS goes where:** all five have their heads on the left side of x_carriage_left (x = 160) and lie along x. three end in the hex nuts of x_carriage_right, or in the empty top pocket: top (y = -65, z = 220), bottom (y = -62, z = 161), end of the arm (y = -12, z = 169). two pass through the heat set inserts of the retainers (y = -28 and y = -19, z = 169). this agrees with pp.113 and 115
- **putting the halves together:** no page shows the two halves being joined. p.113 draws them together with the three M3x40 SHCS. `xc-halves` moves x_carriage_left onto x_carriage_right and then brings in the screws, and its text says "Put the X carriage left and the X carriage right together."
- **retainers and their dots:** the CAD calls the retainers `Component2` and `Component3` of `X Belt Tension Block Assembly`. the one nearer the front (y = -33 to -24) has two dots, the one nearer the back (y = -23 to -14) has one dot, and the dots on x_carriage_right are the same: two at the front window, one at the rear window. the step text keeps the manual's "match the dots". the two parts carry the notes "two dots" and "one dot"
- **names of the retainers:** the table and p.114 say `[a]_belt_tensioner_retainers`, the p.115 tip says "[a]_belt_tensioner parts". the app says "Belt tensioner retainer"
- **retainer inserts:** on p.114 the two retainers are drawn apart. in the CAD they touch. `xc-retainer-inserts` moves the rear one 14 mm back so that they read as two parts
- **M3x12 SHCS:** in the CAD each one stands 3 mm off the front of its half (head underside at y = -88.2, printed face at y = -85.2), as the SCREW DEPTH tip asks. one is in x_carriage_left (x = 166), one in x_carriage_right (x = 197), both at z = 209. the manual does not say what they are for. in the CAD their heads lie inside the bounding box of the toolhead part `sb_printhead_revo_voron_rear`
- **M3x14 SHCS:** in the CAD they go in from the front, through the two halves (two each), into the four heat set inserts of the carriage block
- **M3x25 SHCS:** in the CAD they go in from the front, through the four corner holes of the carriage block, into the MGN12H carriage
- **bench and printer:** the pages draw the halves alone until p.115. the app shows `xc-block` and `xc-block-screws` on the printer, the steps from `xc-left-inserts` to `xc-tension-screws` on the bench, and `xc-mount` and `xc-mount-screws` on the printer again
- **heat set inserts for the SuperPINDA mount:** they are part of this chapter's 12 and of p.112, so `xc-pinda-inserts` is a step here, with the manual's tip that they can be skipped

## not drawn

- the third M3 hex nut of x_carriage_right. it is not in the CAD
- the four belt clips in `X Carriage:1`: two `[a]_belt_clip_x4` and the two `X Carriage_belt_clip_x2` of `X Belt Tension Block Assembly`. no page of this chapter installs them. they are drawn in chapter 10 (p.116)
- `Stealthburner:1`, `SuperPINDA v1:1`, `superpinda_mount:4`, three `M3x10 SHCS` and one `M3 Threaded Insert` in `X Carriage:1`: they belong to chapters 11 and 12
