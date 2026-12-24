# the manual moves to manuals.positron3d.com/prusawire-r1

Erik, 2026-12-24: "add in the prusawire now, you can commit there". the interactive manuals of
Positron 3D live under one address, in folders of the site repository `Positron3D/manuals`.
the Positron V3.2 manual went there first, the same day. this manual follows.

| | address |
|---|---|
| from now on | https://manuals.positron3d.com/prusawire-r1/ |
| until now, and forwarding from now on | https://erikbuild.github.io/prusawire-interactive-manual/ |

the design, its decisions, the review of the publish script and what the review left as it is
are in `plans/2026-12-24_manuals-site.md` of `erikbuild/positron32-interactive-manual`, and are
not repeated here.

## what is ported

| from the Positron manual | what | changed for this manual |
|---|---|---|
| `scripts/publish-pages.sh` at `655e184` | the publish into one folder of the site repository's `gh-pages`, which keeps the other folders and takes the root from `site/` of that repository's `main` | nothing: the script names no manual |
| `tests/publish-pages.test.cjs` | its 21 tests | the two folder names change places: this manual's is `prusawire-r1`, the other one in the tests `positron-32` |
| the browser test for the page's own address | the page links to its repository and its issues, and names its address | this manual's addresses |
| `src/moved.html`, `tests/moved-page.test.cjs` | the page left at the first address, which forwards and keeps the step | this manual's name and addresses |

the publish script and its tests were the same in both repositories before the change, so both
files are taken as they are.

## decisions

| decision | reason |
|---|---|
| the folder is `prusawire-r1` | Erik's words: "/prusawire-r1 actually" |
| `REPO_URL` stays `erikbuild/prusawire-interactive-manual` | the source does not move, only the built site |
| a test ties the folder of `npm run deploy` to the address the page names | a ported script with the other manual's folder would publish over that manual and exit 0 |
| the commits are Claude's | Erik, 2026-12-24: "you can commit there" |

## steps

- [ ] the site repository: a line for this manual on its root page, a row in its README
- [ ] the publish tests first, seen failing against the script as it is. then the script
- [ ] the browser test for the address first, seen failing. then `CANONICAL`, and the `deploy`
      script with the site repository and the folder
- [ ] the forwarding page, its tests first
- [ ] `README.md`, `AGENTS.md`, `docs/CHANGELOG.md`
- [ ] `npm run build`, `npm test`, commit, `npm run deploy`. the Positron folder is the same
      tree before and after
- [ ] check the live folder against `dist/` and in headless Chrome
- [ ] push the forwarding page to this repository's `gh-pages`, and follow an old address with
      a step in headless Chrome
- [ ] the homepage of the repository, and the record here and in the Positron manual's plan
