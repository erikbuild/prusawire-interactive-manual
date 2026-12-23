# source in git lfs: keep the STEP export and the manual with the code

`source/` goes into the repository through Git LFS, so the STEP export the chapters are pinned
to is kept with them and any machine can run the whole build.

## decisions

| decision | reason |
|---|---|
| `source/` (the 2026-11-09 STEP export, 236 MB, and the assembly manual PDF, 22 MB) is tracked through Git LFS | owner's call: keep the pinned export for the future. it exists only on the owner's machines, and the 2026-07-15 export does not build |
| both files are published in the public repository | owner's call. both are GPL-3.0 (`CREDITS.md`) |
| a committed `.lfsconfig` sets `lfs.fetchexclude = source/**`: a plain clone leaves pointer files in `source/` | owner's call. GitHub Free includes 10 GiB of LFS download a month, charged to the repository owner. `source/` is 246 MiB, so about 40 full clones a month would use it up |
| `git lfs pull --exclude=""` downloads `source/` | tried on a scratch clone: a plain `git lfs pull` keeps the exclude and leaves pointers. `--exclude=""` replaces it, and the working tree stays clean afterwards |
| every file under `source/` goes to LFS (`source/**` in `.gitattributes`), not only `*.step` and `*.pdf` | one rule for the folder. a later source file of another type cannot land in git history as a plain blob |
| the gitignore audit no longer requires `source/` | the folder is tracked now |
| the pre-commit hook is not changed | its large-file check reads the working tree and warns "consider git lfs" also for a file that is in LFS. a warning, not a block. recorded below |

## steps

- [x] tests first in `tests/repo-config.test.cjs`, seen failing:
      a plain clone of a scratch repository with this repository's `.gitattributes` and
      `.lfsconfig` leaves `source/` as pointers, the README's pull command brings the files,
      and this repository tracks the two files in `source/` as LFS pointers. without the
      `fetchexclude` line, and without the `.gitattributes` rule, the clone test fails
- [x] `.gitattributes`, `.lfsconfig`, `.gitignore`, the gitignore audit
- [x] `git lfs update` for this clone's push hook, then `git add source/`. the staged entries
      are pointers of 134 and 133 bytes
- [x] `README.md`, `AGENTS.md`, `CREDITS.md`, `docs/CHANGELOG.md`, `docs/writing-a-chapter.md`
- [x] `npm test` 86 of 86, `make preflight` clean. the pre-commit hook passes, with the two
      large-file warnings recorded below
- [x] Erik approves the commit and push: `d0ab3d2`, 258 MB uploaded to LFS
- [x] after the push: a fresh clone from GitHub gets pointers of 134 and 133 bytes, and
      `git lfs pull --exclude=""` brings both files in 12 s, sha256 equal to their LFS ids
      (`f438fdf1…` the STEP, `25c5545b…` the PDF), working tree clean
- [x] found on the way: `git switch main` from the branch went through the old `main`, where
      `source/` was untracked. git removed the files, and the fast-forward wrote them back as
      pointers because of `fetchexclude`, here on the machine that has them. the objects were
      in `.git/lfs/objects`, and `git lfs pull --exclude=""` restored both with matching sha256.
      `AGENTS.md` and `README.md` say so

## known issues, not fixed

| issue | consequence |
|---|---|
| the pre-commit hook's large-file check warns about files in LFS | a misleading "consider git lfs" warning on a commit that changes `source/`. fixed: the check measures the staged blob, see `plans/2026-12-23_lfs-size-warning.md` |
| the hook's secret scan and the history audit read the LFS pointer, not the file | the STEP and the PDF are not scanned for secrets. both are published CAD and documentation |
