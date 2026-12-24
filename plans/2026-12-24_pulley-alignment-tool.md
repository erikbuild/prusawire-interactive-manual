# pulley steps: the alignment tool and its screw on the motor

Erik asked on 2026-12-24 to add the pulley alignment jig as the manual notes it. the manual
(pp. 43, 49, 70) stands the tool on the motor's face, held by an M3x30 SHCS, before the pulley
goes on. the three pulley steps (`xz-x-pulley`, `xz-z-pulley`, `y-motor-pulley`) drew only the
motor and the pulley and listed the tool as an item that is not drawn. Erik chose on the same day:
draw the tool and its screw, and work the position out from the geometry.

## what the CAD has

| fact | measured |
|---|---|
| the tools | `Bed Assembly (1):1/BA_Pulley_Align_Tool_XZ_Axis` and `..._Y_Axis`, one each, lying on the bed. no instance stands on a motor |
| one outline for both, in the solid's own coordinates | 18 x 30.7 x 31 mm. it stands on `z = -28.31`. a through hole (r 1.75) at `(103.93, 83.58)` with a counterbore (r 3.0) down to `z = -1.31`. two places for the shaft, each 21.92 mm from the hole: `(108.15, 62.07)` and `(88.43, 68.08)`. 21.92 mm is the distance from a NEMA 17 screw hole to the shaft (15.5 mm x √2) |
| the notch (a lip that reaches to 6.31 mm from the shaft) | XZ tool: 4.65 to 10.65 mm above the foot at the first place, 14.15 to 20.15 mm at the second. Y tool: 13.65 to 19.65 mm and 14.75 to 20.75 mm |
| the pulleys' teeth above the motor face, as the CAD has them | X 4.1 to 11.1 mm, Z 13.6 to 20.7 mm, Y 14.25 to 21.25 mm. so X uses the first place, Z and Y the second, and each lip sits in the middle of the teeth to 0.1 mm |
| the motors | X and Z: shaft along +y, face at `y = -36`, shaft at `x = 9.089` and `x = 360.911`, `z = 28.25`. Y: shaft along +z, face at `z = 38.35`, shaft at `(184.115, 86.7)`. screw holes 15.5 mm from the shaft each way |

## design

| part | what |
|---|---|
| `temporary: true` on a part (`tools/catalog.cjs`) | a part a step uses and takes away again. it shows only in the step that moves it, never in the exploded view. it borrows its CAD instances: another part may have them |
| `placement` on a part, and the helper `placement(from, to)` | the rigid move from where the CAD has the part to where it is drawn. a frame is `{at, up, toward}` |
| `tools/build-data.cjs` | draws a part's mesh and finds a screw's axis where the placement puts it. a temporary part is exempt from "one part per instance". the model marks it `temporary` |
| `src/app.js`, `tools/snap.cjs` | the visibility rule. the parts list, the parts panel and the finale's count take a temporary part once per name, however many steps borrow it |
| `tools/pulley-alignment.cjs` | the tool's measurements in one place. it checks them against the CAD and adds the tool and its screw for one motor. chapters 04 and 06 call it |
| the three pulley steps | the tool comes down the shaft onto the face, the screw goes in, the pulley slides on. the tool (and in chapter 06 the M3x30) leave `extras` |

## decisions

| decision | reason |
|---|---|
| which of the motor's four screw holes | all four fit. seen from the end of the shaft with the connector down: Y is on the upper left hole (`+x, +y`), as p.70 draws it, and the step is seen as p.70 sees it. X is on the upper left hole, one of the two that fit p.43, which hides the connector. Z: the upper left hole of p.49 would turn the Z mark toward the floor, because the app draws these motors lying as in the CAD, so the upper right one is used. on X and Z that is the hole above the shaft on the side of the printer's middle, and it turns the mark in use up |
| the tool and the screw are children of the motor | they sit on it. the step after has the motor on the bench again, so the rule "only in the step that moves it" is what keeps them out |
| the pulley still comes straight down the shaft, as the pages draw it | with the tool on, the CAD's flange is 0.64 mm wider than the lip leaves, so the pulley passes through the lip on its way. recorded in the transcripts and asked in `docs/manual-findings.md` |
| the screw is an M3x30 SHCS the CAD already has | X and Z: one of the motor's own two, as the app already assumes (the p.40 table lists four). Y: the p.69 table has none, so the step borrows the X motor's |
| the parts list counts a temporary part once per name | the totals stay what they were: one XZ tool, one Y tool, one M3x30 more than the printer keeps |
| measured numbers live in the chapter and the module, checked at build time | chapters already pin themselves to the export by names, counts and points. a re-export that moves the tool's own coordinates or the motor stops the build |
| rejected: turning a part in the viewer at run time | the viewer moves parts by offsets only. turning needs new boxes, picking and line work. placing at build time costs one more copy of the XZ tool's mesh |

