# transcript: heatbed (manual p. 101)

source and conventions: see [01-frame.md](01-frame.md).

the table of contents lists "Heatbed" as its own chapter, on p.101. the page itself carries the orange heading "Y AXIS" with the italic sub-heading "Heatbed". the chapter has no title page and no parts table.

## p.101: heatbed

shows: text only, with a QR code beside each of the two links.

hardware labels: none.

text:

- HEATBED ASSEMBLY AND MOUNTING: "You likely already have an assembled Prusa MK52 heatbed (or other clone bed such as LDO Switchwire) if you’re attempting this build."
- "The MK3 style round bed spacers are fine to use, however, the Prusawire Team strongly recommends the upgrade to the MK4 style bed expansion joints. They are both easier to install/maintain as well as a better design."
- "However, for reference, you can refer to either of the Prusa heatbed assembly instructions for further guidance:"
- "Prusa MK3 Heatbed Assembly: https://help.prusa3d.com/guide/7-heatbed-psu-assembly_172872#172915 Reference Chapter 7, Steps 1 through 11 for Heatbed Assembly. Reference Chapter 7, Steps 12 through 16 for Heatbed Mounting to Y-Carriage."
- "Prusa MK4 Heatbed Assembly: https://help.prusa3d.com/guide/7-y-carriage-heatbed-assembly_707785#717626 Reference Chapter 7, Steps 2 through 11 for Heatbed Assembly. Reference Chapter 7, Steps 33 through 38 for Heatbed Mounting to Y-Carriage."

in the app: two steps, after the two things the page refers to.

| step | what it shows | references it carries |
|---|---|---|
| `bed-assembled` | the assembled heatbed on the bench: the bed with its cable cover and cable ends. nothing moves | heatbed assembly: MK3 steps 1 through 11, MK4 steps 2 through 11 |
| `bed-mount` | the expansion joints and the round spacer go onto the Y-carriage, the heatbed follows, then its screws and the steel sheet | heatbed mounting: MK3 steps 12 through 16, MK4 steps 33 through 38. the paragraph about spacers and expansion joints |

## CAD vs manual

- **which chapter draws what:** `Y Axis:1/Bed Assembly (1):1/Bed Assembly:1` holds the Y-carriage and the heatbed together. chapter 07 draws the heatbed, its cable cover and cable ends, the expansion joints, the round spacer, the bed screws and the steel sheet. the Y-carriage, its bearings and clips and the tensioner are chapter 06, and the ADXL mount is chapter 17.
- **the heatbed:** the CAD has a `Prusa MK52 Bed`. the clone beds the page mentions are not in the CAD.
- **spacers and expansion joints:** the CAD has eight `Prusa Bed Expansion Joint v3`, the MK4 style the page recommends, at the four corners and the middle of each side of the Y-carriage, and one round spacer (`Bushing 3.1x6x8mm`), the MK3 style, at the centre of the bed. the page says nothing about mixing the two.
- **how the bed is held, in the CAD:** each expansion joint is a hollow piece. an M3x6 BHCS sits inside it, head up, and goes down through its floor into the Y-carriage. an M3x4 FHCS goes down through the heatbed into the top of each joint. at the centre an M3x16 FHCS goes down through the heatbed and the round spacer into the carriage. the page describes none of this and points to the Prusa guides.
- **order in the app:** the joints, with their screws inside, and the spacer go onto the carriage first, the heatbed follows, then the nine screws from above, then the steel sheet. the order comes from the CAD, where each joint's M3x6 BHCS lies inside the joint, under the heatbed. the manual gives no order. the step text says only "Mount the heatbed on the Y-carriage."
- **chapter 06 pages draw the joints earlier:** pp. 94, 95, 98 and 99 show expansion joints on the Y-carriage before the heatbed. the app adds them here.
- **hardware that comes with the heatbed:** the builder brings the heatbed assembled, and no Prusawire parts table lists its hardware. it is drawn as grouped parts, so it stays out of the hardware counts:

| part in the app | CAD solids |
|---|---|
| Bed expansion joint (8 parts) | one `Prusa Expansion Joint` and its `M3x6 BHCS` each |
| Round bed spacer | `Bushing 3.1x6x8mm` |
| Heatbed screws | 8 `M3x4 FHCS`, 1 `M3x16 FHCS` |
| Cable cover screws | 3 `M3x8 BHCS`, 3 `M3 Hex Nut` |
| Heatbed power cable | 2 `Ring Terminal` (two terminal bodies and two wire stubs each), 2 `M3x10 BHCS`, 2 `M3 Nyloc Nut` |

- **two cable cover bottoms:** the CAD holds `heatbed_cable_cover_bottom_2mm_nylon` and `heatbed_cable_cover_bottom_3mm_nylon` in the same place. they differ visibly in one round hole beside a nut pocket, by the file names the hole for the nylon filament. the manual does not say which one the typical build uses. the 3 mm one is drawn, on the assumption that the MK3 heatbed cable the typical build re-uses has a 3 mm nylon filament.
- **cable cover parts are printed parts:** `heatbed_cable_cover_bottom_*` and `bed_cable_cover_top` are drawn as printed parts in the primary colour. the page does not name them.
- **two nuts outside the bed assembly:** the two nylon lock nuts of the power terminals (`M3 Nyloc Nut:7` and `:8`) sit one level up in the CAD tree, under `Bed Assembly (1):1`. they are part of "Heatbed power cable".
- **steel sheet:** the CAD has a `Prusa Textured PEI Sheet`, 41 solids: the sheet and the flat marks printed on it. the page does not mention a sheet. the app puts it on the heatbed at the end of `bed-mount`, and names it in a tip ("As drawn here") with the joints and the spacer.
- **where the cable cover sits:** at the back left corner of the heatbed, behind the upright frame when the bed stands in its CAD position.

## not drawn

in the manual and not in the CAD:

- the LDO Switchwire clone bed
- a full set of MK3 style round bed spacers

in the CAD and left out:

| CAD item | instances | reason |
|---|---|---|
| `Bed Assembly:1/heatbed_cable_cover_bottom_2mm_nylon` | 1 | the second cover bottom in the same place, see above |
| `Bed Assembly (1):1/ADXL_Assembly:1` | 7 | chapter 17. it holds a ninth `Prusa Expansion Joint` at the place of the front left one |

the other items left out of `Y Axis:1` are listed in [06-y-axis.md](06-y-axis.md).
