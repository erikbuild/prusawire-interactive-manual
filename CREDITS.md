# credits and sources

## Prusawire

Prusawire is a Prusa MK3/MK4 to Voron Switchwire conversion by the **Prusawire team at Positron 3D** and its community contributors: https://github.com/Positron3D/Prusawire

everything this interactive manual shows of the printer comes from the Prusawire 2026.R1 release:

| source | used for | license |
|---|---|---|
| the Prusawire 2026.R1 CAD assembly, exported from Fusion as STEP (`Prusawire 2026.R1_Modeled_Belts.step`, 2026-11-09) | all 3D geometry | GPL-3.0 |
| [Prusawire_2026.R1_Assembly_Manual.pdf](https://github.com/Positron3D/Prusawire/blob/main/Manuals/Prusawire_2026.R1_Assembly_Manual.pdf), "updated 2026-07-28", from [Positron3D/Prusawire](https://github.com/Positron3D/Prusawire) at commit [`e5ca1ce`](https://github.com/Positron3D/Prusawire/tree/e5ca1ce3add16f1866977fa7bed7b01c3271de59) | step order, step titles, instructions and tips (adapted) | GPL-3.0 |

both files are kept unchanged in `source/` of this repository, under the same license.

the Prusawire README credits the people and projects the printer itself builds on, among them Prusa Research (Prusa i3) and Voron Design (Switchwire).

### what this project changed

- the STEP assembly is tessellated and rendered as line art in the browser. geometry is not edited. hardware meshes and bought-in assemblies (screws, inserts, bearings, circuit boards, the power supply) are simplified at build time to within 0.05 mm of the CAD
- manual pages are split into animated steps. the instruction and tip text is taken from the assembly manual, shortened or reworded in places to fit the interactive format, and written from the illustrations where a page has no text. every step names the manual pages it is based on
- hardware counts and part lists are computed from the CAD model
- where the CAD and the manual differ, the drawing shows the CAD and the difference is recorded in [docs/transcripts/](docs/transcripts/)

## the interactive manual it is built on

this project is an adaptation of the **VORON Trident R2 interactive manual** by **Mairis Skuja · [Iconic FAB](https://iconic-fab.com)**: [mairisskuja/voron-trident-r2-interactive-manual](https://github.com/mairisskuja/voron-trident-r2-interactive-manual) at commit [`7c8e868`](https://github.com/mairisskuja/voron-trident-r2-interactive-manual/tree/7c8e868385fb2177e6ac36ebd98c83c7bfd8c6ab), GPL-3.0.

| taken from it | where it is here |
|---|---|
| the viewer: line-art rendering, step timeline, exploded view, parts panel, display options, exports | `src/` |
| the STEP reader, the model packer, the hardware simplifier, the page builder, the snapshot renderer | `tools/` |
| the catalog helpers and the way a chapter is written and checked | `tools/catalog.cjs`, `docs/writing-a-chapter.md` |

what changed against it: the Trident chapters, transcripts and branding are replaced by Prusawire's, every chapter is a module of its own, the hardware simplifier knows Prusawire's part names, and a test suite is added. the VORON and Iconic FAB logos are not used.

## third-party parts

- renderer and exports: built on the *teardown* line-art renderer by Jakub Krehel ([jakubkrehel/skills](https://github.com/jakubkrehel/skills), MIT, notice in `tools/teardown/LICENSE`)
- three.js (MIT), jsPDF (MIT) and svg2pdf.js (MIT) are loaded from public CDNs at runtime
- the Nunito typeface is loaded from Google Fonts at runtime (SIL Open Font License)
- hardware mesh simplification at build time: [meshoptimizer](https://github.com/zeux/meshoptimizer) by Arseny Kapoulkine (MIT), a development dependency only
- social video encoding (`tools/record-social.mjs`): [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) by Vanilagy (MIT), a development dependency only
- STEP reading at build time: [cadquery-ocp](https://github.com/CadQuery/OCP) (Apache-2.0), Python bindings for [Open CASCADE Technology](https://dev.opencascade.org/) (LGPL-2.1 with an exception), a build tool only

## the manual is the reference

where this page and the Prusawire assembly manual differ, follow the manual.