## tests

`tests/catalog.test.cjs`: a temporary part borrows instances another part has, and `free` still
offers them. `placement` carries one frame onto another.

`tests/model.test.cjs`, on the built model, none of it from the numbers above, per pulley step:

- the tool stands on its motor: lifted 0.02 mm along the shaft no point of either is inside the
  other, pushed in 0.02 mm some are
- the screw comes in along the shaft, and its head rests in the tool by the same measure
- the screw points down a screw hole of the motor: the motor's mesh around the screw's axis is
  a ring 1.25 mm from it
- the tool's lip lies between the pulley's flanges, the same distance from both to 0.2 mm
- the tool and its screw are temporary children of the motor, the step moves them in, and its
  list of items that are not drawn no longer names them

`tests/e2e.test.cjs`: the Y alignment tool is drawn in `y-motor-pulley`, not in the step after
it, not on the finished printer, not on the front page. the parts list, the parts panel and the
last step's count take the XZ tool (borrowed twice) and the M3x30 SHCS (three times) once.

`tests/snap.test.cjs`: a step leaves out a temporary part that another step moves.

## steps

- [x] catalog tests first (3, failing for the missing helper), then `tools/catalog.cjs`
- [x] model, e2e and snap tests, seen failing for the missing tool. two model tests measured the
      wrong thing at first and were corrected against the mesh, not the code: the lip is the
      tool's face nearest the shaft (its edges are chamfered), and a flange is what the pulley
      has beyond the tips of its teeth (the hub's edge is chamfered too)
- [x] `tools/build-data.cjs`, `tools/pulley-alignment.cjs`, chapters 04 and 06, `src/app.js`,
      `tools/snap.cjs`. each of 16 breakages is caught, 14 by a test and 2 by the build
      stopping: the wrong side of the tool on X and Z, and on Y, the tool 1 mm above the face,
      the screw 2 mm above its seat, the screw tip up, the tool 1 mm off the hole (build), a
      placed screw travelling along its CAD axis, a placed part drawn where the CAD has it, a
      temporary part refused its borrowed instance (build), the catalog taking the instance,
      the exploded view, a bench step and the printer each showing a temporary part, every
      borrowing counted, the last step counting them, the snapshot tool keeping them
- [x] snapshots of the three steps beside pp. 43, 49, 70. `y-motor-pulley` from the page's side
      reads Bearing Clips with its arrow at the pulley, the connector front right, as p.70. the X
      and Z steps show the X and the Z mark with the arrow at the teeth
- [x] transcripts 00, 04, 06, `docs/manual-findings.md`, `docs/writing-a-chapter.md`, README,
      `docs/CHANGELOG.md`, `AGENTS.md` shared memory
- [x] `npm run build` (507 parts from 2,589 of 2,790 solids, `model-12b7261fac.bin`, 10.52 MB,
      was 10.36), `npm test` 125 of 125 with the walk through all 193 steps, `make preflight`
      clean. in the built page the three steps list the tool, the screw, the pulley and the
      threadlocker, and the step after `xz-x-pulley` shows no tool
- [x] Erik commits: approved, `9e4baa1` on `main`, pushed
- [x] publish: `npm run deploy` (125 of 125), the site built from `9e4baa1`. the live page and
      the live model file are byte-identical to `dist/`. in headless Chrome on the live page the
      XZ tool is drawn in `xz-x-pulley` and `xz-z-pulley` and not in `xz-x-mount-b`, the Y tool
      in `y-motor-pulley` and not in `y-motor-bracket` or on the front page. each pulley step
      lists the tool, the M3x30 SHCS, the pulley and the threadlocker. the parts list has one XZ
      tool, one Y tool and 23 M3x30 SHCS as drawn items. no page errors
