# transcript: x gantry (manual pp. 14-38)

source and conventions: see [01-frame.md](01-frame.md).

the gantry is built on the bench: the left XZ block (pp. 16-23), the right XZ block (pp. 24-31), then the 2020 extrusion that joins them (pp. 32-36) and its linear rail (pp. 37-38). left and right are as seen from the front of the printer.

## p.14: overview

shows: a colour rendering of the finished X gantry from the front. an XZ block at each end, the 2020 extrusion between them, the MGN12 rail on its front face with the carriage in the middle.

hardware labels: none. tips: none.

in the app: no step.

## p.15: xz blocks

shows: a parts table.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Printed Part | [a]_xz_blocks | 1 set of 4 parts |
| Printed Part | 8mm_bearing_adapter_2x [optional; see notes that follow] | 2 |
| Printed Part | [a]_xz_end_clips | 1 set of 2 parts |
| Hardware | M3 Heat Set Insert | 4 |
| Hardware | M3 Hex Nut | 4 |
| Hardware | M3 Square Nut (either Prusa or Voron V0 style) | 8 |
| Hardware | VHB Tape cut to 20x10mm or Prusa 20x10x1mm Rubber Pads | 4 |
| Hardware | LM10LUU [or… 4x LM8UU or… 2x LM8LUU; see notes that follow] | 2 |
| Hardware | M3x30 SHCS | 12 |
| Hardware | F623 Bearing | 8 |
| Hardware | M3 x 0.5mm Shim | 12 |

in the app: no step of its own. the page is cited by `xg-x-rear-inserts`.

## p.16: xz block - left

shows: a colour rendering of the finished left XZ block, seen from the front right.

tips:

- XZ Blocks: "Four variants of the XZ Blocks are provided depending on which combination of M3 Square Nut and Belt Gears you are using. Prusa-style M3 Square Nuts: M3S // Voron V0-style square nuts: V0S Prusa-spec 16T Gears: 16T // Switchwire-spec 20T Gears: 20T Example: [a]_xz_blocks_M3Sx16T"

in the app: the tip is on `xg-x-rear-inserts`, with a second tip that says which variant is drawn.

## p.17: xz block - left

shows: three views of the X Block Rear (grey label), seen from the back. the linear bearing's seat is on the right.

1. two M3 heat set inserts (light blue) in front of two round holes in the rear face, one high and one low
2. two M3 hex nuts (light blue) in front of two hexagonal pockets in the lower half of the same face
3. the result: inserts and nuts seated

hardware labels: M3 Heat Set Inserts, M3 Hex Nuts.

tips:

- HEAT SET INSERTS: "This design relies heavily on heat set inserts. Make sure you have the proper inserts (Voron-spec M3 heat inserts; see the BOM). If you’ve never worked with heat set inserts before we recommend you watch the linked guide." the link and the QR code lead to https://voron.link/m5ybt4d

in the app: `xg-x-rear-inserts` (view 1), `xg-x-rear-hex-nuts` (view 2).

## p.18: xz block - left

shows: the X Block Rear from its inner side, the face that meets the X Block Front. the face is lettered "16T", "X Back", "M3S", "R1".

- left: two M3 square nuts (light blue) beside two slots, marked as blue bands, one near the top and one near the bottom
- right, framed: the nuts in their slots

hardware labels: M3 Square Nuts.

tips: none.

in the app: `xg-x-rear-square-nuts`.

## p.19: xz block - left

shows:

- left: the X End Clip alone, lettered "R1 X", seen from its open side. two curved pads (light blue) on its inner wall, one above the other
- right, framed: the 8 mm options. an adapter sleeve with two short bearings, and an adapter sleeve with one long bearing

hardware labels: VHB Tape or Prusa Rubber Pads.

tips:

