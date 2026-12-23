# github pages: publish the manual and make the repository public

the manual is served from GitHub Pages at https://erikbuild.github.io/prusawire-interactive-manual/
and the repository `erikbuild/prusawire-interactive-manual` becomes public.

## decisions

| decision | reason |
|---|---|
| the site is built on the machine that has the STEP and pushed from there | no CI can build it: `source/` is not in git and `build/assembly.json` needs the STEP |
| Pages serves an orphan `gh-pages` branch that holds `dist/` as one force-pushed commit | owner's call. no workflow, no release per publish. the remote keeps only the current build (about 10 MB), so the history does not grow with every publish. a default clone downloads that branch too |
| `main` keeps `dist/` ignored | the gitignore audit requires it, and the published files live only on `gh-pages` |
| `scripts/publish-pages.sh` writes the commit with a temporary index | the working tree, the index and the checked-out branch are left alone. no `git checkout`, no worktree |
| the publish refuses a working tree with uncommitted changes, and the commit names the `main` commit it was built from | the live site can always be traced to a commit |
| `.nojekyll` is added to the published tree | Pages serves the files as they are, without a Jekyll build |
| `npm run deploy` runs `npm test` before the publish | the browser walk and the model checks run against the `dist/` that is about to go out |
| the site address is `erikbuild.github.io/prusawire-interactive-manual` | owner's call. no DNS. `REPO_URL` and `CANONICAL` in `tools/build-page.cjs` are set to it |
| the repository is made public before Pages is turned on | Pages on a private repository needs a paid plan |

## steps

- [x] tests first: `tests/publish-pages.test.cjs` against a scratch repository with a bare remote, seen failing
- [x] `scripts/publish-pages.sh`, `npm run deploy`. 7 of 7, and each guard mutated in turn
      (force push, `.nojekyll`, the clean-tree check, untracked files, the `index.html` check,
      the move to the top folder) makes a test fail
- [x] `REPO_URL` and `CANONICAL` in `tools/build-page.cjs`
- [x] `README.md`, `AGENTS.md` shared memory, `docs/CHANGELOG.md`
- [x] `tools/step/convert_ocp.py` creates the folder of its output (owner's call: fixed on this
      branch). a fresh clone has no `build/`, and `npm run step` stopped with `FileNotFoundError`.
      the trial below only got past it because `tests/snap.test.cjs` had made `build/` first.
      `tests/step.test.cjs` converts a one-box STEP, each half of the fix mutated makes a test fail
- [x] build `dist/` from the STEP, `npm test` green. the 2026-07-15 export stops `build:data` at
      `/XZ Block - Left:1\/.*\[a\]_x_block_rear/: expected 1 instances, found 4`. the 2026-11-09
      export Erik copied into `source/` builds: 1,600 unique solids, 2,790 instances, 193 steps,
      `dist/model-ab74183f0a.bin` 10.36 MB. `npm test` 83 of 83, `make preflight` clean. built
      with Node 26.13.0: the pinned Node 24 is not installed on this Mac
- [x] Erik commits: approved, committed as `c197898`, fast-forwarded onto `main` and pushed
- [x] make the repository public and set its homepage
- [x] `npm run deploy`, then turn on Pages from `gh-pages`. GitHub turned Pages on by itself when
      the branch arrived in the public repository: source `gh-pages` at `/`, HTTPS enforced
- [x] check the live page and its model file over https. both are byte-identical to `dist/`.
      Pages serves the already-gzipped model file with `content-encoding: gzip` on top, the
      browser removes that layer and the page decompresses the file itself. in headless Chrome
      the live page loads and draws the model, shows 193 steps, opens `#feet-tnuts`, no errors

## open for Erik

| item | why it is his |
|---|---|
| which STEP the published build is made from | the chapters are pinned to the 2026-11-09 export (236 MB). this Mac has only the 2026-07-15 release export (417 MB) in Dropbox |
| the commit | only Erik commits |
