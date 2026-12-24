# the whole model

what the CAD holds, what the app draws of it, and what is left out. the per-chapter detail is in the transcripts beside this file. sources are pinned in [CREDITS.md](../../CREDITS.md).

## geometry

- `Prusawire 2026.R1_Modeled_Belts.step` is the manual's "typical" build (p.8): MK4 frame, Einsy RAMbo, Prusa Black PSU, MK3-style LCD, SuperPINDA, NiteHawk-SB and Stealthburner, 16T pulleys, Prusa-style M3 square nuts, 10 mm Z rods
- 1,600 unique solids are placed 2,790 times. `tools/step/convert_ocp.py` reads the assembly tree with native OpenCascade (XCAF), meshes each solid once and records every placement
- axes: millimetres, Z up. the upright frame stands in the plane y = 0. front is y < 0, back is y > 0. seen from the front, left is x = 0 and right is x = 370
- the product tree follows the manual's chapters, so each chapter picks from its own subtrees. the table is in [writing-a-chapter.md](../writing-a-chapter.md)

## what is drawn

2,589 of the 2,790 placed solids in 193 steps: 2,587 as the 501 parts of the printer, and the two pulley alignment tools as temporary parts of the three pulley steps.

- hardware meshes and bought-in assemblies (circuit boards, the power supply, the display, the toolhead, the spools) are simplified at build time, within 0.05 mm of the CAD. the frame, the extrusions and the printed parts keep full detail
- bought-in assemblies the CAD models down to the component are one part each: the Einsy RAMbo is 653 solids, the Raspberry Pi 109
- the two pulley alignment tools (`BA_Pulley_Align_Tool_XZ_Axis`, `BA_Pulley_Align_Tool_Y_Axis`) lie on the bed in the CAD. the pulley steps draw them standing on the motor, each with an M3x30 SHCS borrowed from the X or Z motor: six temporary parts, shown in their step only. this is the one place where a solid is drawn somewhere the CAD does not have it. the measurements are in [04-xz-axis.md](04-xz-axis.md)

## what is left out, and why

201 placed solids.

| solids | what | why |
|---|---|---|
| 166 | `Raspberry PI Zero W` in the pocket of the Einsy base | no page shows, labels or lists it |
| 10 | LM8UU and LM8LUU bearings with their printed adapters, five per XZ block | the 8 mm alternatives, stacked in the place of the LM10LUU |
| 6 | `[a]_heat_set_practice` and its five inserts | a prop lying on the bed |
| 4 | a second M3x20 SHCS in each rubber foot | the CAD places two on the same axis, 2 mm apart |
| 3 | three of the four `Z_Upper_Idlers` | all four frame and rod variants are stacked in one place. the "R1 D10mm MK4" one is drawn |
| 2 | `mgn12_rail_guide_x2` | printed tools, parked on the bed. listed with the step that uses them |
| 2 | `BeltPath` under each belt assembly | construction bodies |
| 1 | `LDO-42STH40-1684AC` at the Y motor | a second motor body in the same place |
| 1 | `Prusa MK4 Y Carriage` | a second Y-carriage in the same place. the MK3 one is drawn |
| 1 | `heatbed_cable_cover_bottom_2mm_nylon` | a variant in the same place. the 3 mm one is drawn |
| 1 | a second expansion joint inside the ADXL mount | a copy of the heatbed's front left joint |
| 1 | `black_psu_cover_voron` | a second cover in the same place |
| 1 | `deck_panel_rear_right_silverpsu-meanwellpsu` | the variant for other power supplies |
| 1 | `[a]_lcd_knob_mk3_tri_wing` | a second knob in the same place |
| 1 | `Banana` | for scale |

## not in the CAD

the CAD has no wires. the layout and wiring steps of the Electronics chapter, belt routing and tensioning, and gantry deracking are steps without motion: they highlight the parts involved and point to the manual page or the linked procedure.