- BEARING PADS: "You can use the Prusa 20x10x1mm rubber pads if you have them, or just use a similar size cut piece of VHB tape!"
- 8MM LINEAR RODS AND BEARINGS: "To use 8mm Linear Rods and LM8UU Bearings, replace the 1x LM10LUU with 2x LM8UU. Print 8mm_bearing_adapter_2x_LM8UU and use around the bearings to adapt the size. To use 8mm Linear Rods and LM8LUU Bearings, replace the 1x LM10LUU with 2x LM8LUU. Print 8mm_bearing_adapter_2x_LM8LUU and use around the bearings to adapt the size."

in the app: `xg-x-clip-pads` (the pads, with the first tip). the second tip is on `xg-x-bearing`, the step that installs the bearing it replaces.

## p.20: xz block - left

shows: three views of the X Block Rear from the back.

1. the LM10LUU bearing (light blue) standing in its seat at the side of the block
2. the X End Clip (light blue) closed over the bearing
3. two M3x30 SHCS (light blue) entering the clip from the side, toward two square nuts (light blue) in the block

hardware labels: LM10LUU Bearing, X End Clip, M3x30 SHCS.

tips: none.

in the app: `xg-x-bearing` (view 1), `xg-x-clip` (view 2), `xg-x-clip-screws` (view 3).

## p.21: xz block - left

shows: the X Block Front (grey label).

1. from the front: two M3x30 SHCS (light blue) entering two holes in the lower half of the outer face
2. from the inner side, lettered "16T", "X Front", "M3S", "R1": two M3 square nuts (light blue) beside two slots marked as blue bands. the two screws stick out of the inner side
3. framed: the nuts in their slots

hardware labels: M3x30 SHCS, M3 Square Nuts.

tips: none.

in the app: `xg-x-front-screws` (view 1), `xg-x-front-square-nuts` (views 2 and 3).

## p.22: xz block - left

shows: the X Block Front from the inner side.

- left: on each of the two screws, in this order: an M3 x 0.5mm shim, an F623 bearing, a shim, an F623 bearing, a shim (all light blue)
- right, framed: the two stacks seated. each pair of bearings forms a spool with a flange at each end

hardware labels: M3 x 0.5mm Shim, F623 Bearing.

tips: none.

in the app: `xg-x-front-bearings`.

## p.23: xz block - left

shows: three views of the block.

1. from the front right: the "X Block Front (with bearings) Assembly" (light blue) on the X Block Rear (grey label)
2. two M3x30 SHCS (light blue) entering the front face, one high and one low, next to the end clip
3. from the front left: two M3x30 SHCS (light blue) entering the end clip from the side

hardware labels: X Block Front (with bearings) Assembly, M3x30 SHCS (twice).

tips: none.

in the app: `xg-x-join` (view 1), `xg-x-block-screws` (views 2 and 3).

## p.24: xz block - right

shows: a colour rendering of the finished right XZ block, seen from the front left.

tips: the XZ Blocks tip of p.16, word for word.

in the app: the tip is on `xg-z-rear-inserts`.

## p.25: xz block - right

shows: three views of the Z Block Rear (grey label) from the back, the mirror image of p.17: two M3 heat set inserts, then two M3 hex nuts, then the result.

hardware labels: M3 Heat Set Inserts, M3 Hex Nuts.

tips: none.

in the app: `xg-z-rear-inserts`, `xg-z-rear-hex-nuts`.

## p.26: xz block - right

shows: the Z Block Rear from its inner side, lettered "16T", "Z Back", "M3S", "R1". two M3 square nuts (light blue) beside two slots, and framed, the nuts in their slots.

hardware labels: M3 Square Nuts.

tips: none.

in the app: `xg-z-rear-square-nuts`.

## p.27: xz block - right

shows: the Z End Clip alone, lettered "R1 Z", with two curved pads (light blue) on its inner wall, and the framed 8 mm options of p.19.

hardware labels: VHB Tape or Prusa Rubber Pads.

tips: BEARING PADS and 8MM LINEAR RODS AND BEARINGS, word for word as on p.19.

in the app: `xg-z-clip-pads`, and the second tip on `xg-z-bearing`.

## p.28: xz block - right

