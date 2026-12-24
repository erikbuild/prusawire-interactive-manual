# findings in the assembly manual

places where the Prusawire 2026.R1 assembly manual ("updated 2026-07-28") disagrees with itself or with the CAD, and questions only the manual's author can answer. found while writing the chapters. each chapter's transcript in [transcripts/](transcripts/) holds the detail under "CAD vs manual". the app's current choice is stated, so an answer either confirms it or names the step to change.

## likely errors in the manual

| page | the page says | the pages and the CAD say | the app shows |
|---|---|---|---|
| 12 | parts table: M3x16 SHCS, "M3x20 will also work" | p.13 label and CAD: M3x20 SHCS | M3x20 SHCS, the table's wording as a tip |
| 15 | parts table: M3x30 SHCS, 12 | pp.20, 21, 23 use 8 per block, and the CAD has 16 | 16 |
| 19, 27 | "replace the 1x LM10LUU with 2x LM8LUU" | the p.15 table lists 2 LM8LUU in total, and the CAD has one 44 mm LM8LUU per block | the tip as printed |
| 15 | adapter file `8mm_bearing_adapter_2x` | the CAD names it `8mm_bearing_adapter_x2_...` | the manual's name in the tip |
| 42, 53, 55 | file name patterns: `motor_mounts_{rod-diameter}_{rod-length}_{gearing}` (p.42), `x_motor_mount_{diameter}_{length}_{gearing}` (p.53). `[a]_x_idler_block_{diameter}` (p.53), `[a]_idler_block_{rod_diameter}_diameter__{frame-type}_frame` (p.55) | two patterns for the same files. the p.42 example is a 20T mount beside a 16T drawing | each tip as printed |
| 51 | "Prusa Frame + Z Motor Mount A" | every other page says "X Motor Mount" and "Z Motor Mount" | "Z motor mount" |
| 53 | "the follow parts" | "the following parts" | "the following parts" |
| 57, 59 | the same tip is titled LIGHT BAR MOUNT on p.57 and LIGHTING MOUNT on p.59 | | each title as printed |
| 69, 70 | `pulley_alignment_jig` is listed twice, and p.70 calls it Align_Tool_Y_Axis | one tool | one "Y alignment tool" |
| 69, 70 | p.70 uses an M3x30 SHCS | the p.69 table lists none | one M3x30 SHCS drawn for the step |
| 71 | "Your X and Z motor mount may have different embossed text", on the Y motor page | probably "Y motor mount" | as printed |
| 88 | label `y_rod_holder_back_left` | p.87 and the table: `rear` | parts "Y rod holder rear left/right", sections "Back Left/Right" |
| 91 | "Reference Chapter 7, Steps 12 through 11" | the step range runs backwards | as printed |
| 93 | parts table: sub-assembly "Prusa Frame" | pp.94-97 work on the Y-carriage | the Y-carriage |
| 103 | parts table has no M3x16 SHCS, and names `door_puller_idler` | p.105 labels three M3x16 SHCS, the CAD has three. pp.104-105 and the CAD say `door_puller_idler_bracket` | three M3x16 SHCS, "Door puller idler bracket" |
| 110 | parts table: M3 Hex Nut, 3. sub-assembly "Prusa Frame" | the CAD has two hex nuts: the top pocket that p.112 draws a nut in is empty. the parts go onto the MGN12H carriage | two nuts drawn, the third listed as not drawn, the text says three |
| 115 | the tip says "[a]_belt_tensioner parts" | the table and p.114 say `[a]_belt_tensioner_retainers` | "belt tensioner retainers" |
| 116 | names one set of belt clips, `[a]_belt_clip_x2.stl` | the CAD has four clips: two `[a]_belt_clip_x4` in x_carriage_left and two `X Carriage_belt_clip_x2` in the retainers | all four |
| 116, 117 | "until you certain", "an left as an exercise" | typos | kept as printed in the tips |
| 119 | parts table: `superpinda_bracket`, no SuperPINDA, sub-assembly "Stealthburner on X-Carriage" | p.120 and the CAD say `superpinda_mount`. p.121 labels the probe. pp.120-121 draw the carriage without the toolhead | "SuperPINDA mount", the probe drawn, the toolhead hidden for those steps |
| 116, 118-121 | page headers "XZ AXIS / XZ-Belts" and "X CARRIAGE / SuperPINDA Mount" | the contents list XZ Belts and SuperPINDA as chapters of their own | chapters "XZ Belts" and "SuperPINDA" |
| 123 | parts table lists `carriage_block` | no page of the chapter shows it | not drawn in this chapter |
| 132-134 | the base is `mcu_box_einsy` (p.132), `mcu_base_einsey` (p.133 table) and `mcu_base_einsy` (p.134 label) | the CAD says `mcu_base_einsy` | "MCU base Einsy" |
| 133 | "[see note ahead]" on the base's table line | pp.134-138 have no such note | no note |
| 133, 136 | M3x10 SHCS for the four board screws | the CAD has M3x8 SHCS there | "M3x10 SHCS", with a part note "M3x8 SHCS in the CAD" |
| 139 | parts table: M3x12 SHCS, 6. no `wago_mount`, no Daygreen converter. `nitehawk_sb_bracket`. sub-heading "Control Board" | pp.140-143 each show two M3x12 SHCS and the CAD has eight. p.142 shows the mount, p.141 the converter. p.143 and the CAD say `nitehawk_sb_usb_bracket` | eight M3x12 SHCS, the mount and the converter drawn |
| 153 | file `..._silverpsu_meanwellpsu` | the CAD names it `..._silverpsu-meanwellpsu` | the manual's name in the tip |
| 157 | parts table: M3x20 SHCS, 1 | p.159 label and CAD: M3x30 SHCS | M3x30 SHCS, the table's wording as a tip |
| 101 | page header "Y AXIS / Heatbed" | the contents list Heatbed as its own chapter | chapter "Heatbed" |

