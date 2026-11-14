# transcript: electronics (manual pp. 132-146)

source and conventions: see [01-frame.md](01-frame.md).

the orange page header is "ELECTRONICS" on every page. the italic sub-heading under it is the section: "Control Board" (pp.132-139), "Raspberry Pi Mount" (p.140), "24V to 5V Buck Mount" (p.141), "Wago Mount" (p.142), "Toolhead Board Breakout Mount" (p.143), "General Layout" with "POWER" or "DATA" on a third line (pp.144-145), "Heatbed and Toolhead Wiring" (p.146). the chapter has no title page.

pp.134-143 carry no text besides the labels, and no tips.

## p.132: control board

shows: a colour render of the closed control board housing on the back of the frame's left upright, seen from the left. the cover with three rows of vent slots and three screws, the round heatbed cable clip at its lower left, the upright on the right, the rear left extrusion and the rear plate behind.

hardware labels: none.

text:

- CONTROL BOARD OPTIONS: "We demonstrate installation and usage of the Prusa Einsy RAMbo and housing. If re-using a MK2/MK3 RAMbo, discard the original housing. The BTT SKR Mini E3 is an excellent (cheaper and more powerful) option as well. Housing assembly for both is similar."
- "Einsy RAMbo: mcu_box_einsy.stl and mcu_cover_einsy.stl"
- "BTT SKR Mini E3: mcu_box_skr_mini_e3.stl and mcu_cover_skr_mini_e3.stl"

in the app: two tips on `elec-base-inserts-back`.

## p.133: control board

shows: a parts table only.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | mcu_base_einsey [see note ahead] | 1 |
| Printed Part | heatbed_cable_clip | 1 |
| Printed Part | mcu_cover_einsy | 1 |
| Electronics | Einsy RAMbo [or SKR Mini] | 1 |
| Hardware | M3 Heat Set Insert | 9 |
| Hardware | Printable_M3_T_Nuts (printed part + M3 Hex Nut) | 2 |
| Hardware | M3x8 SHCS | 1 |
| Hardware | M3x12 SHCS | 2 |
| Hardware | M3x10 SHCS | 6 |
| Hardware | M3x20 SHCS | 3 |

in the app: no step of its own. the cross-check is under "CAD vs manual".

## p.134: control board

shows: two views of the mcu_base_einsy alone.

- left: the back of the base, the wall with the vent slots and a tall rounded outline. four M3 heat set inserts (light blue), one in front of the hole at each corner
- right: the open side of the base. five M3 heat set inserts (light blue): two in front of the bosses on the right edge, three at the lower left corner, one in a boss and two in the seat of the cable clip

hardware labels: mcu_base_einsy (grey), M3 Heat Set Insert (twice).

in the app: `elec-base-inserts-back` (left), `elec-base-inserts-open` (right).

## p.135: control board

shows: two views of the back left of the frame.

- left: the rear left extrusion between the rear plate and the upright, seen from the back left, with Y axis parts above it. two printed T-nuts (light blue) in the slot on its outer side
- right: the base on the frame, seen from the left: its back wall on the extrusion, its right edge on the upright. two M3x12 SHCS (light blue) in front of the two slotted tabs at the bottom of the base. one M3x8 SHCS (light blue) inside the base at mid height, pointing through a notch in the base's right wall at the upright

hardware labels: Frame (Back Left) (grey), M3 Printed Roll-in T-Nut for 3030 Extrusion, M3x8 SHCS, M3x12 SHCS.

in the app: `elec-base-tnuts` (left), `elec-base-place` and `elec-base-fasten` (right).

## p.136: control board

shows: two views into the open base, straight from the left.

- left: the Einsy RAMbo (light blue) in the base, its USB socket at the top
- right: four M3x10 SHCS (light blue), one at each corner of the board

hardware labels: Einsy RAMbo, M3x10 SHCS (twice).

in the app: `elec-einsy`.

## p.137: control board

