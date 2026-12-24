# display: a Reduce motion switch

a viewer of the live site asked for a way to turn off the "flying around". the page already
turns off all of its motion when the system's "reduce motion" setting is on, but it has no
switch of its own. this adds one to the Display panel. Erik approved the design on 2026-12-24.

## what moves today, and what the switch turns off

| motion | where | with the switch on |
|---|---|---|
| the camera turns and zooms to each step's view over 0.9 s | `animateCameraTo` | it jumps |
| the new parts travel in from outside | `goStep` | the step opens assembled. Replay still plays the move |
| the front page turns and explodes the printer in a loop | `startIntro` | it holds still |
| the last step turns the printer and drops confetti | `startFinale`, via `goStep` and Replay | neither |
| the panel switches slide | the css rule for `prefers-reduced-motion` in `src/page.html` | they flip |

the four places in `src/app.js` that read `matchMedia('(prefers-reduced-motion: reduce)')` read
the switch instead. the spinning icon on the Auto button is left as it is: the system setting
does not stop it either.

## decisions

| decision | reason |
|---|---|
| one switch for all of the motion, not a camera-only switch | owner's call. a camera-only switch answers one reading of "flying around". this one answers every reading, at the cost of steps opening assembled |
| `prefs.motion` is `'system'`, `'reduce'` or `'full'`, default `'system'`. the switch shows the effective state. flipping it to what the system says goes back to `'system'` | the light/dark button works this way. a viewer who never touches it keeps following the system, and the saved preferences hold only what differs from the defaults |
| the root element carries `data-motion="reduce"` or `"full"` when the switch differs from the system, and the css rule reads it the way the colour rules read `data-theme` | the switch then turns the css transitions off and on too. no attribute when following the system, so the media query still does the work |
| flipping the switch on stops the front-page loop, the finale's turning and its confetti at once. a step's move already under way finishes | what keeps moving after the switch is flipped is the loop and the turning: they never end. a step's move ends within seconds |
| Reset everything keeps the choice, like light and dark | a reset that brings the motion back to someone who turned it off would be a surprise |
| the change to `src/app.js` and `src/page.html` is as small as it can be | both are adapted upstream files |
| the browser helper pins `prefers-reduced-motion: no-preference` for every page, and a page can ask for another value at open or later | a test must not depend on the machine's own setting, as with the colour scheme |
| each new test serves `dist/` on a port of its own | the choice is saved per origin. a test that leaves it on must not slow down or change another test |

## names

- `src/app.js`: `defaults.motion = 'system'`. `const motionMql = matchMedia('(prefers-reduced-motion: reduce)')`.
  `reducedMotion()` returns a boolean: `motionMql.matches` when `prefs.motion` is `'system'`,
  otherwise `prefs.motion === 'reduce'`. in `bindOptions`, `sync()` sets `#opt-motion` and the root
  attribute, and listens for `motionMql` changes
- `src/page.html`: the last row of Display, `Reduce motion` with the subtitle
  `Steps open assembled, the camera jumps`, checkbox `#opt-motion`
- `tests/support/browser.cjs`: `open(url, {width, height, media})`, where `media` is an object
  of media features such as `{'prefers-reduced-motion': 'reduce'}`, and `page.emulateMedia(media)`
  for a change after the page is open

## tests, in `tests/e2e.test.cjs`, all failing before the change

- the switch starts at the system setting: off with `no-preference`, on with `reduce`. it follows a
  change of the system setting while the page is open
- with the switch on, a step opens assembled and the drawing holds still. on a page with the
  switch off, Next starts the step's move (`#scrub` below 1000, `#play` playing) and the drawing
  changes within a second. after the switch is flipped on, Next opens the step with `#scrub` at
  1000, `#play` not playing, and no pixel of the drawing changes in a second. Replay then plays
  the move
- the switch stops the front-page loop and stays on after a reload: the loop is seen to move
  the Spacing slider, the switch stops it within a frame, and the page opened again shows the
  switch on and the slider still at 70 three seconds after loading
- the last step: with the switch off it drops 90 pieces of confetti. flipping the switch on
  clears them, and the step opened again drops none and the drawing holds still
- the stored choice: with `no-preference`, on stores `motion: 'reduce'` and off again stores no
  `motion`. with `reduce`, off stores `'full'` and on again stores nothing. the panel switch's
  transition is 0s with the switch on and 0.15s with it off, whatever the system says
- Reset everything keeps the switch on

## review focus

- a saved choice is read before the front-page loop starts: covered by the reload test
- a viewer who saved preferences before this change has no `motion` key and follows the system:
  the loader takes only keys in `defaults`, so `'system'` applies. no test, nothing changes there
- autoplay with the switch on opens each step assembled, holds, and moves on: the path the system
  setting already takes. no new test

## steps

- [x] tests and the helper option first, seen failing for the missing switch: all six failed,
      on the switch being absent, a step still playing, the loop still moving, the confetti still
      falling and nothing stored
- [x] `src/app.js` and `src/page.html`. each of 12 breakages fails a test: the switch ignored, each
      of the four motion checks back on the system setting alone, the flip not stopping the loop or
      the finale, no listener for the system setting, the choice always stored, Reset everything
      dropping it, either css rule gone. Replay on the last step was found untested and added to
      the finale test
- [x] README display line, `docs/CHANGELOG.md`
- [x] `npm run build` (the model file is unchanged, `model-ab74183f0a.bin`), `npm test` 98 of 98,
      `make preflight` clean
- [x] Erik commits: approved, `0089829` on `main`, pushed
- [x] publish: `npm run deploy` (98 of 98), the site built from `0089829`. the live page is
      byte-identical to `dist/index.html`. in headless Chrome on the live page, flipping the switch
      saves `{"motion":"reduce"}` and Next opens the following step assembled and not playing, no
      page errors
