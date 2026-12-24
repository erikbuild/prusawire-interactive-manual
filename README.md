# prusawire interactive manual

an animated 3D companion to the [Prusawire 2026.R1 assembly manual](https://github.com/Positron3D/Prusawire/blob/main/Manuals/Prusawire_2026.R1_Assembly_Manual.pdf). every step of the manual is shown on the Prusawire CAD model: the parts of the step fly into place, labelled, with the manual's text and tips beside them and the manual pages they come from. it runs in the browser as a static page with no install. the assembly manual stays the reference: where the two differ, follow the manual.

it is built on the [VORON Trident R2 interactive manual](https://github.com/mairisskuja/voron-trident-r2-interactive-manual) by Mairis Skuja (Iconic FAB). see [CREDITS.md](CREDITS.md).

## links

| what | where |
|---|---|
| this interactive manual | https://manuals.positron3d.com/prusawire-r1/ |
| Prusawire (printer, CAD, manual) | https://github.com/Positron3D/Prusawire |
| Prusawire documentation | https://prusawire.positron3d.com |
| build help | the Positron 3D Discord, `#prusawire-questions`: https://discord.gg/positron |
| how a chapter is written and checked | [docs/writing-a-chapter.md](docs/writing-a-chapter.md) |
| what changed | [docs/CHANGELOG.md](docs/CHANGELOG.md) |

## commands

needs Node 24 (pinned in `.node-version`), [uv](https://docs.astral.sh/uv/) for Python 3.12 and native OpenCascade, [Git LFS](https://git-lfs.com) for the files in `source/`, and Google Chrome for the browser tests.

| command | does |
|---|---|
| `cp npmrc.template .npmrc` | once: npm's install policy for this project (no lifecycle scripts, exact versions, no release younger than 7 days) |
| `npm ci` | installs the build tools from the lockfile |
| `npm run setup` | once: a Python environment in `.venv/` with the locked `cadquery-ocp` |
| `git lfs pull --exclude=""` | once: downloads the STEP and the manual into `source/` (246 MiB). a plain clone leaves pointer files there |
| `npm run step` | reads the STEP in `source/` into `build/assembly.json` (about 3.5 minutes) |
| `npm run build` | simplifies the hardware meshes, builds the model and writes `dist/` |
| `npm run build:all` | `step`, then `build` |
| `npm run serve` | serves `dist/` at http://localhost:8766/ |
| `npm test` | catalog tests, checks of the built model, and a walk through every step in headless Chrome. needs `npm run build` first |
| `npm run deploy` | `npm test`, then publishes `dist/` into the `prusawire-r1` folder of the site repository, [Positron3D/manuals](https://github.com/Positron3D/manuals), whose `gh-pages` branch GitHub Pages serves. the other folders of that branch stay, its root is `site/` of that repository's `main`, and the branch stays one commit. refuses uncommitted changes |
| `make test` | the same suite through the Makefile |
| `node tools/snap.cjs <step id, number, section or chapter>` | renders steps to PNG without a browser, for checking |
| `make preflight` | the repository's audits: gitignore coverage, sensitive files and secrets in git, `.env.example`, npm and Python dependency pins |
| `make install-hooks` | once: installs the two commit hooks |

## the CAD and the manual are in Git LFS

`source/` holds the two files the build reads, stored through [Git LFS](https://git-lfs.com). a plain clone leaves them as small pointer files, because every download counts against the repository owner's LFS bandwidth, and so does a checkout that writes them again, such as a switch to an older commit and back. `git lfs pull --exclude=""` downloads them (246 MiB), or restores them from the local LFS store.

| file | what it is |
|---|---|
| `source/Prusawire 2026.R1_Modeled_Belts.step` | the full Prusawire 2026.R1 assembly, exported from Fusion as STEP on 2026-11-09. 236 MB. the chapters are pinned to this export |
| `source/Prusawire_2026.R1_Assembly_Manual.pdf` | from `Manuals/` in [Positron3D/Prusawire](https://github.com/Positron3D/Prusawire). only chapter authors need it |

`build/` and `dist/` are build output and are not in git. `dist/` is the whole site: `index.html` and one `model-<hash>.bin`. the published copy lives in the `prusawire-r1` folder of the `gh-pages` branch of [Positron3D/manuals](https://github.com/Positron3D/manuals), which `npm run deploy` rewrites as a single commit on every publish. the `gh-pages` branch of this repository holds only the page that forwards from the manual's first address, `src/moved.html`.

## environment variables

| var | required | default | description |
|---|---|---|---|
| `CHAPTERS` | no | all chapters | chapter numbers to build, as `01,02,06`. for checking one chapter with the chapters it depends on |
| `BUILD_OUT` | no | `build` | where `build-data.cjs` writes the model and `snap.cjs` reads it and writes snapshots |
| `CHROME` | no | Google Chrome in `/Applications` | the Chromium-family browser the browser tests and `record-social.mjs` drive |

## key files

| path | purpose |
|---|---|
| `tools/chapters/NN-*.cjs` | one module per chapter of the manual: parts, steps, text, manual pages. edit these to change the manual |
| `docs/transcripts/NN-*.md` | a page-by-page transcript of the manual per chapter, with every "CAD vs manual" decision and what is not drawn |
| `tools/catalog.cjs` | the helpers every chapter uses, and the chapter loader |
| `tools/pulley-alignment.cjs` | stands a pulley alignment tool and its screw on a motor for a pulley step: the one part drawn where the CAD does not have it |
| `tools/step/convert_ocp.py` | reads the STEP assembly into `build/assembly.json` |
| `tools/simplify-hardware.cjs` | simplifies hardware meshes and bought-in assemblies |
| `tools/build-data.cjs` | checks the catalog against the CAD and packs the model |
| `tools/build-page.cjs` | inlines the model description, the renderer and the viewer into `dist/index.html`. the repository and site addresses are set here |
| `tools/snap.cjs` | renders steps to PNG without a browser |
| `tools/record-social.mjs` | records the opening animation as MP4 |
| `tools/teardown/` | the hidden-line renderer used for exports (MIT, Jakub Krehel) |
| `src/` | the page: template, viewer, export worker |
| `tests/` | the test suite and its fixtures |
| `scripts/` | the commit hooks, the audits behind `make preflight`, and the publish to GitHub Pages |
| `AGENTS.md` | notes for coding agents: what the code does not say, and the record of decisions |
| `plans/` | implementation plans |

## commit hooks

| hook | checks |
|---|---|
| `pre-commit` | no secrets in the staged change, and no env files, key files, credential json, registry config (`.npmrc`, `.pypirc`), dumps or source maps |
| `commit-msg` | the subject reads `prefix: lowercase imperative`, 72 characters at most, with one of the prefixes `checkpoint`, `feat`, `fix`, `refactor`, `wip`, `docs`, `style`, `perf`, `test`, `infra`, `schema`, `chore`. a `feat`, `fix`, `perf`, `schema` or `infra` commit carries a `Changelog:` trailer and stages its entry in `docs/CHANGELOG.md`. no `Co-Authored-By` |

## what the page does

- **steps:** play, scrub or replay each step. jump between chapters. *Auto* plays through the build
- **exploded view:** pull the whole printer apart along its assembly paths with the spacing slider
- **parts:** click any part to see its name and jump to the step that installs it. isolate or recolour it. *Configure* lists the parts and hardware
- **navigation:** drag to orbit, scroll to zoom, right-drag or the hand tool (H) to move the drawing
- **display:** linework styles, filled or outline parts, filament colours, line colour, light and dark mode. *Reduce motion*, in Display and as the speed-lines button left of the light/dark button, opens each step assembled, holds the camera still and shows the assembled printer on the front page in place of the loop. it starts at the system's reduce-motion setting
- **export:** save the current view as SVG, PNG or PDF (A3 hidden-line drawing)
- **deep links:** every step has its own address, for example `#feet-tnuts`

the CAD has no wires, so wiring and layout steps highlight the parts involved and point to the manual page.

## how it is made

- **geometry:** the Prusawire 2026.R1 CAD assembly, read with native OpenCascade: 1,600 unique solids placed 2,790 times. hardware meshes and bought-in assemblies are simplified to within 0.05 mm of the CAD. the frame, the extrusions and the printed parts keep full detail
- **steps:** each chapter is a module that picks parts from the CAD product tree and describes the manual's steps: which parts move, from where, the camera, the text, the tips and the manual pages. every pick states how many instances it expects, so the build stops when the CAD no longer matches. a tool the manual uses and takes away again, like the pulley alignment tool, is drawn in its step only
- **records:** `docs/transcripts/` holds a page-by-page transcript of the manual for every chapter, a "CAD vs manual" section for every place the CAD settles or differs from the manual, and a "not drawn" list
- **rendering:** three.js line art in the browser. exports use the teardown hidden-line renderer

## license

GPL-3.0, the same as Prusawire and as the interactive manual this is built on. see [LICENSE](LICENSE). third-party parts and their licenses are listed in [CREDITS.md](CREDITS.md).
