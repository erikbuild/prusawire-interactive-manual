# parts list: count a reused non-CAD item once

the parts list adds up every step's `extras` (items used but not in the CAD). a tool or a
supply that several steps use is counted once per step: the blue threadlocker shows 3, the
optional tape 2, the XZ alignment tool 2. each is one item.

## cause

`renderBom` in `src/app.js` sums `qty` over every step for each extra name. that is right for an
item a step uses up (a screw, a nut, a zip tie, a piece of tape) and wrong for one that is used
again (a printed tool, a bottle of threadlocker, a roll of tape). the step data does not say
which an extra is.

| extra | steps | listed | should be |
|---|---|---|---|
| Blue threadlocker (Loctite 242) | xz-x-pulley, xz-z-pulley, y-motor-pulley, 1 each | 3 | 1 |
| Tape (optional) | y-rod-bl-nuts, y-rod-br-build, 1 each | 2 | 1 |
| XZ alignment tool | xz-x-pulley, xz-z-pulley, 1 each | 2 | 1 |
| Y alignment tool, MGN12 rail guide (2), piece of tape, M3 hex nut, M3x30 SHCS | one step each | right | unchanged |

## decisions

| decision | reason |
|---|---|
| a chapter marks an extra that is used again with `reused: true`. the parts list counts it once, at the largest `qty` any one step gives it. every other extra adds up over the steps | owner's call. the kind cannot tell them apart: tools are reused, but `misc` holds both the threadlocker and the zip ties and wires the chapter guide names as extras, which are used up |
| marked: the two alignment tools, the MGN12 rail guide, the threadlocker, the optional tape | each is a tool or a supply that is not used up. the piece of tape, the M3 hex nut and the M3x30 SHCS stay as they are |
| the change in `renderBom` is one line | `src/app.js` is an adapted upstream copy: the diff stays small |
| a test over the built model requires every step that names an extra to agree on `reused` | the parts list keys an extra by name. a name marked in one step and not in another would be counted by two rules |
| the page test that checks the adding up serves the built page with two extras added to its step data | no extra in the chapters is used up in more than one step, so the real data cannot show the sum. the test runs the page's own code on that data |

## steps

- [x] tests first, seen failing: in `tests/e2e.test.cjs`, the parts list of the built page counts
      the threadlocker, the optional tape and the XZ alignment tool once each (it showed 3 for
      the threadlocker), and a page with a used-up extra in two steps and a reused one in two
      steps adds up the first and not the second (the reused one showed 3 for 2). in
      `tests/model.test.cjs`, every step that names an extra agrees on `reused`: it holds on the
      data before and after, and fails with one threadlocker left unmarked
- [x] `renderBom` in `src/app.js`. counting every extra once makes the adding-up test fail
- [x] `reused: true` in chapters 03, 04 and 06, `docs/writing-a-chapter.md`
- [x] `npm run build` (the model file is unchanged, `model-ab74183f0a.bin`), `npm test` 92 of 92,
      `make preflight` clean
- [x] `docs/CHANGELOG.md`, the known issue in `plans/2026-11-09_prusawire-interactive-manual.md`
- [x] Erik commits: approved, `93546a7` on `main`, pushed
- [x] publish: `npm run deploy` (92 of 92), the site built from `93546a7`. the live page is
      byte-identical to `dist/index.html`, and its parts list in headless Chrome shows the
      threadlocker, the optional tape and the XZ alignment tool once each, no page errors
