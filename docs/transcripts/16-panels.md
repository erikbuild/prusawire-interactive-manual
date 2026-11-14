# transcript: panels (manual pp. 147-156)

source and conventions: see [01-frame.md](01-frame.md).

## p.147: panels

shows: a rendered picture of the lower part of the printer, seen from the front right, without the heatbed and the Y carriage. the front deck panel lies on the front extrusions under the two Y rods, with six screws. behind the frame the rear panel lies on the rear extrusions, around the Y motor.

hardware labels: none.

tips:

- ASSEMBLY NOTE: "The front panel is required to receive an official serial number when electronics are present in this cavity. The back panel may be omitted if wiring is well secured and tidy, but is recommended."

in the app: no step of its own. the note is on `panel-front-tnuts` and on `panel-rear-nuts`.

## p.148: panels

shows: the parts table.

parts table ("Category / Component / Quantity"):

| category | component | quantity |
|---|---|---|
| Sub-Assembly | Prusa Frame | 1 |
| Printed Part | deck_panel_front | 1 |
| Printed Part | deck_panel_rear_connector | 1 |
| Printed Part | deck_panel_rear_left | 1 |
| Printed Part | deck_panel_rear_right [see note ahead] | 1 |
| Hardware | Printable_M3_T_Nuts (printed part + M3 Hex Nut) | 10 |
| Hardware | M3x12 FHCS | 14 |
| Hardware | M3 Hex Nut | 4 |

in the app: no step. the counts are checked below.

## p.149: panels

shows: the front half of the printer from the front right, drawn without the heatbed and the Y carriage. six T-nuts (light blue) sit in the top slots of the two front extrusions, three on each, evenly spaced between the front plate and the frame.

hardware labels: M3 Printed Roll-in T-Nut for 3030 Extrusion.

tips: none.

in the app: `panel-front-tnuts`.

## p.150: panels

shows: the same view. the front deck panel (light blue, see-through) lies on both front extrusions, between the front plate and the frame. its six holes sit over the six T-nuts.

hardware labels: deck_panel_front.

tips: none.

in the app: `panel-front-deck`.

## p.151: panels

shows: the same view, closer. six countersunk screws (light blue) hang above the six holes of the panel.

hardware labels: M3x12 FHCS.

tips: none.

in the app: `panel-front-screws`.

## p.152: panels

shows:

- top left: the connector upside down, with "R1" on its underside and four hexagonal pockets (light blue). four hex nuts (light blue) hang above the pockets
- below it, after a blue arrow that turns the part over: the connector right side up, with two raised bars and four holes
- right: the left half of the rear panel (light blue) lying on one half of the connector. two holes near the panel's edge sit over two holes of the connector

hardware labels: deck_panel_rear_connector (grey), M3 Hex Nut, deck_panel_rear_left.

tips: none.

in the app: `panel-rear-nuts` (the connector), `panel-rear-left` (the right-hand drawing).

## p.153: panels

shows:

- left, framed: the right half of the rear panel (light blue) on the other half of the connector, edge to edge with the left half
- right, framed: a close view of the seam. four countersunk screws (light blue) hang above the four holes, two in each half

hardware labels: deck_panel_rear_right, M3x12 FHCS.

tips:

- REAR PANEL: "There are two variants of the right half of the rear panel: Prusa Black PSU: deck_panel_rear_right_deltablackpsu. Prusa Silver PSU (or the Meanwell LRS-350-24 / RSP-320-24): deck_panel_rear_right_silverpsu_meanwellpsu"

in the app: `panel-rear-right` (left drawing, with the tip), `panel-rear-join` (right drawing).

## p.154: panels

shows: the rear of the printer from the back right, drawn without the power supply. four T-nuts (light blue) sit in the top slots of the two rear extrusions, two on each: one near the frame and one near the rear plate.

hardware labels: M3 Printed Roll-in T-Nut for 3030 Extrusion.

tips: none.

in the app: `panel-rear-tnuts`.

## p.155: panels

shows: the same view. the joined rear panel (light blue, see-through) lies on both rear extrusions. the Y motor stands in its middle cutout and the two rear Y rod holders stand in its notches. the four screws of the seam are in place.

hardware labels: none.

tips: none.

in the app: `panel-rear-mount`.

## p.156: panels

shows: the same view. four countersunk screws (light blue) hang above the four corner holes of the rear panel.

