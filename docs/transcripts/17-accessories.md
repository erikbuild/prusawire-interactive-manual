# transcript: accessories (manual pp. 157-160)

source and conventions: see [01-frame.md](01-frame.md).

## p.157: accessories

shows: the parts table.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | Prusawire Supplemental Badge | 1 |
| Printed Part | ADXL_Bed_Mount [see note ahead] | 1 |
| Electronics | ADXL Board | 1 |
| Hardware | VHB Tape: 10mm x 80mm | 1 |
| Hardware | M3 Heat Set Insert | 1 |
| Hardware | M3x20 SHCS | 1 |
| Hardware | M2x10 Self Tapping Plastic Screw | 2 |

in the app: no step. the counts are checked below.

## p.158: accessories, badge

shows:

- top left: the badge from the front, a flat plate with the raised letters "WIRE" and a logo at its right end
- top right: the badge from the back, with a strip of tape (light blue) along its middle
- bottom: the top of the frame from the front. the badge (light blue) sits on the top beam directly after the frame's own "PRUSA" lettering, so the beam reads "PRUSAWIRE"

hardware labels: Prusawire Supplemental Badge (grey), VHB.

tips:

- DID YOU KNOW?: "VHB can be used in many structural applications. It is critical to cut the VHB to precisely 10mm x 80mm to maximize Core-XZ acceleration."

in the app: `acc-badge-vhb` (top right), `acc-badge` (bottom).

## p.159: accessories, ADXL

shows, in five views:

1. the mount, top side up. a heat set insert (light blue) beside the end of one clamp ear, and the hole it goes into (light blue)
2. the mount turned around. a long screw (light blue) pointing through the other ear, across the gap, toward the insert
3. the mount upside down, with "R1" on its underside and the screw head in place. the ADXL board (light blue) lies on the flat end of the underside
4. the same, with two self tapping screws (light blue) under the two holes of the board
5. framed: the finished mount (light blue) on the front left corner of the Y carriage, drawn without the heatbed. the expansion joint of that corner sits in the square opening of the mount, and the board hangs under the mount beside the carriage

hardware labels: ADXL Bed Mount (grey), M3 Heat Set Insert, M3x30 SHCS, ADXL Board, M2x10 STS.

tips:

- I HAVE A NEED… A NEED FOR SPEED: "While many toolhead boards feature an onboard ADXL/accelerometer, that doesn’t help us with Y-Axis input shaping since Prusawire is a bed-slinger. We’ve included two ADXL mounts to attach to the front left Y-Carriage corner."
- under it, without a heading: "ADXL_Bed_Mount_by_Steve_Builds.stl when using MK3-style round bushings. ADXL_Bed_Mount_Square_Expansion_Joints.stl when using MK4-style expansion joints. (shown below)"

in the app: `acc-adxl-insert` (view 1, with both tips), `acc-adxl-screw` (view 2), `acc-adxl-board` (view 3), `acc-adxl-sts` (view 4), `acc-adxl-mount` (view 5).

## p.160: accessories, spool holder

shows: the whole printer from the front. on top of the frame, in light blue: the spool holder, clipped over the top beam where the badge is, the filament guide in front of it, and two filament spools side by side on the holder's arms. a QR code with the link below.

hardware labels: Spool Holder & Filament Guide.

tips:

- FILAMENT GUIDE: "Prusa’s instructions can be found at: https://help.prusa3d.com/guide/filament-guide-addon-mk4s-mk4_413227"

in the app: `acc-spool-holder`, `acc-filament-guide` (with the tip), `acc-spools` (the two spools).

## parts table check

| component | table | app | where |
|---|---|---|---|
| Prusa Frame | 1 | 1 | chapter 01 |
| Prusawire Supplemental Badge | 1 | 1 | `acc-badge` |
| ADXL_Bed_Mount | 1 | 1 | `acc-adxl-mount` |
| ADXL Board | 1 | 1 | `acc-adxl-board` |
| VHB Tape: 10mm x 80mm | 1 | 1 | `acc-vhb` |
| M3 Heat Set Insert | 1 | 1 | `acc-adxl-insert` |
| M3x20 SHCS | 1 | 0 | the app has one M3x30 SHCS instead, see below |
| M2x10 Self Tapping Plastic Screw | 2 | 2 | `acc-adxl-sts-1`, `acc-adxl-sts-2` |
| not in the table | | 4 | the spool holder, the filament guide and two filament spools of p.160 |

