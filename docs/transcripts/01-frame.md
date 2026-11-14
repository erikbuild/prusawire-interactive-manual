# transcript: frame (manual pp. 10-11)

source: `Prusawire_2026.R1_Assembly_Manual.pdf` (Positron3D/Prusawire, GPL-3.0, "Updated 2026-07-28"). quoted text is verbatim from the PDF's text layer, with line wraps joined. the illustrations are described from 1400 px page renders.

conventions in the manual, for every chapter:

- orange heading, top left: the section, with the sub-section in italics under it
- blue pill: a hardware or part label
- light-blue fill: the parts added on the page
- grey pill: a part named for orientation, not added on the page
- framed drawing: the result of the step
- a "Parts Required" or "Category / Component / Quantity" table opens most sections

every page carries its page number twice at the bottom. these are omitted in the transcripts.

skipped: **p.10** is the chapter title page ("FRAME").

## p.11: frame

shows: text only, with a QR code beside each of the two links.

hardware labels: none.

text:

- FRAME ASSEMBLY: "You likely already have a bare, assembled Prusa i3 Frame if you’re attempting this build. However, for reference, you can refer to the Prusa MK4, Prusa MK3, and/or Bear Frame assembly guides for frame assembly information:"
- "Prusa MK4 Frame: https://help.prusa3d.com/guide/2-frame-assembly_707740#708424 Reference Chapter 2, Steps 1 through 11."
- "Prusa MK3 Frame: https://help.prusa3d.com/guide/2a-y-axis-assembly_406654 Reference Chapter 2, Steps 1 through 10."
- "Make sure the frame is square and securely fastened together."

in the app: one step, `frame-assembled`. the frame stands still, the two links are tips.

## CAD vs manual

- **the MK3 link:** the page prints `https://help.prusa3d.com/guide/2a-y-axis-assembly_406654`, and the link behind that text goes to `...#406662`. the app uses the link's target.
- **which frame:** the manual covers MK3 and MK4 frames. the CAD holds the MK4 frame (`Prusa MK4 Frame v6`), so that is what is drawn.
- **frame parts:** the CAD frame is the upright frame, a front plate, a rear plate, two 205 mm and two 120 mm 3030 extrusions and 32 M5x16 BHCS. the manual names none of them.
- **frame screws:** the 32 M5x16 BHCS are drawn as one part, "Frame screws". they come with the frame, and as single parts they would add 32 screws to the hardware counts that no Prusawire parts list asks for.
- **axes:** millimetres, Z up. the upright frame stands in the plane y = 0, front is y < 0 (front plate at y = -215), back is y > 0 (rear plate at y = 121). left is x = 0 and right is x = 370, seen from the front.

## not drawn

- the Bear frame the page mentions. the CAD has no Bear frame
