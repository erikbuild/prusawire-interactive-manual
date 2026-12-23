# prusawire interactive manual

an animated 3D companion to the Prusawire 2026.R1 assembly manual, adapted from Iconic FAB's
VORON Trident R2 interactive manual. every step of the manual is shown on the Prusawire CAD:
the parts of the step fly into place, labelled, with the step text beside them and a link to
the manual page it comes from.

## sources

| source | pinned at | used for |
|---|---|---|
| `mairisskuja/voron-trident-r2-interactive-manual` | `7c8e868` (2026-11-09) | viewer, STEP converter, build tools, chapter method (GPL-3.0) |
| `Positron3D/Prusawire` | `e5ca1ce` (2026-09-28) | assembly manual PDF, 162 pages, "updated 2026-07-28" (GPL-3.0) |
| `Prusawire 2026.R1_Modeled_Belts.step` | Fusion export, 2026-11-09 | all 3D geometry. 236 MB, kept in `source/`, not in git |

## decisions

| decision | reason |
|---|---|
| plain file copy of upstream, commit hash recorded in `CREDITS.md` | merging his history would bring the Trident chapters and every 10 MB `dist/` blob with it. later viewer fixes are ported by diffing `src/` against the pinned commit |
| only the code carries over. Trident chapters, transcripts, `evidence.md`, screenshots and `dist/` are not copied | they describe another printer. the upstream clone stays the reference for the pattern |
| every chapter is a module in `tools/chapters/`. `tools/catalog.cjs` keeps the shared helpers and the chapter loader | upstream interleaves helpers with its first two chapters in one file |
| `dist/` is build output and stays out of git | the gitignore audit requires build output ignored. upstream commits `dist/`. hosting needs a build step |
| changelog lives at `docs/CHANGELOG.md` | house convention. upstream keeps it at the root |
| manual pages are rendered with a PDFKit script on this Mac, `pdftoppm` stays the documented route | no extra install needed here |
| Node 24 through nodenv, pinned in `.node-version`. Python 3.12 venv through uv with `cadquery-ocp==8.0.1.1.0` | upstream's own pins |
| one drawn configuration: the manual's "typical" build (p.8). options are described in notes | same rule as upstream: draw what the CAD has |

## phases

- [x] 1. import upstream code, licence and credits. ignore rules for `source/`, `build/`, `.venv/`
- [x] 2. toolchain: Node, npm deps, Python venv
- [x] 3. convert the STEP to `build/assembly.json`, record the tree, the axes and the counts
- [x] 4. generic catalog (helpers + chapter loader), with tests
- [x] 5. rebrand the page, the exports and the build scripts
- [x] 6. first chapters end to end: transcript, module, snapshots, browser check
- [x] 7. remaining chapters, same loop per chapter. written in two waves: chapters that only
      need the frame first (03, 06-08, 13-18), then the two that build on the X gantry (04-05, 09-12)
- [x] 8. whole-model record, contributor guide, README, changelog
- [x] 9. adversarial review (codex, gpt-6.1-sol at high effort), fixes, final verification in a browser
- [x] 10. record-social.mjs run once against the finished site

## chapters

| # | chapter | manual pages | steps | status |
|---|---|---|---|---|
| 01 | frame | 10-11 | 1 | done |
| 02 | rubber feet | 12-13 | 3 | done |
| 03 | x gantry | 14-38 | 32 | done |
| 04 | xz axis | 39-65 | 33 | done |
| 05 | gantry deracking | 66 | 1 | done |
| 06 | y axis | 67-100 | 29 | done |
| 07 | heatbed | 101 | 2 | done |
| 08 | door puller | 102-108 | 10 | done |
| 09 | x carriage | 109-115 | 14 | done |
| 10 | xz belts | 116 | 2 | done |
| 11 | stealthburner | 117 | 1 | done |
| 12 | superpinda | 118-121 | 5 | done |
| 13 | front grill and screen | 122-130 | 14 | done |
| 14 | power supply | 131 | 1 | done |
| 15 | electronics | 132-146 | 24 | done |
| 16 | panels | 147-156 | 10 | done |
| 17 | accessories | 157-160 | 10 | done |
| 18 | next steps | 161 | 1 | done |

pages 1-9 (cover, caution, contents, introduction, hardware) and 162 are not steps.

## per-chapter loop

1. transcribe the chapter's pages into `docs/transcripts/NN-name.md`: verbatim text, a
   description of every illustration, the section's parts table
2. find the chapter's parts in `build/assembly.json` by product-tree path, with expected counts
3. write `tools/chapters/NN-name.cjs`: parts, then steps in manual order
4. record "CAD vs manual" and "not drawn" in the transcript
5. `node tools/snap.cjs <chapter>` and compare every snapshot with the manual page

## open for Erik

| item | why it is his |
|---|---|
| where it is hosted and under whose name | not decided yet. branding is kept in one place so it is a small change later |
| tests on the imported viewer and converter | the house rule is tests for everything. upstream ships none. everything written here gets tests. retrofitting a suite onto 5,000 imported lines needs his call |
| wording of the step text | the manual's pages are mostly pictures. the step sentences are written from them and he is the author |

## known issues, not fixed

| issue | where | effect | owner |
|---|---|---|---|
| `auto` works out a wrong axis for a fastener that lies between two axes, and for a heat set insert it can point into the part | `axisOf` in `tools/build-data.cjs` | none in the manual today: the chapters give those movers an explicit vector. `auto` stays unusable for them | Claude, next session |
| an item that is not in the CAD and is used in several steps is counted once per step in the parts list | `renderBom` in `src/app.js` | the XZ alignment tool shows as 2, the threadlocker as 3, optional tape as 2. fixed: a chapter marks such an item `reused`, see `plans/2026-12-23_reused-extras.md` | Claude, next session |
| nothing checks in general that a moving part does not pass through a part that is already installed. one path is pinned by a test (the ADXL mount and its expansion joint), the rest rely on the author thinking the path through | `tests/model.test.cjs` | a wrong travel direction in another step would not fail the build. a general check needs tuning first: screws in modelled threads and parts in tight pockets overlap by design | Claude, next session |