## CAD vs manual

- **clamp screw length:** the p.157 table asks for an M3x20 SHCS. the p.159 label and the CAD both say M3x30 SHCS (the CAD screw measures 33.1 mm with its head). the app names the screw M3x30 SHCS and carries the table's wording as a tip.
- **self tapping screws:** the table says "M2x10 Self Tapping Plastic Screw", the p.159 label and the CAD say "M2x10 STS". the app uses the label and adds the long name as the part's note.
- **which mount:** the CAD holds one mount, `ADXL_Bed_Mount (2) v2` inside `ADXL Mount Square`: the square expansion joint variant the page shows.
- **the expansion joint is in the CAD twice:** `ADXL Mount Square` carries its own `Prusa Expansion Joint`, at the place of the heatbed's front left expansion joint (1.5 mm apart, and not turned 45 degrees like the heatbed's). it is the heatbed's part (chapter 07) and is left out here.
- **how the mount goes on:** in the CAD the mount lies on the carriage arm between the Y carriage (top at z = 71) and the heatbed (underside at z = 78.5). its square opening holds the expansion joint on all four sides, apart from a clamp opening 6.5 mm wide that the M3x30 SHCS crosses, and the joint is 9.9 mm wide on that side. so the joint cannot enter the opening from the side: the mount goes over the joint from above, or the joint goes into the mount first. the manual fits the mount after the heatbed (chapter 07), draws view 5 without the heatbed, and does not say how the mount gets there. the app does the same: in `acc-adxl-mount` the mount appears in its place, seen from above with the heatbed hidden. it does not travel, because a mount sliding in from the side would pass through the joint: with 10 mm still to go, 199 of the joint's 1,222 mesh points lie inside the mount's solid.
- **the mount is drawn right side up:** the manual turns the mount upside down for the board and its screws. the app keeps it as it sits on the printer and looks from below, with a tip that says so. the board is on the underside (z = 62.3 to 67.3) and the two M2x10 STS go up through it, heads down.
- **heat set insert:** the insert sits in the end of the front clamp ear, flush with the outside. the clamp runs at an angle across the mount, so the app moves the insert along the clamp screw's axis.
- **where the badge goes:** on the front face of the frame's top beam (y = -4.7), x = 151.6 to 251.4, z = 341 to 365, directly after the frame's own "PRUSA" lettering. the VHB strip is 80 x 10 x 1.1 mm and runs along the middle of the back of the badge.
- **spool holder, filament guide and spools:** none of them is in the p.157 table. the CAD holds `Spool Holder v1` (a centre support and two arms), `Filament Guide` (the printed guide and two ECAS collets of four solids each) and two `Prusament Spool v2` (four solids each), one on each arm with its bore resting on the arm. p.160 draws all of them in light blue. the app draws the holder, the guide and each spool as one part, in three steps: the holder, the guide, then the spools.
- **how the spool holder and the guide go on:** the page shows them in place, and points to Prusa's instructions for the guide only. in the CAD the holder's clip runs down the back of the frame's top beam and hooks under it (z = 329.7 to 332.2), with a short lip over the beam's front edge (z = 369.3 to 375). the app brings the holder on from the back, the guide from the front, and slides the spools onto the arms from the outside.
- **the spool holder clips on where the badge is:** the clip sits at x = 170 to 200, inside the badge's stretch (x = 151.6 to 251.4), and p.160 draws it over the badge. in the CAD the two do not touch: the clip's front lip ends above the badge (top at z = 365) and its hook passes under the beam below the badge (bottom at z = 341).
- **viewpoints:** the tape step looks at the back of the badge, as the page's top right view does. the mount on the Y carriage is seen from below, from the front left, because the heatbed hides it from above.

## not drawn

- `ADXL Mount Square / Prusa Expansion Joint`, the second copy of the heatbed's front left expansion joint, see above
- `ADXL_Bed_Mount_by_Steve_Builds`, the mount for MK3-style round bushings. the CAD does not have it
