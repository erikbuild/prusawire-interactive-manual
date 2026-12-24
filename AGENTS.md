# project

**this file is for what an agent cannot figure out from reading the code.**

the interactive assembly manual for the Prusawire 2026.R1: a static web page that plays every
step of the Prusawire assembly manual on the CAD model. the build reads a STEP export of the
whole printer with OpenCascade, the chapter modules pick parts out of the CAD product tree and
describe the manual's steps, and the result is packed into `dist/` (one html file and one
model binary). it is an adaptation of the VORON Trident R2 interactive manual by Mairis Skuja
(Iconic FAB), GPL-3.0.

## apps

| path | app | stack | role |
|---|---|---|---|
| `.` | interactive manual | node 24 (commonjs build tools), python 3.12 through uv (STEP reader), three.js in the browser | the build tools, the chapters and the page |

- there are no deployment manifests: `dist/` is a static site, published by `npm run deploy`
  into the `prusawire-r1` folder of the site repository `Positron3D/manuals`, whose `gh-pages`
  branch GitHub Pages serves

## what the code does not say

| fact | consequence |
|---|---|
| `source/` is in Git LFS, and `.lfsconfig` makes git write pointer files there on every checkout that writes them: a plain clone, and a switch to a commit from before `source/` was tracked and back, also on a machine that has the files. the STEP is a Fusion export of the Prusawire CAD (236 MB) that only the CAD's owner can produce, and the chapters are pinned to it | run `git lfs pull --exclude=""` before `npm run step` and after such a switch: a pointer file is not a STEP. the pull takes the files from `.git/lfs/objects` when they are there. a new export replaces the file in the same commit as the chapter picks it needs |
| a chapter pins itself to the CAD by product-tree names and instance counts | a re-export with renamed or re-nested components stops the build on purpose. fix the chapter's picks. never loosen a count to get a green build |
| `tools/teardown/` is vendored third-party code (MIT, Jakub Krehel) | keep it byte-identical to its upstream. no house headers, no reformatting |
| `src/app.js`, `src/page.html`, `src/export-worker.js`, `tools/build-*.cjs`, `tools/snap.cjs`, `tools/simplify-hardware.cjs`, `tools/step/convert_ocp.py` and `tools/record-social.mjs` are adapted copies from `mairisskuja/voron-trident-r2-interactive-manual` at `7c8e868` | a later viewer fix upstream is ported by diffing against that commit. keep changes to these files small so the diff stays readable |
| the manual, not this page, is the reference for the build | a step never says more than the manual page and the CAD support. differences go in `docs/transcripts/` under "CAD vs manual" |
| `.claude/` is not in git | a clone has no agent rules, hooks or review setup. the Makefile, `scripts/` and the commit hooks must run without it. `tests/repo-config.test.cjs` fails when one of them names a path under `.claude/` |

## shared memory

the durable record of decisions that a future reader cannot reconstruct from the code. one
dated line each, newest first.

apply the two-search test: **if a future reader could find it with two greps, leave it out.**
installed a dep, added a log line, fixed a typo - the diff shows those. what belongs here is
the decision, the constraint that forced it, the alternative rejected, and the measurement
nobody will repeat.

- 2026-12-24 - the manual lives at https://manuals.positron3d.com/prusawire-r1/, a folder of the
  site repository `Positron3D/manuals`, beside the Positron V3.2 manual. GitHub Pages serves
  one custom domain from one repository, so both built sites are published into one: each
  manual's publish replaces its own folder, keeps the others, and writes the branch as one
  commit. the publish script and its tests are ported from
  `erikbuild/positron32-interactive-manual` at `655e184`, where the design, its review and
  what the review left alone are recorded. the first address forwards and keeps the step.
  owner's call.
- 2026-12-24 - the pulley alignment tools are drawn standing on the motors in the three pulley
  steps, though the CAD has them lying on the bed: the one place where a part is drawn
  somewhere the CAD does not have it. the place comes from the tool's screw hole, the motor's
  screw hole and the shaft, and `tests/model.test.cjs` checks it against the motor and the
  CAD's pulley (the lip of the notch sits in the middle of the teeth to 0.1 mm). on the Z
  motor the tool is on the hole that turns the Z mark up: seen from the end of the shaft with
  the connector down, the upper right one, not the upper left one p.49 draws. rejected:
  waiting for a CAD export with the tools on the motors. owner's call.
- 2026-12-23 - `source/` (the 2026-11-09 STEP export the chapters are pinned to, and the
  manual PDF, 246 MiB together) is in Git LFS in the public repository, so the export
  outlives the machines it was on. `.lfsconfig` keeps it out of a plain clone: GitHub Free
  includes 10 GiB of LFS download a month, charged to the repository owner, about 40 full
  clones. rejected: keeping it private (Dropbox or a private repository), and downloading it
  on every clone. owner's call.
- 2026-12-18 - the site is published at https://erikbuild.github.io/prusawire-interactive-manual/
  from an orphan `gh-pages` branch that `scripts/publish-pages.sh` replaces with one
  force-pushed commit, built and pushed from the machine with the STEP. rejected: a release
  asset deployed by an Actions workflow, which keeps built files off every branch but adds a
  workflow and a release per publish. the repository is made public. the 2026-07-15 STEP
  export (417 MB, 2,156 unique solids, 4,140 instances) is not the export the chapters are
  pinned to and stops the build in chapter 03. owner's call.
- 2026-11-10 - the agent configuration (`.claude/`: rules, hooks, review setup) stays on the
  machine it is used on and is not published. the checks a clone needs are committed instead:
  the Makefile, `scripts/` and the two commit hooks. the push-time gate was dropped, and the
  dependency pin checks it ran moved into `scripts/audit/` so `make preflight` still runs
  them. owner's call.
- 2026-11-09 - `dist/` stays out of git although upstream commits it: it is build output, one
  10 MB model binary per build, and `scripts/audit/check-gitignore-coverage.sh` requires it
  ignored. publishing therefore needs a build step, and the build needs
  `build/assembly.json`, which only a machine with the STEP can make. where the page is
  published and under whose name is not decided: `REPO_URL` and `CANONICAL` in
  `tools/build-page.cjs` are empty until it is. owner's call.
- 2026-11-09 - every chapter is a `{chapter, steps}` module in `tools/chapters/`. upstream
  keeps its first two chapters inside `catalog.cjs` with a chapter-title table beside them.
  changed so a chapter is one file and its title has one home.
- 2026-11-09 - built on a plain file copy of the upstream interactive manual at `7c8e868`,
  not a merge of its history. the merge would have brought the Trident chapters and every
  10 MB `dist/` blob upstream ever committed. owner's call: copy it in, adapt it minimally.
