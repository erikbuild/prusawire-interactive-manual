# transcript: gantry deracking (manual p. 66)

source and conventions: see [01-frame.md](01-frame.md).

## p.66: gantry deracking

shows: text only, with a QR code beside the link. the page header reads "XZ AXIS" with the sub-heading "Gantry Deracking". the table of contents (p.3) lists Gantry Deracking as a chapter of its own.

hardware labels: none.

text:

- GANTRY DERACKING: "The gantry de-racking procedure is critical to ensure smooth motion in X and Z. The general idea is to loosen certain screws on the gantry, bump the bottom of the gantry against the X and Z motor joints to align, and tighten the screws."
- "The complete procedure can be found on the Prusawire Documentation Site: https://positron3d.github.io/Prusawire/hardware/gantry-deracking.html"

links: the link annotation of the PDF and the QR code, decoded from the page image, both lead to https://positron3d.github.io/Prusawire/hardware/gantry-deracking.html.

in the app: one step, `derack-gantry`. nothing moves. the X gantry and the two motor mounts are highlighted. the general idea is the step text, the first sentence is a warning, and the link is a tip.

## CAD vs manual

- **nothing to move:** the page installs nothing and the chapter has no CAD subtree. the step has no moving parts. it frames the parts the text names: the X gantry (the roots chapter 03 publishes as `assemblies.xGantry`) and the X and Z motor mounts of chapter 04.
- **which screws:** the page says "certain screws" and leaves the rest to the documentation site. the app names no screws.
- **"motor joints":** the page says to bump the gantry "against the X and Z motor joints". the app keeps the words and highlights the X and Z motor mounts, the parts under the two XZ blocks.

## not drawn

- the QR code. the app shows the link as text
- the steps of the complete procedure. they are on the documentation site, not in the manual