## the CAD holds two variants in one place

| where | variants | the app draws | why |
|---|---|---|---|
| Y-carriage | `Prusa MK3 Y Carriage` and `Prusa MK4 Y Carriage`, 0.5 mm apart | MK3 | the clips, nuts, tensioner and expansion joints sit exactly on the MK3 one. pp.92-99 draw the MK4 outline, p.67 the MK3 one |
| Y motor | 38 mm and 40 mm bodies | `LDO-42STH38-1684MAC` | its shaft ends inside the pulley, as on pp.68 and 70 |
| heatbed cable cover bottom | 2 mm and 3 mm nylon | 3 mm | a guess. the manual does not say which is typical |
| XZ block bearings | LM10LUU, and the LM8UU and LM8LUU alternatives with their adapters | LM10LUU | the manual's typical build |
| rear deck panel, right half | `deltablackpsu` and `silverpsu-meanwellpsu` | `deltablackpsu` | the CAD's power supply is the Prusa Black PSU |
| LCD knob | `[a]_lcd_knob_mk3` and `[a]_lcd_knob_mk3_tri_wing` | `[a]_lcd_knob_mk3` | the one the manual names |
| PSU cover | `black_psu_cover_prusawire` and `black_psu_cover_voron` | `black_psu_cover_prusawire` | the Prusawire part. the manual names neither |
| rubber feet | two M3x20 SHCS per foot, 2 mm apart | one per foot | the manual shows one |

## questions

### x gantry (pp. 14-38)

- when are the two bearing screws of an XZ block tightened into the hex nuts of the block rear? p.23 does not show it
- p.35 says the M5x8 BHCS are "Loosely installed", p.36 does not. are the right-hand ones also left loose?
- p.34 inserts four M3 roll-in T-nuts into the back slot. the app draws them later, with the gantry bumper and the door puller anchor they hold (pp.61-65), because that is where the CAD files them. acceptable?

### xz axis (pp. 39-66)

- pp.43 and 49: is the M3x30 SHCS that temporarily holds the alignment tool one of the four in the p.40 table? the app assumes yes
- pp.58 and 60: does the M3x35 SHCS thread into the frame? the page highlights the hole in the idler block, and in the CAD the screw reaches 5 mm into the frame
- p.54 shows the gantry on the rods and no direction. the app lowers it over the rod tops. right?
- the CAD's MK4 idler blocks stand 0.9 mm clear of the top edge of the CAD's frame. intended?
- the CAD stacks all four Z idler block variants in one place under one name. the app draws the one lettered "R1 D10mm MK4", like the single X block
- each pulley step has a tip that describes the drawing: "The arrow beside the X (Z) on the tool points at the notch." it is not in the manual's text. keep or drop?
- pp. 43, 49 and 70 put the alignment tool on before the pulley. in the CAD the pulley's flanges are 13.9 mm wide and the tool's lip leaves 12.6 mm, so the pulley cannot pass the lip going straight down the shaft. is the tool meant to go on loosely, or after the pulley?
- seen from the end of the shaft with the connector down, pp. 49 and 70 draw the tool on the upper left screw hole. does it matter which of the four holes is used? the app uses the upper right one on the Z motor, so that the Z mark shows