shows: three views of the Z Block Rear from the back, the mirror image of p.20: the LM10LUU bearing, the Z End Clip, two M3x30 SHCS entering the clip from the side.

hardware labels: LM10LUU Bearing, Z End Clip, M3x30 SHCS.

tips: none.

in the app: `xg-z-bearing`, `xg-z-clip`, `xg-z-clip-screws`.

## p.29: xz block - right

shows: the Z Block Front (grey label).

1. from the front: two M3x30 SHCS in front of two holes in the lower half of the outer face. on this page the screws are drawn in outline, not in light blue
2. from the inner side, lettered "16T", "Z Front", "M3S", "R1": two M3 square nuts (light blue) beside two slots
3. framed: the nuts in their slots

hardware labels: M3x30 SHCS, M3 Square Nuts.

tips: none.

in the app: `xg-z-front-screws`, `xg-z-front-square-nuts`.

## p.30: xz block - right

shows: the Z Block Front (grey label) from the inner side: the same stack as on p.22 on each of the two screws, and framed, the two stacks seated.

hardware labels: M3 x 0.5mm Shim, F623 Bearing.

tips: none.

in the app: `xg-z-front-bearings`.

## p.31: xz block - right

shows: three views, the mirror image of p.23: the "Z Block Front (with bearings) Assembly" (light blue) on the Z Block Rear (grey label), two M3x30 SHCS entering the front face, two M3x30 SHCS entering the end clip from the side.

hardware labels: Z Block Front (with bearings) Assembly, M3x30 SHCS (twice).

tips: none.

in the app: `xg-z-join`, `xg-z-block-screws`.

## p.32: extrusion preparation - front

shows: a parts table.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | XZ Block - Left | 1 |
| Sub-Assembly | XZ Block - Right | 1 |
| Printed Part | mgn12_rail_guide_x2 | 2 |
| Hardware | 2020 Extrusion - 350mm length | 1 |
| Hardware | MGN12 Rail with carriage x 300mm length | 1 |
| Hardware | M3 Roll-in T-Nut for 2020 Extrusion | 10 |
| Hardware | M5 Roll-in T-Nut for 2020 Extrusion | 6 |
| Hardware | M5x8 BHCS | 6 |
| Hardware | M3x8 SHCS | 6 |

in the app: no step of its own. the page is cited by `xg-ext-front`.

## p.33: extrusion preparation - front

shows: the 2020 Extrusion, 350mm Length (grey label), seen from the front and above, marked LEFT, FRONT and RIGHT. ten T-nuts (light blue):

- six M3 roll-in T-nuts along the front slot
- at the left end, two M5 roll-in T-nuts: one in the top slot and one in the front slot
- at the right end, two M5 roll-in T-nuts: one in the top slot and one in the front slot

hardware labels: M5 Roll-in T-Nut for 2020 Extrusion (twice), M3 Roll-in T-Nut for 2020 Extrusion.

tips:

- EXTRUDE THIS: "The 2020 Extrusion should be no more than 352mm maximum length! Some tolerance for length is built into the printed parts. Check for flatness on the front side of the extrusion to make sure the linear rail will sit flush on the face of the extrusion."

in the app: `xg-ext-front`.

## p.34: extrusion preparation - back

shows: the extrusion with its back slot toward the viewer, marked LEFT, BACK and RIGHT. six T-nuts (light blue) in the back slot:

- one M5 roll-in T-nut at the left end and one at the right end
- four M3 roll-in T-nuts in two pairs, one pair toward each end

hardware labels: M5 Roll-in T-Nut for 2020 Extrusion (twice), M3 Roll-in T-Nut for 2020 Extrusion.

tips: none.

in the app: `xg-ext-back`. it draws the two M5 T-nuts. see "CAD vs manual" for the four M3 T-nuts.

## p.35: extrusion + left xz block

shows:

- left: the Prepared Extrusion (light blue) in the socket of the Left XZ Block (grey label), seen from the front right
- top right: three M5x8 BHCS (light blue): one above the block, one in front of it and one behind it
- bottom right, framed: the three screws in place

