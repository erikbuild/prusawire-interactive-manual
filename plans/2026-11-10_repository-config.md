# repository config: fit to this project, agent config kept local

the repository's configuration is cut down to what a static JS + Python build uses, and it
splits in two: the checks and commit hooks are committed, the agent configuration in
`.claude/` stays on the owner's machine.

## decisions

| decision | reason |
|---|---|
| `.claude/` is not in git | owner's call. the agent rules, hooks and review setup are not published. it is one `.gitignore` line |
| nothing committed may read a file under `.claude/` | a clone has no `.claude/`. the Makefile, `scripts/` and the commit hooks must run there |
| `CLAUDE.md` sits at the repository root | the import of `AGENTS.md` has to work in a clone |
| no push-time gate. the npm pin check and the python lock check sit in `scripts/audit/` | `make preflight` runs every `scripts/audit/check-*.sh`, so both checks have a caller |
| the required `.gitignore` patterns live in the audit script | one home for the list |
| the names of files that must not be in git live in `scripts/lib/sensitive-names.sh` | the pre-commit hook and the tracked-files audit each had a list, and each blocked names the other let through |
| the pre-commit hook blocks every staged dump, `.npmrc` and `.pypirc` | this project has no SQL, and both registry files are ignored by git anyway. no folder is exempt and no file is judged by its content |
| the pre-commit hook scans each staged file whole, from the index | a diff shows no lines for a binary file or a pure rename, and the working tree can differ from what is committed |
| the commit-msg hook always refuses `Co-Authored-By` | a committed hook cannot take its settings from `.claude/` |
| `.editorconfig` and `.gitattributes` name the file types this repository holds | `tools/teardown/` is marked vendored and keeps its upstream formatting |

## what is committed

| path | purpose |
|---|---|
| `.editorconfig`, `.gitattributes`, `.gitignore` | editor and git settings |
| `.env.example`, `npmrc.template` | the build's variables, and npm's install policy to copy to `.npmrc` |
| `Makefile` | `install-hooks`, `preflight`, `test` |
| `scripts/pre-commit`, `scripts/commit-msg`, `scripts/install-hook.sh` | the commit hooks and their installer |
| `scripts/audit/check-*.sh`, `scripts/lib/` | the audits: gitignore coverage, tracked sensitive files, secrets in history, env example, npm pins, python locks |
| `AGENTS.md`, `CLAUDE.md` | project notes for coding agents, and the import that loads them |
| `tests/repo-config.test.cjs` | 27 tests for the audits, both hooks, the installer, and the rule that nothing committed names a path under `.claude/` |

## steps

- [x] tests first: `tests/repo-config.test.cjs`, seen failing before each change
- [x] committed side: `.gitignore`, the gitignore audit, the pin checks under `scripts/audit/`, `commit-msg`, `pre-commit`, `install-hook.sh`, Makefile, `.editorconfig`, `.gitattributes`, `npmrc.template`
- [x] reinstall the git hooks through `make install-hooks`
- [x] local side: the review script under `.claude/scripts/`, rules and commands that pointed at removed files
- [x] `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/CHANGELOG.md`
- [x] review, three passes (below), every fix with a test seen failing first
- [x] mutation checks: each fix undone in turn, its test seen failing, restored
- [x] verify: `npm test` 74 of 74, `make test` the same, a dry run of the hook and of every audit on a committed copy of the tree under the stock macOS bash

## review

codex (gpt-6.1-sol, high effort), three passes over the working tree.

| pass | scope | found | done |
|---|---|---|---|
| 1 | the whole configuration change | 9: renamed files skipped by the hook, registry files read from the working tree, quoted non-ascii paths, `.pypirc` passwords, matched secrets printed, a history exemption that hid a second secret on the same line, a dangling symlink as hook, `min-release-age=0` accepted, `*.env` blocked by the audit only | all fixed |
| 2 | the hook, the audits, the installer, the npm check | 5: secrets in binary files missed by the hook and by the history audit, an `.npmrc` section fooling the npm check, `.env.*.example` exempt, the security-key ssh names missing | all fixed |
| 3 | the hook, the audits, the npm check | 6, below | 4 fixed, 2 recorded |

what codex reported as holding in pass 3: scanning from the index for added, copied, modified and renamed paths in
text and binary content, 35 forbidden-name cases, the shared name list, no matched secret
printed, the stock macOS bash and BSD grep, and a hundred-file commit in under four seconds.

the four fixes of pass 3 (a file name with a backslash cut the hook's message short, the
gitleaks output went to a predictable path in `/tmp`, the history audit passed when it could
not read a file, both audits searched only below the current folder) are tested and
mutation-checked. they have not been through a further review pass.

## known issues, not fixed

| issue | consequence | what it would take |
|---|---|---|
| `scripts/lib/check_npm_pins.py` reads `.npmrc` with its own parser. a quoted key (`"min-release-age"=0`) overrides the plain one for npm and is not seen by the check | the person who owns the machine can hide a weaker npm policy from a check they run themselves. no path from outside | ask npm for the values in effect (`npm config get`) instead of parsing the file. that also brings the user-level config and the environment into the check, which is a change of what the audit means. owner's decision |
| `scripts/audit/check-secret-history.sh` searches with `git grep`, which does not read the target text of a committed symbolic link | a secret written as the target of a symlink is not found in history. the pre-commit hook does block it | list every reachable blob and scan each once. a rewrite of the audit |

## open for the owner

| what | why |
|---|---|
| `cp npmrc.template .npmrc` | `make preflight` fails on the npm pin check until `.npmrc` exists. the agent may not write that file |
| a fourth review pass | the pass 3 fixes are small and tested, and each pass has found less. `/review` runs one |
