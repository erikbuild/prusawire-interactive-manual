# transcript: stealthburner (manual p. 117)

source and conventions: see [01-frame.md](01-frame.md).

## p.117: stealthburner

shows: a colour rendering of the Voron Stealthburner on the X carriage, on the gantry, seen from the front: a red front with two fans, a black body behind it, and the SuperPINDA in its mount at the right. under it the text, with a QR code beside the link.

hardware labels: none.

text:

- VORON STEALTHBURNER: "The Voron Stealthburner is the officially supported Toolhead for Prusawire."
- "Other toolheads are possible and an left as an exercise for the user. For example, an experimental AntHead mount is available on the Prusawire GitHub."
- "Voron Stealthburner Assembly Manual: https://github.com/VoronDesign/Voron-Stealthburner/blob/main/Manual/Assembly_Manual_SB.pdf"

in the app: one step, `sb-toolhead`. the finished toolhead moves onto the X carriage from the front. the text of the page is in two tips, the first with the link.

## CAD vs manual

- **one part:** `X Carriage:1/Stealthburner:1` holds 1070 solids. the page installs the toolhead as a whole and names none of its pieces, so the app draws it as one part, "Voron Stealthburner"
- **what the CAD toolhead is made of:**

| CAD node | solids | what it is |
|---|---|---|
| `Stealthburner CW2 Assembly v1:1/Stealthburner_Assembly:1` | 55 | the Stealthburner front: body, two fans, LEDs, screws |
| `Stealthburner CW2 Assembly v1:1/CW2_Assembly:1` | 70 | the Clockwork 2 extruder |
| `Stealthburner CW2 Assembly v1:1/SB TOOLHEAD-Revo Voron:1` | 11 | PTFE tube, screws and inserts of the printhead |
| `Stealthburner CW2 Assembly v1:1/ADXL_Assembly - Generic:1` | 17 | an ADXL345 board on a printed mount, at the left of the toolhead |
| `Revo Voron:1` | 3 | the E3D Revo Voron hotend and the two printhead halves |
| `LDO-36STH20-1004AHG v1:1` | 9 | the extruder motor |
| `LDO Nitehawk-SB:1` | 903 | the LDO Nitehawk-SB toolhead board |
| `umbilical_strain_relief_by_nagelwerkstatt:4` and `M3x8 SHCS:1` | 2 | a printed strain relief for the umbilical, and its screw |

  the page names none of these. p.8 names "LDO NiteHawk-SB + Stealthburner" as the typical build, and the part's note says "Clockwork 2 extruder, E3D Revo Voron hotend and LDO Nitehawk-SB toolhead board in the CAD"
- **how the toolhead is held:** the page does not say. in the CAD four screws of the toolhead reach the four heat set inserts in the front of the X carriage (p.112): two M3x10 SHCS of the Clockwork 2 at the top (z = 217) and two M3x50 of the Stealthburner at the bottom (z = 166). they are part of the one toolhead part. the step text says "Mount it on the X carriage." from the picture and nothing more
- **building the toolhead:** the page gives the link to the Voron manual and no instruction. the step text says "Build the Voron Stealthburner by following the Voron Stealthburner assembly manual."
- **direction:** the toolhead comes onto the carriage from the front, along y. the screws named above lie along y with their heads at the front

## not drawn

- other toolheads, and the AntHead mount the page mentions. the CAD has the Stealthburner only