shows: two views of the base on the frame, seen from the left. both are drawn without the Einsy RAMbo.

- left: the heatbed cable clip (light blue) at the lower left corner of the base
- right: two M3x10 SHCS (light blue) in front of the clip's two holes

hardware labels: heatbed_cable_clip, M3x10 SHCS.

in the app: `elec-cable-clip`.

## p.138: control board

shows: two views of the housing on the frame, seen from the left. the board shows through the vent slots.

- left: the cover (light blue) on the base
- right: three M3x20 SHCS (light blue), one at mid height on the left edge and two on the right edge

hardware labels: mcu_cover_einsy, M3x20 SHCS.

in the app: `elec-cover`.

## p.139: control board

shows: a parts table only. the sub-heading is still "Control Board". the table lists the parts of the four mounts on pp.140-143.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | raspberry_pi_bracket | 1 |
| Printed Part | daygreen_mosfet_bracket | 1 |
| Printed Part | nitehawk_sb_bracket [or btt_sb2209_usb_bracket] | 1 |
| Electronics | Raspberry Pi | 1 |
| Electronics | NiteHawk-SB USB Breakout [or BTT SB2209 USB Breakout] | 1 |
| Electronics | WAGO 221-413 | 4 |
| Hardware | Printable_M3_T_Nuts (printed part + M3 Hex Nut) | 8 |
| Hardware | M2x10 Self Tapping Screw | 4 |
| Hardware | M3x10 SHCS | 7 |
| Hardware | M3x12 SHCS | 6 |

in the app: no step of its own. the cross-check is under "CAD vs manual".

## p.140: raspberry pi mount

shows: five views.

1. top left: the Raspberry Pi (light blue) on the raspberry_pi_bracket, a flat bar with a screw hole at each end and four standoffs under the board
2. top middle: four M2x10 STS (light blue), one above each corner hole of the board
3. top right: the front left corner of the frame from below, with its rubber foot. two printed T-nuts (light blue) in the slot on the inner side of the extrusion
4. bottom left: the bracket with the Raspberry Pi (light blue) on the inner side of the extrusion
5. bottom right: two M3x12 SHCS (light blue), one in front of each end of the bracket

hardware labels: raspberry_pi_bracket (grey), Raspberry Pi, M2x10 STS, "Prusa Frame Front Left Corner (Bottom View)" (grey), M3 Printed Roll-in T-Nut for 3030 Extrusion, M3x12 SHCS.

in the app: `elec-pi-bracket` (views 1 and 2), `elec-pi-tnuts` (view 3), `elec-pi-mount` (views 4 and 5).

## p.141: 24V to 5V buck mount

shows: five views.

1. top left: the Daygreen converter (light blue), a box with two flanges, on the daygreen_mosfet_bracket. the bracket carries raised letters, "DAYGR" before the converter covers them
2. top middle: bracket and converter seen square on. four M3x10 SHCS (light blue), one above each flange hole
3. top right: the back right corner of the frame from below, with its rubber foot. two printed T-nuts (light blue) in the slot on the inner side of the extrusion
4. bottom left: the bracket with the converter (light blue) on the inner side of the extrusion
5. bottom right: two M3x12 SHCS (light blue), one in front of each end of the bracket

hardware labels: daygreen_mosfet_bracket (grey), Daygreen 24V to 5V Buck, M3x10 SHCS, "Prusa Frame Back Right Corner (Bottom View)" (grey), M3 Printed Roll-in T-Nut for 3030 Extrusion, M3x12 SHCS.

in the app: `elec-buck-bracket` (views 1 and 2), `elec-buck-tnuts` (view 3), `elec-buck-mount` (views 4 and 5).

## p.142: wago mount

shows: four views.

