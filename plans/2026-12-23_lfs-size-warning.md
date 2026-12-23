# pre-commit: measure a staged file's size in the index

the pre-commit hook warns "consider git lfs or .gitignore" about the two files in `source/`,
which are in Git LFS. the warning is wrong: git stores their 134-byte pointers.

## cause

the large-file check (`scripts/pre-commit`, check 3) measures the file in the working tree with
`wc -c`. the hook's other checks read each staged file from the index (`git cat-file blob
":0:$file"`), because the working tree can differ from what is committed. for a file in Git LFS
the index holds the pointer, and the working tree holds the whole file.

## decisions

| decision | reason |
|---|---|
| the check measures the staged blob with `git cat-file -s ":0:$file"` | it measures what the commit holds, as the secret scan reads it. a file in LFS is its pointer there, so no LFS-specific branch is needed |
| not: skip files whose `filter` attribute is `lfs` | it fixes the LFS case only, and leaves the check measuring the working tree |
| the `[ -f "$file" ]` guard goes | it read the working tree too. an entry that is not a blob, such as a submodule, makes `cat-file -s` fail, which counts as size 0. the secret scan already blocks such an entry |

## steps

- [x] tests first in `tests/repo-config.test.cjs`: a staged file over 2 MB draws the warning, a
      large file staged through Git LFS does not, and a file staged large and then shrunk in the
      working tree still does. the last two seen failing: the LFS file drew the warning, the
      shrunk file drew none
- [x] the check in `scripts/pre-commit`. a submodule entry in a scratch index measures 0
- [x] `docs/CHANGELOG.md`, the known issue in `plans/2026-12-23_source-in-lfs.md`
- [x] `npm test` 89 of 89, `make preflight` clean, `make install-hooks` updated this clone's hook
- [ ] Erik commits
