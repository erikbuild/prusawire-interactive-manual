# transcript: superpinda (manual pp. 118-121)

source and conventions: see [01-frame.md](01-frame.md).

the page headers of pp. 118-121 read "X CARRIAGE" with "SuperPINDA Mount" in italics under it. the manual's contents list the pages as the chapter "SuperPINDA". in the app the chapter is "SuperPINDA" and the section "SuperPINDA Mount".

## p.118: x carriage, superpinda mount

shows: a colour rendering of the right side of the toolhead, seen from the front right: the SuperPINDA, white with a threaded body, standing in the ring of a black mount, its wire leading up. under it the text, with a QR code.

hardware labels: none.

text:

- SUPERPINDA: "If re-using a Prusa SuperPINDA for bed mesh leveling, utilize the included toolhead mount. Configuration files assume this mounting positioning for bed meshing."
- "The SuperPINDA should be set so the probe is exactly 1.5mm from the build plate. A printed spacer can be used to set this more easily." the words "A printed spacer" are a link to https://www.printables.com/model/57192-super-pinda-spinda-spinda-height-adjustment-tool-m

in the app: no step of its own. the first paragraph is a tip on `pinda-insert`, the second a tip with the link on `pinda-clamp-screw`.

## p.119: x carriage, superpinda mount

shows: a parts table only.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Stealthburner on X-Carriage | 1 |
| Printed Part | superpinda_bracket | 1 |
| Hardware | M3 Heat Set Insert | 1 |
| Hardware | M3x10 SHCS | 3 |

in the app: no step of its own. the page is cited by `pinda-insert`. the cross-check is under "CAD vs manual".

## p.120: x carriage, superpinda mount

shows: two views.

- left: the mount alone (grey pill: superpinda_mount): a flat plate with two holes, an arm, and a split ring at its end. an M3 heat set insert (light blue) in front of a hole in the block beside the ring
- right: the mount (light blue) on the right side of the X carriage (grey pill: X Carriage Assembly), its ring at the bottom. the X carriage is drawn alone, without the toolhead and without the gantry

hardware labels: M3 Heat Set Insert.

tips: none.

in the app: `pinda-insert` (left), `pinda-mount` (right).

## p.121: x carriage, superpinda mount

shows: three views of the mount on the X carriage, again without the toolhead.

- left: two M3x10 SHCS (light blue) pointing at the two holes of the mount's plate
- top right: the mount seen from its outer side, with the SuperPINDA (light blue) standing in the ring, its wire up
- bottom right: the same view with one M3x10 SHCS (light blue) pointing at the hole in the clamp of the ring

hardware labels: M3x10 SHCS (twice), SuperPINDA.

tips: none.

in the app: `pinda-mount-screws` (left), `pinda-probe` (top right), `pinda-clamp-screw` (bottom right).

## CAD vs manual

parts table against the app:

| p.119 line | quantity | in the app | match |
|---|---|---|---|
| Stealthburner on X-Carriage | 1 | the X carriage of chapter 09 with the toolhead of chapter 11 | yes |
| superpinda_bracket | 1 | 1 "SuperPINDA mount" | yes, the name differs (below) |
| M3 Heat Set Insert | 1 | 1 | yes |
| M3x10 SHCS | 3 | 3 | yes |
| (not listed) | | 1 "SuperPINDA" | no (below) |

- **name of the printed part:** the table says `superpinda_bracket`. the p.120 label and the CAD say `superpinda_mount`. the app uses "SuperPINDA mount"
- **the SuperPINDA:** the table does not list the probe. p.121 labels it and the CAD has it (`SuperPINDA v1:1`, three solids). the app draws it as one part
- **the two heat set inserts in the X carriage:** the two M3x10 SHCS of the plate end in the two heat set inserts in the right side of x_carriage_right. those inserts are in the parts table of the X carriage (p.110) and are installed on p.112, in chapter 09
- **the mount is two solids:** `superpinda_mount:4` is the mount and a second solid, 5 mm high, right under the ring (z = 148 to 154). the drawings on pp. 120-121 show the ring with this lower part. both solids are drawn as one part
- **where the insert and the clamp screw sit:** the clamp screw and the heat set insert lie on one horizontal axis, 25 degrees off the x axis. the head of the M3x10 SHCS is at the rear right of the ring. the insert is at the other end, in the face of the mount that looks toward the X carriage. `pinda-insert` brings the insert in from that side, which agrees with the p.120 drawing, and `pinda-clamp-screw` brings the screw in from its head end, along the same axis
- **where the mount sits:** on the right side of x_carriage_right (x = 203), with the ring in front of the carriage and to the right of the toolhead (x = 216 to 224, y = -104 to -96). the two M3x10 SHCS of the plate come in from the right, along x
- **the toolhead is hidden:** the table asks for the "Stealthburner on X-Carriage", but pp. 120-121 draw the X carriage without the toolhead. the four steps on the printer (`pinda-mount` to `pinda-clamp-screw`) hide the toolhead the same way. they do show the gantry, which the pages leave out
- **putting the probe in:** p.121 draws the SuperPINDA in the ring and does not show how it gets there. `pinda-probe` lowers it into the ring from above, wire up
- **probe height:** the 1.5 mm between the probe and the build plate (p.118) is set by hand. the app draws the probe where the CAD has it and carries the sentence as a tip on the step that clamps the probe

## not drawn

- the printed spacer of p.118. it is not in the CAD
- the wire of the SuperPINDA beyond the short piece that is part of the CAD probe