1. top left: four WAGO 221-413 (light blue) side by side in the wago_mount, a flat bar with a screw hole at each end and a tray
2. top right: the back left corner of the frame from below, with its rubber foot. two printed T-nuts (light blue) in the slot on the inner side of the extrusion
3. bottom left: the mount with the four WAGOs (light blue) on the inner side of the extrusion
4. bottom right: two M3x12 SHCS (light blue), one in front of each end of the mount

hardware labels: wago_mount (grey), WAGO 221-413, "Prusa Frame Back Left Corner (Bottom View)" (grey), M3 Printed Roll-in T-Nut for 3030 Extrusion, M3x12 SHCS.

in the app: `elec-wago-bracket` (view 1), `elec-wago-tnuts` (view 2), `elec-wago-mount` (views 3 and 4).

## p.143: toolhead board breakout mount

shows: five views.

1. top left: the NiteHawk-SB breakout board (light blue) on the nitehawk_sb_usb_bracket, a flat bar with a screw hole at each end, three standoffs and the raised letters "NH-SB"
2. top middle: three M3x10 SHCS (light blue), one above each hole of the board
3. top right: the front right corner of the frame from below, with its rubber foot. two printed T-nuts (light blue) in the slot on the inner side of the extrusion
4. bottom left: the bracket with the board (light blue) on the inner side of the extrusion
5. bottom right: two M3x12 SHCS (light blue), one in front of each end of the bracket

hardware labels: nitehawk_sb_usb_bracket (grey), M3x10 SHCS, NiteHawk-SB Breakout Board, "Prusa Frame Front Right Corner (Bottom View)" (grey), M3 Printed Roll-in T-Nut for 3030 Extrusion, M3x12 SHCS.

in the app: `elec-nh-bracket` (views 1 and 2), `elec-nh-tnuts` (view 3), `elec-nh-mount` (views 4 and 5).

## p.144: general layout, power

shows: the printer seen from below, the left side of the printer at the top of the page and the front at the right. the components are light blue, each with a grey pill, and coloured lines run between them.

| line | colour | runs between |
|---|---|---|
| 24VDC Positive | red | PSU and Wago (24VDC). Wago (24VDC) and the Control Board, the Daygreen 24V > 5V, the NiteHawk-SB |
| Ground | black | PSU and Wago (GND). Wago (GND) and the Control Board, the Daygreen 24V > 5V, the NiteHawk-SB |
| 5VDC USB Power | yellow | Daygreen 24V > 5V and the Raspberry Pi |

labels: Control Board, X Motor, Wago (GND) (black pill), Wago (24VDC) (red pill), Y Motor, Daygreen 24V > 5V, PSU, Raspberry Pi, NiteHawk-SB, Z Motor, LCD Front Panel.

text:

- LAYOUT AND WIRING: "You have flexibility in the placement of certain components and how to wire them."
- "Prioritize clean runs and secure wires where possible. To receive a serial, wiring must be tidy and secured from any motion component."
- "A possible layout is shown here, but you may choose your own adventure."
- KEY: "24VDC Positive", "Ground", "5VDC USB Power"

in the app: `elec-layout-power`, a step without motion. the text points to the page for the diagram.

## p.145: general layout, data

shows: the same view of the printer as p.144, with other lines.

| line | colour | runs between |
|---|---|---|
| Stepper Motor Wire | green | the Control Board and the X Motor, the Y Motor, the Z Motor |
| Toolhead Cable | magenta | the top edge of the drawing, past the Control Board, and the NiteHawk-SB |
| USB | blue | the Control Board and the Raspberry Pi. the Raspberry Pi and the NiteHawk-SB |
| Display Cable | mauve | the Control Board and the LCD Front Panel |

labels: Control Board, X Motor, Wago, Y Motor, Daygreen 24V > 5V, PSU, Raspberry Pi, NiteHawk-SB, Z Motor, LCD Front Panel.

text: the LAYOUT AND WIRING text of p.144, word for word. KEY: "Stepper Motor Wire", "Toolhead Cable", "USB", "Display Cable".

in the app: `elec-layout-data`, a step without motion. the text points to the page for the diagram.

