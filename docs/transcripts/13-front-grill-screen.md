# transcript: front grill & screen (manual pp. 122-130)

source and conventions: see [01-frame.md](01-frame.md).

this chapter has no italic sub-headings. the orange page header changes instead: "FRONT GRILL & SCREEN" (pp.122-123 and 129-130), "FRONT GRILL" (pp.124-125), "FRONT SCREEN" (pp.126-128). the app uses these three headers as sections.

## p.122: front grill & screen

shows: a colour render of the finished grill and screen on the printer. the black LCD cover with "PRUSAWIRE" lettering in the accent colour, the knob and a logo plate with two screws at the right end of the grill, both in the accent colour. a QR code beside the text.

hardware labels: none.

text:

- SCREEN OPTIONS: "We demonstrate installation and usage of the Prusa MK2/MK3-era LCD Panel used with the Einsy RAMbo control board. Other great options exist, including the BTT HDMI 5 and BTT PI TFT50 V2.1."
- "Check out the Mods directory on the Prusawire GitHub." the words "Mods directory on the Prusawire GitHub" are a link

in the app: a tip on `grill-lcd`, with the link.

## p.123: front grill & screen

shows: a parts table only.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | carriage_block | 1 |
| Printed Part | front_grill_left | 1 |
| Printed Part | front_grill_right | 1 |
| Printed Part | lcd_supports_mk3 | 1 set of 2 parts |
| Printed Part | lcd_cover_mk3_single_color [or mmu_lcd_cover_mk3] | 1 |
| Printed Part | [a]_lcd_knob_mk3 | 1 |
| Printed Part | [a]_front_grill_logo_plates | 1 set of 2 parts |
| Electronics | Prusa MK2/MK3 LCD | 1 |
| Hardware | M3 Heat Set Insert | 10 |
| Hardware | M3x8 SHCS | 2 |
| Hardware | M3x10 SHCS | 14 |

in the app: no step of its own. the cross-check is under "CAD vs manual".

## p.124: front grill

shows: the two halves of the grill, each alone, seen from the front.

- left: front_grill_left (grey pill) with four M3 heat set inserts (light blue). two are in front of the two bosses in the compartment at its outer end, two in front of two holes in the end face that meets the other half
- right: front_grill_right (grey pill) with two M3 heat set inserts (light blue) in front of the two bosses in the compartment at its outer end

hardware labels: M3 Heat Set Inserts (twice).

tips: none.

in the app: `grill-left-inserts` (left), `grill-right-inserts` (right).

## p.125: front grill

shows: two front views of the two halves side by side.

- top: front_grill_left (grey pill) and front_grill_right (blue pill, the half drawn in blue) against its right end
- bottom: two M3x8 SHCS (light blue) inside the first opening of the right half, pointing left at its end wall, toward the left half

hardware labels: M3x8 SHCS.

tips: none.

in the app: `grill-join` (top), `grill-join-screws` (bottom).

## p.126: front screen

shows:

- left: the two LCD supports (grey pill: lcd_supports_mk3), one above the other. each has two M3 heat set inserts (light blue) in front of two holes in its square end face
- right: the LCD (light blue): the board with the display, the buzzer, the encoder and the reset button, lying on the two supports

hardware labels: M3 Heat Set Inserts, Prusa MK2/MK3 LCD.

tips: none.

in the app: `grill-lcd-inserts` (left), `grill-lcd` (right).

## p.127: front screen

shows:

- left: the LCD cover (light blue) over the LCD, with "PRUSAWIRE" lettering under the display window and a hole for the encoder shaft. blue pill: "mmu_lcd_cover_mk3 or lcd_cover_mk3_single_color"
- top right: the knob (light blue) on the shaft
- bottom right, captioned "REAR OF LCD": the back of the screen, with two M3x10 SHCS (light blue), one at each lower corner

hardware labels: [a]_lcd_knob_mk3, M3x10 SHCS.

tips: none.

in the app: `grill-lcd-cover` (left and top right), `grill-lcd-screws` (bottom right).

## p.128: front screen

shows:

- left: the screen (light blue, blue pill: Screen Assembly) on the front of the joined grill (grey pill: Front Grill Assembly)
- right: the same from behind. four M3x10 SHCS (light blue), two in each half of the grill, point forward into the grill

hardware labels: M3x10 SHCS.

tips: none.

in the app: `grill-screen-on` (left), `grill-screen-screws` (right).

## p.129: front grill & screen

shows: two front views of the front end of the printer.

- top: the grill with the screen (light blue) on the front of the printer. grey pills at the two sides: y_rod_holder_front_left, y_rod_holder_front_right
- bottom: four M3x10 SHCS (light blue), two at each end of the grill, in the holes beside the bosses with the inserts

hardware labels: M3x10 SHCS (twice).

tips: none.

in the app: `grill-mount` (top), `grill-mount-screws` (bottom).

## p.130: front grill & screen

