# transcript: door puller (manual pp. 102-108)

source and conventions: see [01-frame.md](01-frame.md).

skipped: **p.102** is the chapter title page ("DOOR PULLER").

## p.103: door puller

shows: a parts table only.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | door_puller_idler | 1 |
| Printed Part | door_puller_bracket | 1 |
| Hardware | Door Puller | 1 |
| Hardware | M3 Heat Set Insert | 1 |
| Hardware | M3x30 SHCS | 1 |
| Hardware | M3 x 0.5mm Shim | 2 |
| Hardware | F623 Bearing | 2 |
| Hardware | M5 Nut | 2 |
| Hardware | M5x30 BHCS | 2 |
| Hardware | M3x10 SHCS | 3 |

in the app: no step of its own. the cross-check is under "CAD vs manual".

## p.104: door puller, idler

shows: two views of the idler bracket alone.

- left: the bracket seen on its flat face, with an M3 heat set insert (light blue) in front of a hole near the upper corner. grey pill: door_puller_idler_bracket
- right: the bracket turned around, the side with the cable recess, four small square holes and a honeycomb pattern. in a row in front of the hole: an M3x30 SHCS, an M3 x 0.5mm shim, two F623 bearings and a second M3 x 0.5mm shim (all light blue). the flanges of the two bearings are on the outside of the pair

hardware labels: M3 Heat Set Insert, M3 x 0.5mm Shim, F623 Bearing, M3x30 SHCS.

tips: none.

in the app: `door-idler-insert` (left), `door-idler-bearings` (right).

## p.105: door puller, idler

shows: two views of a top corner of the frame.

- left: the idler (light blue) with its bearing stack, on the frame. grey pill: Prusa Frame
- right: three M3x16 SHCS (light blue) pointing at three holes in the lower part of the bracket

hardware labels: M3x16 SHCS.

tips:

- WIRING TIP: "The recess in door_puller_idler_bracket is designed to allow you to zip-tie your toolhead cabling. This functions as a strain relief and helps route the toolhead cabling down to the control board. There are zip-tie points on the door_puller_bracket as well."

in the app: `door-idler-mount` (left, with the tip), `door-idler-screws` (right).

## p.106: door puller, mount

shows: three views of the door puller bracket alone.

1. the bracket (grey pill: door_puller_bracket) with two M5 nuts (light blue) beside the hexagonal pockets of its two bosses
2. the bracket turned around, with the door puller (light blue), a flat square box, standing in it
3. the same view with two M5x30 BHCS (light blue) pointing into the bracket from the side, one at the top and one at the bottom

hardware labels: M5 Nut, Door Puller, M5x30 BHCS.

tips: none.

in the app: `door-nuts` (view 1), `door-puller` (views 2 and 3).

## p.107: door puller, mount

shows: two views of the frame upright below the idler.

- left: the bracket with the door puller (light blue) on the frame, below the idler. grey pill: Prusa Frame
- right: two M3x10 SHCS (light blue), one pointing at the slot at the top of the bracket and one at a slot at a bottom corner

hardware labels: M3x10 SHCS.

tips: none.

in the app: `door-mount` (left), `door-mount-screws` (right).

## p.108: door puller, mount

shows:

- left: the mount seen from its other side, the side with the M5 nuts. one M3x10 SHCS (light blue) points at the slot at the other bottom corner of the bracket
- right: the idler and the mount on the frame, seen from behind, with the gantry. a blue line leaves the top of the door puller, runs up and over the bearings of the idler, and comes down to a loop at the door puller anchor on the gantry

hardware labels: M3x10 SHCS.

text: none. the blue line has no label.

tips: none.

in the app: `door-mount-third-screw` (left), `door-cord` (right, nothing moves).

## CAD vs manual

parts table against the app:

| p.103 line | quantity | in the app | match |
|---|---|---|---|
| Prusa Frame | 1 | the frame of chapter 01 | yes |
| door_puller_idler | 1 | 1 "Door puller idler bracket" | yes, the name differs (below) |
| door_puller_bracket | 1 | 1 "Door puller bracket" | yes |
| Door Puller | 1 | 1 | yes |
| M3 Heat Set Insert | 1 | 1 | yes |
| M3x30 SHCS | 1 | 1 | yes |
| M3 x 0.5mm Shim | 2 | 2 | yes |
| F623 Bearing | 2 | 2 | yes |
| M5 Nut | 2 | 2 | yes |
| M5x30 BHCS | 2 | 2 | yes |
| M3x10 SHCS | 3 | 3 | yes |
| (not listed) | | 3 M3x16 SHCS | no (below) |

- **M3x16 SHCS:** the p.105 label and the CAD both have three M3x16 SHCS that hold the idler to the frame. the p.103 table does not list them. the app draws them
- **name of the idler part:** the table says `door_puller_idler`. the labels on pp.104-105 and the CAD say `door_puller_idler_bracket`. the app uses "Door puller idler bracket"
- **where on the frame:** the pages show a corner of the frame and do not say which one. in the CAD both brackets sit on the back of the left upright (left seen from the front): the idler at the top (x = 0 to 90, z = 264 to 373), the mount right below it (x = 0 to 50, z = 158 to 258). the step texts say "back", "left upright" and "below the idler" from the CAD
- **which M3x10 SHCS on which page:** read from the two views and the CAD. p.107 has the screw in the top slot (x = 15, z = 251) and the one in the outer bottom slot (x = 5, z = 165). p.108 has the one in the inner bottom slot (x = 43, z = 165)
- **screw directions:** in the CAD the M3x16 and M3x10 SHCS go in from behind, through the brackets into the frame. the M5x30 BHCS have their heads on the outer side of the bracket (x = 8) and end in the M5 nuts on the inner side (x = 40). this agrees with the drawings
- **heat set insert:** it sits in the face of the idler bracket that lies against the frame (y = 4.7 to 8.5). the M3x30 SHCS reaches it from the back, through the bracket
- **bearing flanges:** p.104 draws the two F623 bearings with their flanges on the outside of the pair and the CAD agrees (flanges at y = 26.6 and y = 34.6). the page does not say it in words. the step text does: "The flanges of the bearings face outward."
- **bearing stack:** the page draws the shims and bearings in a row between the screw and the bracket. in the app they start in the same row, move to the bracket first, and the screw follows
- **the cord:** the CAD has no cord. `door-cord` moves nothing: it highlights the door puller and the two bearings, and its text describes the blue line of the p.108 drawing
- **door puller anchor:** the cord ends at the door puller anchor, a part of chapter 04 (pp.64-65). this chapter names it in the step text and does not use it as a part

## not drawn

- the cord of the door puller (p.108). it is not in the CAD
- the zip ties of the wiring tip. they are not in the CAD and no page of this chapter installs them