## p.146: heatbed and toolhead wiring

shows: text only, with a QR code beside the link.

hardware labels: none.

text:

- HEATBED WIRING: "The Prusa Assembly Guides are a good reference for wiring and assembly of the heatbed cabling."
- "Prusa MK4S Heatbed Assembly: https://help.prusa3d.com/guide/7-y-carriage-heatbed-assembly_707785#717694 Reference Chapter 7, Steps 3 through 11."
- TOOLHEAD WIRING: "This will vary based on your chosen toolhead and toolhead board (if using)."
- "We suggest using the textile sleeve and nylon support to protect the wiring going to the toolhead."
- "You can secure one end of the toolhead wiring to the recess on the door puller idler part. There are small passages for zip ties to pass through and secure the umbilical to the part. The other end can use the printed umbilical support on the toolhead (again, with zip ties)."

in the app: `elec-heatbed-wiring` and `elec-toolhead-wiring`, two steps without motion. the link and the suggestions are tips.

## CAD vs manual

parts table of p.133 against the app:

| p.133 line | quantity | in the app | match |
|---|---|---|---|
| Prusa Frame | 1 | the frame of chapter 01 | yes |
| mcu_base_einsey [see note ahead] | 1 | 1 "MCU base Einsy" | yes, spelling and note below |
| heatbed_cable_clip | 1 | 1 "Heatbed cable clip" | yes |
| mcu_cover_einsy | 1 | 1 "MCU cover Einsy" | yes |
| Einsy RAMbo [or SKR Mini] | 1 | 1 "Einsy RAMbo" | yes |
| M3 Heat Set Insert | 9 | 9 | yes |
| Printable_M3_T_Nuts (printed part + M3 Hex Nut) | 2 | 2 "Printable M3 T-nut" | yes |
| M3x8 SHCS | 1 | 1 | yes, the CAD has 5 (below) |
| M3x12 SHCS | 2 | 2 | yes |
| M3x10 SHCS | 6 | 6 | yes, 4 of them are M3x8 SHCS in the CAD (below) |
| M3x20 SHCS | 3 | 3 | yes |

parts table of p.139 against the app:

| p.139 line | quantity | in the app | match |
|---|---|---|---|
| Prusa Frame | 1 | the frame of chapter 01 | yes |
| raspberry_pi_bracket | 1 | 1 "Raspberry Pi bracket" | yes |
| daygreen_mosfet_bracket | 1 | 1 "Daygreen MOSFET bracket" | yes |
| nitehawk_sb_bracket [or btt_sb2209_usb_bracket] | 1 | 1 "NiteHawk-SB USB bracket" | yes, another file name on p.143 and in the CAD (below) |
| Raspberry Pi | 1 | 1 "Raspberry Pi" | yes |
| NiteHawk-SB USB Breakout [or BTT SB2209 USB Breakout] | 1 | 1 "NiteHawk-SB breakout board" | yes |
| WAGO 221-413 | 4 | 4 | yes |
| Printable_M3_T_Nuts (printed part + M3 Hex Nut) | 8 | 8 "Printable M3 T-nut" | yes |
| M2x10 Self Tapping Screw | 4 | 4 "M2x10 STS" | yes |
| M3x10 SHCS | 7 | 7 | yes |
| M3x12 SHCS | 6 | 8 | no (below) |
| not in the table | | 1 "Wago mount" | no (below) |
| not in the table | | 1 "Daygreen 24V to 5V buck" | no (below) |

the CAD subtrees against the app:

| subtree | instances | in the app |
|---|---|---|
| `Mainboards:1/Rambo Assembly:1` | 847 | 681 in 27 parts. the 166 solids of `Raspberry PI Zero W:1` are left out |
| `Raspberry Pi:1` | 120 | 120 in 10 parts |
| `Power:1/Buck Converter Assembly:1` | 12 | 12 in 10 parts |
| `Power:1/Wago Mount:1` | 11 | 11 in 9 parts |
| `Toolhead Boards:1` | 12 | 12 in 9 parts |