hardware labels: M3x12 FHCS.

tips: none.

in the app: `panel-rear-screws`.

## parts table check

| component | table | app | where |
|---|---|---|---|
| Prusa Frame | 1 | 1 | chapter 01 |
| deck_panel_front | 1 | 1 | `panel-front` |
| deck_panel_rear_connector | 1 | 1 | `panel-rear-connector` |
| deck_panel_rear_left | 1 | 1 | `panel-rear-left` |
| deck_panel_rear_right | 1 | 1 | `panel-rear-right` |
| Printable_M3_T_Nuts | 10 | 10 | 6 front, 4 rear |
| M3x12 FHCS | 14 | 14 | 6 front, 4 at the seam, 4 at the rear corners |
| M3 Hex Nut | 4 | 4 | in the connector |

## CAD vs manual

- **which right half:** `Rear Panel Assembly` holds both variants of the right half in the same place: both fill x = 185.0 to 315.5, y = 4.2 to 117.2, z = 34.7 to 37.7. the `silverpsu-meanwellpsu` variant has a cutout along its outer edge (from x = 298 outward, y = 20 to 99) for a wider power supply. the power supply in the CAD is the `Prusa Black PSU` (Delta PMZ-24V240WDAL), which starts at x = 322.4, so the full-width `deltablackpsu` variant fits and is drawn. the app's tip carries the manual's text and says which variant the model shows.
- **file name of the second variant:** the manual writes `deck_panel_rear_right_silverpsu_meanwellpsu`, the CAD `deck_panel_rear_right_silverpsu-meanwellpsu`.
- **T-nut name:** the table says `Printable_M3_T_Nuts (printed part + M3 Hex Nut)` and the page labels say "M3 Printed Roll-in T-Nut for 3030 Extrusion". the app uses the name from chapter 02, "Printable M3 T-nut", so the parts list adds them up, and quotes the label in a tip.
- **the T-nut is two CAD solids:** the printed body (`M3 hex nut T-Nut 3030`) and its nut (`M3_Hexnut`), drawn as one part as in chapter 02.
- **where the T-nuts go:** front, in the top slots at x = 100 and x = 270, at y = -175, -105 and -35. rear, in the top slots at x = 63 and x = 307, at y = 13 and y = 108. this matches pp.149 and 154.
- **the Y rods run over the front deck:** the two Y rods lie at x = 100 and x = 270, z = 55 to 63, directly over both rows of T-nuts and screws. the deck's top is at z = 38.5, so there is a 16.5 mm gap, and 10.6 mm under one bearing clip of the Y carriage (underside at z = 49.1). the manual shows no direction of travel. the app moves the front T-nuts 14 mm and the panel and its screws 10 mm, straight down, so they start inside that gap.
- **the heatbed covers the front deck:** in the CAD the heatbed and the Y carriage stand over the front deck (y = -245 to 19). pp.147 and 149-151 are drawn without them. the app shows every part installed so far, so it looks from the front right like the manual, but lower (20 degrees above the horizon): the right-hand row of T-nuts and screws and the right edge of the panel then show under the heatbed. the left-hand row stays hidden behind the heatbed.
- **the rear panel goes under the rod ends:** the Y rods reach y = 100.7 and the rear Y rod holders and the Y motor stand in the panel's notches. the app lowers the joined rear panel 10 mm.
- **viewpoint at the rear:** the manual looks at the rear from the back right, without the power supply. with the power supply in place that view hides the corner beside it, so the app looks from straight behind for `panel-rear-tnuts`, `panel-rear-mount` and `panel-rear-screws`. the bench steps keep the manual's angle.
- **the connector is drawn right side up:** the manual turns the connector upside down for the nuts. the app keeps it as it sits on the printer and looks from below, with a tip that says so. the nut pockets are on the underside (z = 28.7), under the "R1" mark.
- **left and right:** `deck_panel_rear_left` is on the printer's left seen from the front (x = 54.5 to 185), `deck_panel_rear_right` on the right, beside the power supply.
- **kind of the panels:** the table lists the deck panels as printed parts, so they are kind `primary`.

## not drawn

- `deck_panel_rear_right_silverpsu-meanwellpsu`, the variant of the right half for the Prusa Silver PSU and the Meanwell supplies. it shares its place with the drawn variant
