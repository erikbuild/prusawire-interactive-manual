# transcript: rubber feet (manual pp. 12-13)

source and conventions: see [01-frame.md](01-frame.md).

## p.12: rubber feet

shows: a parts table, then three close views of one corner of the frame seen from below, where a 3030 extrusion meets a frame plate (four button-head screws in the plate).

1. a printed T-nut (light blue) in the slot on the underside of the extrusion, close to the plate
2. the rubber foot block (light blue) lying flat on the underside of the extrusion, over the T-nut, with one hole in its middle
3. the rubber foot (light blue) standing on the block, over the hole

parts table ("Parts Required / Quantity"):

| part | quantity |
|---|---|
| [a]_rubber_foot_block_4x | 4 |
| Printable_M3_T_Nuts (printed part + M3 Hex Nut) | 4 |
| Rubber Foot | 4 |
| M3x16 SHCS (M3x20 will also work!) | 4 |

hardware labels: Printable_M3_T_Nuts, [a]_rubber_foot_block_4x, Rubber Foot.

tips: none.

in the app: `feet-tnuts` (view 1), `feet-blocks` (view 2), `feet-rubber` (view 3, with p.13).

## p.13: rubber feet

shows:

- top left: an M3x20 SHCS (light blue) below the rubber foot, pointing up into the foot's centre hole, toward the T-nut (light blue) above
- bottom left, framed: the finished foot, the screw head sunk into the rubber foot
- right, framed: the frame upside down, with the four foot blocks (light blue) on the extrusions: one at each end of the frame, on the left and on the right

hardware labels: M3x20 SHCS.

tips: none.

in the app: `feet-rubber`.

## CAD vs manual

- **screw length:** the p.12 table asks for M3x16 SHCS and allows M3x20. the p.13 label and the CAD both say M3x20 SHCS, so the app names the screw M3x20 SHCS and carries the table's wording as a tip.
- **two screws per foot in the CAD:** each `Feet Assembly` holds two `M3x20 SHCS` on the same axis, 2 mm apart (z = -13 to 10 and z = -11 to 12). the manual shows one. the lower one has its head inside the rubber foot's recess and is drawn. the other four are left out.
- **the T-nut is two CAD solids:** the printed body (`M3 hex nut T-Nut 3030`) and its nut (`M3_Hexnut`). the manual lists them as one item, so the app draws them as one part.
- **the rubber foot is two CAD solids:** both are drawn as one part.
- **where the feet go:** in the CAD the four feet sit under the extrusions at the corners of the frame: x = 100 and 270 at y = -190 (front), x = 62 and 306 at y = 100 (rear). this matches the right-hand drawing on p.13.
- **orientation:** the manual draws the frame upside down. the app keeps the printer upright and looks from below, with a tip that says so.

## not drawn

- the second M3x20 SHCS of each foot (four in total), see above