control board:

- **which control board:** the manual covers the Einsy RAMbo and the BTT SKR Mini E3. the CAD has the Einsy RAMbo (653 solids, one part) with `mcu_base_einsy` and `mcu_cover_einsy`, so that is drawn
- **the name of the base:** p.132 says "mcu_box_einsy.stl", the table on p.133 "mcu_base_einsey", the label on p.134 and the CAD "mcu_base_einsy". the app names the part "MCU base Einsy" and quotes p.132 as it is printed
- **"[see note ahead]":** the table line of the base points to a note. pp.134-138 carry no note. nothing in the app stands for it
- **where the housing sits:** in the CAD the base stands on the outer side of the rear left extrusion, against the back of the left upright (x = 10 to 48, y = 5 to 106, z = 14 to 131), open to the left. the cover closes it on the left (x = -3 to 13). this is what pp.132 and 135 show
- **the nine inserts:** four in the back wall (x = 44 to 48), pressed in from the back, take the board screws. five on the open side, pressed in from the left: three take the cover screws (two at the edge by the upright at z = 41 and z = 101, one at the back edge at z = 73) and two take the cable clip screws. this is what p.134 shows
- **board screws:** the label on p.136 and the table say M3x10 SHCS. the CAD holds four `M3x8 SHCS v1` there. the app names the four "M3x10 SHCS" as the manual does, draws the CAD's solids, and carries "M3x8 SHCS in the CAD" as the part note
- **five M3x8 SHCS in the CAD:** those four and the one into the frame. the table asks for one
- **the screw into the frame:** in the CAD the M3x8 SHCS lies along y at x = 43, z = 71, its head inside the base, through the base's wall into the upright. it sits behind the board (the board's PCB is at x = 38 to 40), so it goes in before the board, as on p.135
- **T-nuts of the base:** in the CAD they sit in the outer slot of the rear left extrusion at y = 15 and y = 87. the two M3x12 SHCS lie along x and pass through the two tabs at the bottom of the base
- **two steps for the right view of p.135:** the base comes onto the frame in `elec-base-place` and the three screws follow in `elec-base-fasten`. in one step the base would pass through the screws waiting at the T-nuts
- **p.137 without the board:** p.137 is drawn without the Einsy RAMbo that p.136 installs. the app keeps the board in place: it does not cover the clip
- **cover before wiring:** the manual closes the housing on p.138 and wires on pp.144-146. the app follows the page order

the four mounts:

- **where they sit:** the CAD agrees with the page labels and with the drawings on pp.144-145

| mount | page label | in the CAD | T-nuts at |
|---|---|---|---|
| Raspberry Pi | Front Left Corner | inner slot of the front left extrusion, y = -167 to -49 | y = -159 and y = -57 |
| Daygreen converter | Back Right Corner | inner slot of the rear right extrusion, y = 24 to 117 | y = 34 and y = 107 |
| Wago | Back Left Corner | inner slot of the rear left extrusion, y = 8 to 113 | y = 13 and y = 108 |
| NiteHawk-SB | Front Right Corner | inner slot of the front right extrusion, y = -139 to -77 | y = -129 and y = -87 |