hardware labels: Prepared Extrusion, M5x8 BHCS (Loosely installed) (twice).

tips:

- TOLERANCE TIP: "The X and Z Block Parts are designed with an extra 1 mm of clearance at each end. That is, it can accommodate the 2020 Extrusion to have a max length of 352mm!"

in the app: `xg-ext-left` (the extrusion), `xg-ext-left-screws` (the screws).

## p.36: extrusion + right xz block

shows: the mirror image of p.35. the Prepared Extrusion (light blue) in the socket of the Right XZ Block (grey label), three M5x8 BHCS (light blue) above, in front of and behind the block, and framed, the screws in place.

hardware labels: Prepared Extrusion, M5x8 BHCS (twice). the words "Loosely installed" are not on this page.

tips: none.

in the app: `xg-ext-right` (the extrusion), `xg-ext-right-screws` (the screws).

## p.37: linear rail

shows: the X Gantry Assembly (grey label) from the front right and above. the MGN12 rail with its carriage (light blue) lies on the front face of the extrusion. two printed rail guides (light blue) sit over the rail, one near each end.

hardware labels: MGN12 Rail x 300mm, mgn12_rail_guide_x2.

tips:

- TIP: "Do not let the MGN12H Linear Rail Carriage slide off the end of the rail, or you will risk losing all the ball bearings inside! Temporarily secure the rail carriage towards the center of the linear rail with a piece of tape."
- POSITIONING: "Use the mgn12_rail_guide_x2 to center the MGN12 Rail against the 2020 extrusion profile. The rail should be centered in between the two ends of the extrusion both horizontally (left and right) as well as vertically (up and down)."

in the app: `xg-rail`. the two rail guides and the tape are listed as items the drawing does not show.

## p.38: linear rail

shows: the same view. six M3x8 SHCS (light blue) in front of the rail, three on each side of the carriage, in every second hole counted from each end. the two rail guides are still on the rail.

hardware labels: M3x8 SHCS.

tips:

- ORDER MATTERS: "Alternate left side then right side, working from the two outer screws inward."
- LUBE YOUR RAILS: "Most linear rails arrive with shipping oil. To ensure smooth gliding motion and long service life, this oil needs to be removed and its rail carriage greased. We recommend EP2 or SCH220 (or similar) greases. We’ve attached a link to a video guide to get you started." the link and the QR code lead to https://voron.link/agu0nes

in the app: `xg-rail-screws`. the screws go in from the two outer ones inward, left then right.

## CAD vs manual

the lines of the parts tables (pp. 15 and 32) that the CAD does not match. every other line has the same count in the CAD and in the app:

| item | manual | CAD | in the app |
|---|---|---|---|
| M3x30 SHCS | 12 (p.15) | 16, eight per block | 16. the pages add up to 16 as well: per block two on p.20, two on p.21 and four on p.23 |
| M3 Roll-in T-Nut for 2020 Extrusion | 10 (p.32) | six under the rail in this chapter's subtree, four in the back slot in the subtrees of chapter 04 | six. see "four M3 T-nuts of the back slot" below |
| 8mm_bearing_adapter_2x | 2, optional | four: an LM8UU and an LM8LUU adapter in each block | none, see "not drawn" |
| mgn12_rail_guide_x2 | 2 | two, lying on the bed (`Bed Assembly (1):1`) | listed, not drawn |

