# transcript: xz belts (manual p. 116)

source and conventions: see [01-frame.md](01-frame.md).

## p.116: xz axis, xz-belts

the page header reads "XZ AXIS" with "XZ-Belts" in italics under it. the manual's contents list the page as the chapter "XZ Belts".

shows: text only, with a QR code beside the link.

hardware labels: none.

text:

- XZ-BELT INSTALLATION AND TENSIONING: "The X-Belt and Z-Belt must be installed and tensioned properly to ensure smooth and accurate gantry motion."
- "Extra belt length has been specified in the BOM; it is expected to have some leftover belt afterwards."
- "Match your belt lengths exactly prior to starting this procedure."
- "DO NOT cut your belt until you certain you have done it correctly. It is okay to leave a little extra length hanging out of the tensioner until final assembly and validation." ("DO NOT cut your belt" is in bold)
- "The complete procedure can be found on the Prusawire Documentation Site: https://prusawire.positron3d.com/hardware/xz-belt.html"
- "You will require both of the apex clips [a]_belt_clip_x2.stl (1 set of 2 parts)."

in the app: two steps. `belt-xz` shows the two belts in place, with the text and the link. `belt-clips` moves the belt clips in at the X carriage. the routing and the tensioning are not described in the app: both steps point to p.116 and to the linked procedure.

## CAD vs manual

- **the belts in the CAD:** `16T_Toothed:1` holds ten belt solids in two groups of five. each group is one long solid that runs around the whole XZ loop (x = 4 to 366, z = 23 to 369) and four short solids at one XZ block. the front group lies at y = -31 to -25, the rear group at y = -22 to -16. each group is drawn as one part
- **which belt is which:** the manual names an X-Belt and a Z-Belt and does not say which is in front. in the CAD the teeth of the X motor's pulley lie at y = -32 to -25 and those of the Z motor's pulley at y = -22 to -15. so the front belt is the one on the X motor and is named "X-belt", and the rear belt is named "Z-belt"
- **how the belts come in:** a belt is threaded through the printer, and no straight path leads to its place. in `belt-xz` the two belts appear where they are (a move of zero length). a tip in the step says that the drawing does not show the routing or the tensioning
- **the clips:** p.116 names one set of two clips, `[a]_belt_clip_x2.stl`. the CAD has four clips at the belt ends on the X carriage:

| CAD name | count | where | in the app |
|---|---|---|---|
| `[a]_belt_clip_x4` | 2 | in the two square windows of the arm of x_carriage_left (x = 158 to 171), one per belt | "Belt clip", accent |
| `X Carriage_belt_clip_x2` (in `X Belt Tension Block Assembly`) | 2 | one in each belt tensioner retainer (x = 185 to 198) | "X carriage belt clip", primary |

  the linked procedure (read on 2026-11-09) lists 2 `[a]_belt_clip` for the left side of the carriage and 2 `belt_clip`, one per belt tensioner. the project's STL folder `STLs/X_Gantry` has `[a]_belt_clip_x2.stl` and `belt_clip_x2.stl`. both agree with the CAD, so all four are drawn. `belt-clips` carries the manual's sentence as a tip, and a second tip that says four clips are drawn
- **why the clips are in this chapter:** the four clips are in the CAD subtree of the X carriage (chapter 09), but no page of chapter 09 installs them. p.116 is the page that names them
- **how the clips come in:** the two clips of x_carriage_left move in from the left, through the square windows, and the two of the retainers from the right, through the square windows of x_carriage_right. the direction follows from the CAD: each clip lies along x, in line with a square window, right under its belt. the order (retainer side first) follows the linked procedure. the manual page shows neither
- **two steps for one page:** the belts span the whole printer and the clips are 12 mm long. one step would frame the whole printer and the clips would not be seen, so the clips have a step of their own, also on p.116

## not drawn

- `BeltPath:1` in `16T_Toothed:1`. it is a construction body (2 x 6 x 1 mm, at the X carriage), not a part
- the routing and the tensioning of the belts. the CAD shows the belts in their final place only
