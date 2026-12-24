# topbar: a Reduce motion button

a second place for the Reduce motion switch from `plans/2026-12-24_reduce-motion.md`: a small
symbol button in the top bar, directly left of the light/dark button. Erik approved the design
and picked the symbol on 2026-12-24.

## design

| part | what |
|---|---|
| look | a square button the size of the light/dark button. the symbol is a ball with three speed lines. with Reduce motion on, a slash crosses it and the button turns accent orange, like a button whose panel is open |
| behaviour | it flips the same `prefs.motion` as the Display switch, through one function both call, so the two always agree and follow the same rules (system setting until flipped, flipping on stops the front-page loop and the finale) |
| hover text | `Reduce motion: on` or `Reduce motion: off`, with ` (system setting)` added while it follows the system |
| screen readers | `aria-label="Reduce motion"` and `aria-pressed` |
| phones | the light/dark button already wraps to a second row on its own. the new button joins it there. nothing is hidden |

## decisions

| decision | reason |
|---|---|
| symbol A of three mocked (speed lines slashed). rejected: the speed lines vanishing, a swoop arrow | owner's call. a slash is the common sign for off. a lone circle says little, an arrow reads as share or redo |
| the Display switch's handler becomes `setReducedMotion(on)` in `bindOptions`, and `sync()` sets the button | one path for both controls. `src/app.js` and `src/page.html` are adapted upstream files: the diff stays small |
| the square size reuses the light/dark button's rule: `.tbtn.theme, .tbtn.motion` | one rule for the two square buttons |

## tests, in `tests/e2e.test.cjs`, failing before the change

- the button and the Display switch show the same choice: with `reduce`, the button is pressed and
  its title says `(system setting)`. with `no-preference`, clicking it presses it, turns the switch
  on, stores `reduce`, titles it `Reduce motion: on` and shows the slash. flipping the Display switch
  off unpresses it, stores nothing, titles it `Reduce motion: off (system setting)` and hides the slash
- the button stops the front-page loop, and after Start building, Next opens `feet-tnuts` assembled
  and not playing

## steps

- [x] tests first, seen failing for the missing button: no button, and the loop still moving
- [x] `src/app.js`, `src/page.html`. each of 5 breakages fails a test: `sync()` not pressing the
      button, the title without `(system setting)`, the button setting the choice without the
      shared function, the button not wired, the slash always shown
- [x] README display line, `docs/CHANGELOG.md`
- [x] `npm run build` (the model file is unchanged, `model-ab74183f0a.bin`), `npm test` 100 of 100,
      `make preflight` clean. the top bar keeps one row on a 1400 px desktop, light and dark. on a
      390 px phone the button sits on the second row beside the light/dark button
- [x] Erik commits: approved, `44ce572` on `main`, pushed
- [x] publish: `npm run deploy` (100 of 100), the site built from `44ce572`. the live page is
      byte-identical to `dist/index.html`. in headless Chrome on the live page, clicking the button
      presses it, titles it `Reduce motion: on`, turns the Display switch on, and Next opens the
      following step assembled and not playing, no page errors
