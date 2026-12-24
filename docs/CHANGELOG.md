# changelog

## 2026-12-24

### added

- display: a *Reduce motion* switch. with it on, each step opens assembled, the camera jumps to each step's view instead of turning and zooming to it, the front page does not loop and the last step does not turn the printer or drop confetti. Replay still plays a step's move. it starts at the system's reduce-motion setting, which turned all of this off before, and *Reset everything* keeps it
- top bar: a Reduce motion button left of the light/dark button, a second place for the Display switch. speed lines, crossed out and orange while motion is reduced

- steps: the three pulley steps draw the pulley alignment tool standing on the motor and the M3x30 SHCS that holds it, as pp. 43, 49 and 70 show. the tool comes down the shaft onto the motor's face, the screw goes in, and the pulley slides on with its teeth level with the tool's notch. the two show in that step only. the CAD has the tools lying on the bed, so their place on the motor is worked out from the tool's screw hole and the motor's, and checked against the pulley. the parts list shows both tools as drawn items, and the Y step is seen from the side p.70 draws
- chapters: a part can be `temporary` (shown only in the step that moves it, counted once, borrowing its CAD instances) and can have a `placement` that draws it somewhere else than where the CAD has it

### changed

- site: the manual lives at https://manuals.positron3d.com/prusawire-r1/, a folder of the site of Positron 3D's interactive manuals. `npm run deploy` publishes into that folder of the site repository, [Positron3D/manuals](https://github.com/Positron3D/manuals), leaves the other manuals' folders as they are, takes the root of the site from `site/` of that repository's `main`, and keeps its `gh-pages` branch at one commit. a publish is refused when that branch changed while it was being made, and stops when it cannot read what the branch holds
- site: the first address, https://erikbuild.github.io/prusawire-interactive-manual/, forwards to the new one and keeps the step named after the `#`
- front page: with *Reduce motion* on it shows the printer assembled, the loop's first frame, where it showed the exploded view at 70% spacing. turning it on while the loop plays jumps to that picture, also when the system setting turns it on, and turning it off starts the loop from it. a view or a spacing the viewer has set is left alone

## 2026-12-23

### added

- site: `npm run deploy` runs the tests and publishes `dist/` to GitHub Pages at https://erikbuild.github.io/prusawire-interactive-manual/, as the only commit of the `gh-pages` branch. it refuses a working tree with uncommitted changes, and the commit names the commit the site was built from
- repository: the STEP export the chapters are pinned to and the assembly manual PDF are in `source/` through Git LFS. a plain clone leaves pointer files there, and `git lfs pull --exclude=""` downloads them (246 MiB)

### changed

- page: the source and issue links point to https://github.com/erikbuild/prusawire-interactive-manual, and the page names its Pages address as canonical

### fixed

- build: `npm run step` creates the folder of its output, so it runs on a fresh clone. it stopped with `FileNotFoundError` when `build/` did not exist yet
- repository: the pre-commit hook measures a staged file's size in the index, where its other checks read it. a file stored in Git LFS no longer draws the large-file warning, and a file staged large and shrunk in the working tree afterwards still does
- parts list: a tool or supply that several steps use is counted once, at the most one step needs, instead of once per step. the blue threadlocker showed 3, the optional tape and the XZ alignment tool 2 each. a chapter marks such an item `reused: true` in `extras`

## 2026-11-10

### added

- repository: `make install-hooks` installs a pre-commit hook that blocks secrets and files that must not be in git (env files, keys, credentials, registry config, dumps), and a commit-msg hook that checks the message format. `make preflight` audits the gitignore, the tracked files and history for secrets, `.env.example`, and the npm and Python dependency pins

## 2026-11-09

### added

- manual: the whole Prusawire 2026.R1 assembly manual as animated steps on the CAD model. 18 chapters, from the frame to the spool holder (manual pp. 10-161), each step with the manual's text, its tips and the pages it comes from
- records: a page-by-page transcript of the manual for every chapter in `docs/transcripts/`, with every "CAD vs manual" decision and what is not drawn. `docs/transcripts/00-whole-model.md` accounts for every solid of the CAD
- records: `docs/manual-findings.md` lists where the assembly manual disagrees with itself or with the CAD, and the questions for its author
- viewer: a step can hide parts that cover the action, as the manual's own drawings leave them out (`hide`). the front deck panel steps use it to show the deck under the heatbed
- viewer: a built sub-assembly can be moved again on the bench and stays off the printer until a step carries it there. the extrusion sliding into the right XZ block (manual p.36) uses it
- parts panel: a part made of unnamed CAD bodies or of many solids shows the name of its component instead of a body reference
- build: `npm test` runs the catalog tests, the checks of the built model against the manual's table of contents, and a walk through every step in headless Chrome
- docs: `docs/writing-a-chapter.md` describes how a chapter is written and checked

### changed

everything below is against the VORON Trident R2 interactive manual this project is built on (see `CREDITS.md`).

- chapters: every chapter is a module of its own in `tools/chapters/`, with its title in the module. `tools/catalog.cjs` keeps the shared helpers and the loader
- build: the hardware simplifier knows Prusawire's part names and also simplifies the bought-in assemblies the CAD models down to the component (circuit boards, power supply, display, toolhead, spools)
- build: `dist/` is build output and is not committed. the STEP is a local export in `source/` and is not downloaded
- build: the Python dependency is locked (`pyproject.toml`, `uv.lock`) and installed with `uv sync --frozen`
- page: Prusawire's name, colours, credits and links. the source and issue links appear once a repository address is set in `tools/build-page.cjs`
- `tools/record-social.mjs`: Prusawire's title and file names, and the site address in the caption comes from `--site`
