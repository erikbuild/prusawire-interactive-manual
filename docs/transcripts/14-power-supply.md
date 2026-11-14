# transcript: power supply (manual p. 131)

source and conventions: see [01-frame.md](01-frame.md).

## p.131: power supply

shows: text, with a QR code beside the Prusa Black PSU link. below it three drawings of the printer seen from behind, each with a power supply (light blue) on the back of the frame. grey pills under them: Prusa Black PSU, Prusa Silver PSU, Meanwell PSU.

hardware labels: none.

text:

- POWER SUPPLY INSTALLATION: "The Power Supply (PSU) is a critical structural member of the Prusa i3 Frame Design. Installation will vary based on your chosen PSU. The BOM assumes hardware for the Prusa Black PSU."
- "Prusa Black PSU (easiest, most expensive): https://help.prusa3d.com/guide/2-frame-assembly_427481#428125 (Chapter 2, Steps 17 through 17)"
- "Prusa Silver PSU (not recommended): Visit the Mods directory on GitHub."
- "Meanwell LRS-350 / RSP-320 (more work, a little less expensive): Visit the Mods directory on GitHub."

tips: none.

in the app: one step, `psu-mount`. the four texts are notes, and a fifth note says what the CAD shows.

## CAD vs manual

the page has no parts table and names no hardware.

| in the CAD | instances | in the app |
|---|---|---|
| `Delta PMZ-24V240WDAL` with mains inlet, switch and wiring | 43 | part of "Prusa Black PSU" |
| `black_psu_cover_prusawire` | 1 | part of "Prusa Black PSU" |
| M3x10 SHCS that hold the cover on the PSU | 2 | part of "Prusa Black PSU" |
| `M3 Hex Nut Assembly`, printed body and M3 hex nut | 2 x 2 | 2 "Printable M3 T-nut" |
| M3x10 SHCS into the T-nuts | 2 | 2 "M3x10 SHCS" |
| M4x10 BHCS | 2 | 2 "M4x10 BHCS" |
| `black_psu_cover_voron` | 1 | left out |

- **which PSU:** the page covers three power supplies. the CAD has the Prusa Black PSU, so that is drawn
- **where:** in the CAD the PSU stands on the back of the right upright (right seen from the front), x = 322 to 371, z = 14 to 249, beside the rear right extrusion. the drawings on the page show the power supply on the back of the frame, at one upright, and do not name the side
- **hardware:** the CAD holds two printable M3 T-nuts in the outer slot of the rear right extrusion (y = 31 and y = 85), two M3x10 SHCS along x through the flange of the PSU into them, and two M4x10 BHCS from the front through the frame into the PSU (z = 91 and z = 208). the app draws them as parts. the step text does not mention them: a note titled "Shown here" lists them as what the CAD has
- **the cover:** the page does not install the cover, so `black_psu_cover_prusawire` and the two M3x10 SHCS that hold it on the PSU (y = 16 and y = 99) belong to the one part "Prusa Black PSU". the two M3x10 SHCS into the T-nuts lie inside the outline of the cover (heads at x = 325 to 328, the cover's outer wall at x = 353). in the app they start outside the PSU and pass through the cover
- **two covers:** `black_psu_cover_voron` and `black_psu_cover_prusawire` sit in the same place. the Prusawire cover is drawn
- **direction:** the page shows no motion. in the app the T-nuts go into the slot first, the PSU comes in from the right side, and the screws follow. the screws hang on the frame and the extrusion in the catalog, so they wait in place while the PSU comes in
- **the Mods link:** the page prints no address for "the Mods directory on GitHub". the two notes link to `https://github.com/Positron3D/Prusawire/tree/main/Mods`, the one Mods directory link in the PDF (p.122)
- **"Steps 17 through 17":** kept as the page prints it

## not drawn

- `black_psu_cover_voron`, a second cover in the place of `black_psu_cover_prusawire`
- the Prusa Silver PSU and the Meanwell PSU. they are not in the CAD
