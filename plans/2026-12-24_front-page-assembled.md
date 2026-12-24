# front page: the printer assembled while Reduce motion is on

Erik asked on 2026-12-24: the first page, which shows the whole assembly, shows it not exploded
only when Reduce motion is on. before this, Reduce motion on left the front page at the exploded
view's 70% spacing, or wherever the loop was when the switch was flipped.

## design

| case | what the front page shows |
|---|---|
| Reduce motion off | the loop, unchanged: the assembled printer explodes to 150% and plays back |
| Reduce motion on at load | the loop's first frame, held: the assembled printer from the front right, Spacing at 0% |
| turned on while the loop runs (switch, button or system setting) | the picture jumps to that first frame and holds |
| turned off while the first frame is held | the loop starts from that frame |
| the viewer has taken the view (camera, Spacing, zoom, fit) | the loop is over, as before. neither flip changes the picture |

## decisions

| decision | reason |
|---|---|
| the held picture is the loop's first frame (front right, `az -58`), not the exploded view's angle (`az 32`) | it is the picture every other visitor sees first, and the loop starts from it when the switch goes off. one line to change if Erik wants the other angle |
| the loop reads the setting every frame and holds there. rejected: the switch's handler posing the front page | the system setting changing under a running loop is covered too, and the handler no longer names the loop. the diff to `src/app.js` (adapted upstream) is about six lines |
| a waiting loop sets its pose once, not every frame | a still front page must not redraw for as long as it is open. no test sees this: the drawing is the same either way |
| the system setting is read once and then kept from its change events (`systemReducesMotion`) | found by the existing "follows the system" test: Chrome sends no change event to a media query list whose `matches` was read after the setting changed, and the loop now asks every frame. the switch and the button stopped following the system. reproduced on a page of ten lines: the list that is read gets 0 events, a second list for the same query gets 1 |

## tests, in `tests/e2e.test.cjs`

failing before the change:

- flipping the switch on while the loop explodes puts Spacing at 0 and the drawing holds still.
  after a reload it is 0 and stays 0 (was: frozen where it was, 70 after a reload)
- with the system set to reduce, the front page is drawn at no spacing: moving Spacing away and
  back to 0 gives the same drawing. the drawing is also the same after the window changes size
  and back
- turning the switch off on the held front page starts the loop from the assembled printer
- the system setting turning on under a running loop puts Spacing at 0 and turns the switch on
- the top bar button: Spacing is 0 at the click and half a second later

passing before the change, a guard for it:

- a Spacing the viewer has set stays when the switch is flipped on and off

## steps

- [x] tests first, seen failing for the reason named: Spacing 1 or 70 where 0 is wanted, and
      115,016 pixels of the drawing differing from the drawing at no spacing
- [x] `src/app.js`. each of 8 breakages fails a test: load under reduce leaving the exploded view,
      a reframe leaving the waiting loop unposed, the loop ignoring the setting, the loop's clock
      running on while it waits, the switch freezing the loop where it is, the switch starting the
      loop over a view the viewer took, the loop asking the system every frame, the kept system
      setting never updated
- [x] README display line, `docs/CHANGELOG.md`
- [x] `npm run build:page` (the model file is unchanged, `model-ab74183f0a.bin`), `npm test` 104 of
      104, `make preflight` clean. screenshots of the front page with Reduce motion on, 1400 px
      desktop and 390 px phone: the assembled printer from the front right, Spacing 0%
- [x] Erik commits: approved, `6e7fcd2` on `main`, pushed
- [x] publish: `npm run deploy` (104 of 104), the site built from `6e7fcd2`. the live page is
      byte-identical to `dist/index.html`. in headless Chrome on the live page: with the system
      set to reduce, Spacing is 0 well past the loop's rest and the button is pressed. the button
      off starts the loop from 0, the button on again puts it back at 0. with no preference, the
      system turning reduce on under the running loop puts Spacing at 0 and turns the switch and
      the button on. no page errors