shows: two front views of the front end of the printer.

- top: the two logo plates (light blue), one in each end of the grill. each has a logo between two screw holes
- bottom: four M3x10 SHCS (light blue), two in each logo plate

hardware labels: [a]_front_grill_logo_plates, M3x10 SHCS (twice).

tips: none.

in the app: `grill-logo-plates` (top), `grill-logo-screws` (bottom).

## CAD vs manual

parts table against the app:

| p.123 line | quantity | in the app | match |
|---|---|---|---|
| Prusa Frame | 1 | the frame of chapter 01 | yes |
| carriage_block | 1 | none | no (below) |
| front_grill_left | 1 | 1 "Front grill left" | yes |
| front_grill_right | 1 | 1 "Front grill right" | yes |
| lcd_supports_mk3 | 1 set of 2 parts | 2 "LCD support" | yes |
| lcd_cover_mk3_single_color [or mmu_lcd_cover_mk3] | 1 | 1 "LCD cover" | yes, another file name in the CAD (below) |
| [a]_lcd_knob_mk3 | 1 | 1 "LCD knob" | yes |
| [a]_front_grill_logo_plates | 1 set of 2 parts | 2 "Front grill logo plate" | yes |
| Prusa MK2/MK3 LCD | 1 | 1 | yes |
| M3 Heat Set Insert | 10 | 10 | yes |
| M3x8 SHCS | 2 | 2 | yes |
| M3x10 SHCS | 14 | 14 | yes |

- **carriage_block:** the table lists `carriage_block`. no page of this chapter shows it and the chapter's CAD subtree does not hold it. it is not drawn here
- **LCD cover:** the manual offers `lcd_cover_mk3_single_color` or `mmu_lcd_cover_mk3`. the CAD has `[mmu]_lcd_cover_prusawire`: twelve solids, the body, the nine letters, the line above them and the cross under the knob. the app draws them as one part, "LCD cover", and carries the manual's two file names in the part note and in a tip
- **two knobs in the CAD:** `[a]_lcd_knob_mk3` and `[a]_lcd_knob_mk3_tri_wing` sit in the same place. the manual names `[a]_lcd_knob_mk3`, so that one is drawn
- **LCD:** the CAD names it `Prusa LCD (RepRapDiscount 2004) v1` and holds it as one solid. the app uses the manual's name, "Prusa MK2/MK3 LCD"
- **LCD supports:** the two supports are not the same shape in the CAD: the left one is 20 mm wide (x = 110 to 130), the right one 10 mm (x = 240 to 250). the app draws two parts named "LCD support", noted left and right
- **which half is which:** left and right are seen from the front. `front_grill_left` is the solid at x = 85 to 185, `front_grill_right` the one at x = 185 to 285. the CAD names both `front_grill`
- **the ten inserts:** six in the grill and four in the supports. two at each outer end of the grill (x = 94 and x = 276), pushed in from the front, take the logo plate screws. two in the end face of the left half (x = 181.5), pushed in along x, take the M3x8 SHCS. two in the rear end face of each LCD support (y = -289.4), pushed in from behind, take the screws from the grill
- **the fourteen M3x10 SHCS:** four from inside the grill forward into the LCD supports (p.128), four from the front through the ends of the grill into the Y rod holders (p.129, heads 11 mm deep in the grill), four through the logo plates (p.130), two at the lower corners of the LCD (p.127)
- **LCD screws:** the LCD leans back 45 degrees, and its two M3x10 SHCS lie 45 degrees between y and z, heads rearward and down. their travel is given by hand in the module: the build's `auto` reads a fastener at 45 degrees as lying along x
- **LCD onto the supports:** the page shows the LCD lying on the supports and not how it gets there. in the CAD each support has a clip over the top and the bottom edge of the board. the app moves the LCD straight onto the supports, square to the board
- **Y rod holders:** in the CAD the four screws of p.129 end in heat set inserts of `Y Rod Front Left` and `Y Rod Front Right`, parts of chapter 06. this chapter does not use them: the screws belong to the two halves of the grill
- **logo plates:** in the CAD the plates rest on the bosses with the inserts and stand 3 mm proud of the grill's front face. the right plate and its two screws sit 0.4 mm further back than the left ones (y = -291.95 against y = -292.35). drawn as in the CAD
- **what is carried:** the screen is built on its two LCD supports and the grill on its two halves. the app carries all four onto the printer together in `grill-mount`
- **the link on p.122:** the PDF holds one link to a Mods directory, `https://github.com/Positron3D/Prusawire/tree/main/Mods`. the tip uses it

## not drawn

- `[a]_lcd_knob_mk3_tri_wing`, a second knob in the place of `[a]_lcd_knob_mk3`
- `carriage_block` from the parts table. it is not in this chapter's CAD subtree
- the other screens of p.122 (BTT HDMI 5, BTT PI TFT50 V2.1) and `lcd_cover_mk3_single_color`. they are not in the CAD