- **variant:** the CAD holds the M3Sx16T blocks: the subtrees are `XZ Block - Left - 16T` and `XZ Block - Right - 16T`, the square nuts are `M3 Square Nut DIN 562`, and the parts are lettered "16T" and "M3S". the app draws them and says so in a tip.
- **linear bearings:** each block's `Rod Bearings` holds three alternatives in the same place: one `LM10LUU`, two `LM8UU` in `8mm_bearing_adapter_x2_LM8UU`, and one `LM8LUU` in `8mm_bearing_adapter_x2_LM8LUU`. the app draws the LM10LUU of the typical build and carries the manual's 8 mm tip.
- **LM8LUU count:** the tip on pp. 19 and 27 says to replace the 1x LM10LUU with 2x LM8LUU. the p.15 table asks for 2x LM8LUU for both blocks, and the CAD puts one LM8LUU (44 mm long, in a 55 mm seat) in each adapter. the tip is quoted as printed.
- **adapter file names:** the p.15 table says `8mm_bearing_adapter_2x`, the tips `8mm_bearing_adapter_2x_LM8UU`, the CAD `8mm_bearing_adapter_x2_LM8UU`.
- **four M3 T-nuts of the back slot:** p.34 inserts them here. in the CAD they belong to `Gantry Frame Bumper:1` (x = 277 and 293) and `Door Puller Anchor:1` (x = 93 and 113), which are chapter 04's. `xg-ext-back` names them in its text and says in a tip that they are drawn in the XZ Axis chapter.
- **M5 T-nuts and M5x8 BHCS:** the CAD files them under the XZ blocks, three of each per block. the T-nuts sit in the top, front and back slot of the extrusion, so the app makes them children of the extrusion and moves them in on pp. 33-34. the screws belong to the block half they pass through. the top screw sits on the seam of the two halves and is given to the block rear.
- **where the square nuts go in:** the slots open on the face where the two block halves meet. the nuts slide in from that face, toward the rear in the block rear and toward the front in the block front.
- **what the eight M3x30 SHCS of a block hold** (the manual shows where they enter, not where they end):
  - two enter the end clip from the side and end in the square nuts of the block rear (p.20, the nuts are drawn)
  - two more enter the end clip and end in the square nuts of the block front (p.23, view 3)
  - two pass through the block front and carry the F623 bearings (pp. 21-22). in the CAD their tips reach the two M3 hex nuts of the block rear
  - two enter the front face and end in the two heat set inserts of the block rear (p.23, view 2)
- **bearing stacks:** in the CAD the two stacks of a block sit at different depths, one against the block front and one toward the block rear, as the framed views on pp. 22 and 30 show. on the left block the stack on the lower screw is the one against the block front. on the right block it is the stack on the upper screw.
- **F623 flanges:** in the CAD the flanges of each pair face away from each other, as in the framed views. the step text says so.
- **one manual item, several CAD solids:** the MGN12H carriage is nine solids and one part. the table's "MGN12 Rail with carriage" is two parts in the app, `xg-rail` and `xg-carriage`, because later chapters mount the X carriage on the carriage. the carriage rides in with the rail.
- **rail position:** in the CAD the rail (x = 35 to 335) is centred on the extrusion (x = 10 to 360) and on its front face (z = 194 to 206 on 190 to 210), as the POSITIONING tip asks. the six screws are at x = 47.5, 97.5, 147.5, 222.5, 272.5 and 322.5: the first, third and fifth hole from each end.
- **bench:** in the CAD the gantry sits in its place on the printer. the app shows every step of this chapter off the printer. chapter 04 carries the gantry on: its roots are published as `assemblies.xGantry`.
- **p.36, right XZ block:** the page draws the extrusion alone sliding into the right block. by then the extrusion carries the left block (p.35), so in `xg-ext-right` the two slide in together.
- **p.34, view:** the page turns the extrusion so that LEFT stays on the left. the app looks from the back, so the left end is on the right.
- **views:** the app looks at each block half from the side the manual does. the right block's steps mirror the left block's.

## not drawn

- the 8 mm alternatives in each block (ten CAD solids): `LM8UU:1`, `LM8UU:2`, `8mm_bearing_adapter_x2_LM8UU`, `LM8LUU:1`, `8mm_bearing_adapter_x2_LM8LUU`. they share the place of the LM10LUU
- the four M3 roll-in T-nuts of the back slot (p.34). they are chapter 04's
- the two `mgn12_rail_guide_x2` (pp. 37-38), a printed tool. the CAD parks them on the bed, outside this chapter's subtrees. `xg-rail` lists them
- the piece of tape that holds the rail carriage (p.37). `xg-rail` lists it
- the grease for the rail (p.38)