### y axis and heatbed (pp. 67-101)

- which Y-carriage should the app draw, MK3 (as now) or MK4 (as pp.92-99 draw it)?
- which heatbed cable cover bottom is the typical one, 2 mm or 3 mm nylon?
- the CAD puts two `[a]_belt_clip_x4` in the Y tensioner. no page of the chapter names them. the app moves them in with the belt (p.100) and the text does not mention them. should p.100 name them?
- the CAD's `Front_Y_Tensioner` is the half toward the back of the printer. is the front/rear naming intended?
- p.101 gives no order for mounting the heatbed. the app shows expansion joints and centre spacer, heatbed, screws, steel sheet. acceptable, and should the step mention the sheet?
- pp.94, 95, 98 and 99 draw the expansion joints on the carriage already. the app adds them with the heatbed

### door puller (pp. 102-108)

- p.108 draws the cord as a blue line with no text. the app says it runs up over the two F623 bearings of the idler and down to the door puller anchor on the gantry. is that right, and where does its loop attach?
- the app says "The flanges of the bearings face outward", from the drawing and the CAD. wanted?

### x carriage, belts, toolhead and probe (pp. 109-121)

- p.110 lists three M3 hex nuts and p.112 draws one in the top pocket, which is empty in the CAD. is the third nut right?
- p.113: what are the two M3x12 SHCS for? in the CAD they stand 3 mm proud, as the tip asks, with their heads inside the outline of the toolhead's rear part
- no page shows the two carriage halves being joined. the app moves the left half onto the right one, then the screws
- p.116 does not say which belt is which. the app calls the front one, on the X motor's pulley, the X-belt, and the rear one the Z-belt
- p.116: the order and direction of the belt clips come from the CAD and the linked procedure, not the page. should the page name the second pair of clips?
- p.117: "Mount it on the X carriage." comes from the picture only. in the CAD the toolhead is held by two M3x10 at the top and two M3x50 at the bottom, into the four front inserts of the carriage. should the step name them?
- p.121 does not show how the probe gets into the ring. the app lowers it from above

### front grill and screen (pp. 122-130)

- p.126 does not show how the LCD goes onto the supports (slid in or clipped on). the app moves it straight on

### power supply (p. 131)

- does the builder fit `black_psu_cover_prusawire` and its two M3x10 SHCS? the app treats the cover as part of the power supply
- the CAD mounts the PSU with two printable M3 T-nuts, two M3x10 SHCS and two M4x10 BHCS that the page does not name. the app draws them and lists them in a note titled "Shown here". acceptable?
- the notes for the Silver and Meanwell power supplies link to the Mods directory on GitHub, the only Mods link in the PDF. acceptable?

### electronics (pp. 132-146)

- the CAD has a `Raspberry PI Zero W` in the pocket in the back wall of the Einsy base, behind the board. no page shows, labels or lists it, so it is not drawn. is it meant to be installed?
- is the cover really fitted (p.138) before the wiring (pp.144-146), and the cable clip (p.137) before the heatbed cable is run? the app follows the page order
- p.144: how are the four WAGOs shared between GND and 24VDC?
- p.146: are there quantities for zip ties, textile sleeve and nylon support? the steps list none because the manual gives none
- p.142 shows the WAGOs in place only. the app presses them into the mount from the open underside of the pockets. right?
- pp.134-143 have labels only, so the step sentences there are written from the pictures

### panels (pp. 147-156)

- with the Y rods in place the front deck panel has to go in under them. is there a preferred way to say this? the app lowers the panel 10 mm

### accessories (pp. 157-160)

- the ADXL mount's opening holds the expansion joint on all sides but a 6.5 mm gap, and the joint is 9.9 mm wide. how is the mount fitted with the heatbed already on? the app shows the mount in place and no motion, because any straight path passes through the joint
- is the badge printed in the primary or the accent colour? it is primary now
- p.160 shows two spools. the app hangs one on each arm in a step of its own. wanted, or should the spools be left out?

### next steps (p. 161)

- the "Behind The Scenes" link goes to `https://www.youtube.com/watch?v=dQw4w9WgXcQ`. the app keeps it as the page has it. keep?
