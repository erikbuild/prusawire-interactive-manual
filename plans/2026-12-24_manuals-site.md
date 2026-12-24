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

- [x] the site repository: a line for this manual on its root page, a row in its README
      (`29444db` on its `main`)
- [x] the publish tests first, seen failing against the script as it was: 17 of 21. then the
      script, taken as it is: 20 of 21, the last one waiting for the folder below
- [x] the browser test for the address first, seen failing on the first address. then
      `CANONICAL`, and the `deploy` script with the site repository and the folder: 21 of 21
- [x] the forwarding page, its tests first: seen failing for the missing page
- [x] `README.md`, `AGENTS.md`, `docs/CHANGELOG.md`
- [x] `npm run build` (the model file is unchanged, `model-12b7261fac.bin`), `npm test` 142 of
      142, `make preflight` clean, commits `e3ac9dc` and `f2c1bfe`, `npm run deploy`. the site
      branch is one commit, `d6fb45f`, "publish prusawire-r1 built from f2c1bfe". the Positron
      folder is the same tree before and after, `ea564a9`
- [x] the live folder is byte-identical to `dist/` (`index.html` 421,370 bytes,
      `model-12b7261fac.bin` 11,034,512 bytes). in headless Chrome it loads and draws the model,
      shows 193 steps, names its new address and opens `#feet-tnuts`, no page errors. the root
      page lists both manuals, and the Positron's page is still byte-identical to its build
- [x] the forwarding page is the only commit of this repository's `gh-pages`, `f9c817d`. in
      headless Chrome `https://erikbuild.github.io/prusawire-interactive-manual/#feet-tnuts`
      lands on `https://manuals.positron3d.com/prusawire-r1/#feet-tnuts` and shows that step.
      the commands of the push are in the Positron manual's plan
- [x] the homepage of the repository, and the record here and in the Positron manual's plan