- **the rear left extrusion carries two mounts:** the control board housing on its outer side and the Wago mount on its inner side
- **the brackets on the printer:** in the CAD each bracket is a bar on the side of the extrusion with arms reaching inward. the board hangs under the arms, components down, and its screws go in from below (heads at the bottom). the manual draws the brackets the other way up and the frame in bottom views. the app keeps the printer upright and looks from below, with a tip that says so
- **M3x12 SHCS:** the table asks for 6. pp.140-143 each show two, on four mounts, and the CAD holds two in each mount: 8
- **wago_mount and the converter:** p.142 shows the `wago_mount` and p.141 the "Daygreen 24V to 5V Buck". the table on p.139 lists neither. both are in the CAD and are drawn
- **the name of the NiteHawk bracket:** the table says "nitehawk_sb_bracket", the label on p.143 and the CAD `nitehawk_sb_usb_bracket`. the app names the part "NiteHawk-SB USB bracket"
- **toolhead board options:** the table allows a BTT SB2209 USB Breakout on a `btt_sb2209_usb_bracket`. the CAD has the NiteHawk-SB (`nitehawk-usb-adapter-board`, two solids, one part). the option is a tip on `elec-nh-bracket`
- **which Raspberry Pi:** the manual says "Raspberry Pi". the CAD has a Raspberry Pi 4 Model B (109 solids, one part). the app names the part "Raspberry Pi" and carries the model as the part note
- **self tapping screws:** the table says "M2x10 Self Tapping Screw", the label on p.140 "M2x10 STS". the app names them "M2x10 STS", with "self tapping screw" as the part note
- **the letters on the buck bracket:** in the CAD they read "DAYGREEN MOSFET". on the upright printer they stand upside down
- **WAGOs into the mount:** p.142 shows the WAGOs in place. in the CAD the four pockets of the mount are open at the bottom. the app moves the WAGOs in from below
- **the Y motor beside the buck mount:** in the CAD the Y motor bracket of chapter 06 ends at x = 216, 3 mm from the buck bracket (x = 219), and stands between it and the viewer in the direction p.141 looks from. p.141 is drawn without the Y motor. the app hides `y-motor` and `y-motor-bracket` in `elec-buck-tnuts` and `elec-buck-mount`, so a build of this chapter needs chapter 06
- **how the parts travel:** the pages show the parts in place and no motion. in the app the T-nuts enter the slot from its open side, a board goes onto its bracket from below, and a finished bracket comes up from below against the extrusion. in the catalog the M3x12 SHCS hang on the extrusion and the board screws on the bracket or the base, so they wait in place while their part comes in. where a part and its screws travel along the same line, the screws start beyond the part

layout and wiring:

- **no wires in the CAD:** pp.144-146 have nothing to move. the four steps stand still, with the page's text as step text and notes, and "see manual page 144" or 145 for the diagram
- **view of the layout steps:** from below, the left side of the printer at the top and the front at the right, like the drawings. the components of this chapter are the focus: control board, Wago, converter, Raspberry Pi and NiteHawk-SB for power, and control board, Raspberry Pi and NiteHawk-SB for data. the PSU, the motors and the LCD belong to other chapters
- **Wago (GND) and Wago (24VDC):** p.144 puts the two pills on the one Wago mount. no page says how the four WAGOs are shared between ground and 24VDC
- **focus on p.146:** the heatbed, the door puller idler and the toolhead belong to other chapters. `elec-heatbed-wiring` looks at the control board housing, which carries the heatbed cable clip. `elec-toolhead-wiring` looks at the NiteHawk-SB breakout, where the toolhead cable of p.145 ends
- **no quantities:** the manual gives no number of wires, zip ties or sleeves, so the steps list none

## not drawn

- `Raspberry PI Zero W:1` in `Rambo Assembly:1`, 166 solids. in the CAD it sits in the pocket in the back wall of the base, behind the Einsy RAMbo (board at x = 45.5 to 47.1, y = 23 to 53, z = 49 to 114), and its pin header reaches forward through the plane of the Einsy board (x = 37 to 48.5). no page shows, labels or lists it: pp.135 and 137 draw the pocket empty, and the one Raspberry Pi of the p.139 table is the one p.140 puts on the bracket
- the BTT SKR Mini E3 with `mcu_box_skr_mini_e3` and `mcu_cover_skr_mini_e3`, and the BTT SB2209 USB Breakout with `btt_sb2209_usb_bracket`. they are not in the CAD
- wires, the toolhead cable, USB and display cables, the textile sleeve, the nylon support and zip ties. they are not in the CAD
