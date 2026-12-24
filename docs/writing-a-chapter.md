# writing or fixing a chapter

how the chapters of the Prusawire 2026.R1 interactive manual are written and checked. each step of the assembly manual is shown on the CAD model: the parts installed in that step fly into place, labelled, with the step text and the manual's tips beside them. paths are relative to the repository root. set up the build first (see the [README](../README.md)).

the method comes from the VORON Trident R2 interactive manual by Mairis Skuja (Iconic FAB), which this project is built on.

## ground rules

- follow the manual closely and never contradict it. where the CAD differs from the manual, show the CAD and write the difference down in the chapter's transcript
- never invent facts. a fact that comes from the CAD and not from the manual goes in the transcript under "CAD vs manual"
- keep a fix inside the chapter it belongs to. a change to a shared file (`tools/catalog.cjs`, `tools/build-data.cjs`, `tools/snap.cjs`, `src/*`) affects every chapter: check the whole manual after it

## sources

| source | where | how to read it |
|---|---|---|
| manual text | `build/manual.txt` | every page under a `=== p.N ===` marker. `pdftotext -f N -l N -layout source/Prusawire_2026.R1_Assembly_Manual.pdf -` gives the same text |
| manual pages as images | `build/pages/p-NNN.png` | 1400 px wide. `pdftoppm -scale-to 1400 -png source/Prusawire_2026.R1_Assembly_Manual.pdf build/pages/p` renders them. look at every instruction page: the text alone does not say where parts go |
| CAD | `build/assembly.json` | 62 MB, query it with node. `{protos, instances: [{proto, name, path: [...product tree], matrix, bbox: [[min], [max]]}]}` |
| CAD tree | `build/tree.txt` | the whole product tree with instance counts, for orientation |

`source/` is in Git LFS: `git lfs pull --exclude=""` downloads the STEP and the manual into it. `build/` is not in git. `npm run step` writes `build/assembly.json` from the STEP in `source/`.

## the model

millimetres, Z up.

| landmark | where |
|---|---|
| upright frame | the plane y = 0, x from 0 to 370, z from 0 to 373 |
| front | y < 0. the front plate is at y = -215 |
| back | y > 0. the rear plate is at y = 121 |
| left and right | seen from the front: left is x = 0, right is x = 370 |
| extrusions | along y, z from 5 to 35. their underside is z = 5 |

the product tree follows the manual's chapters:

| # | chapter | pages | id prefix | CAD subtrees |
|---|---|---|---|---|
| 01 | Frame | 10-11 | `frame-` | `Frame:1/Prusa MK4 Frame Assembly:1` |
| 02 | Rubber Feet | 12-13 | `feet-` | `Frame:1/Feet Assembly (Assembly):1` |
| 03 | X Gantry | 14-38 | `xg-` | `X Axis Assembly:1/XZ Block - Left:1`, `XZ Block - Right:1`, `X Axis - Extrusion Assembly:1` without the two below |
| 04 | XZ Axis | 39-65 | `xz-` | `XZ Axis Assembly:1`, `X Axis - Extrusion Assembly:1/Gantry Frame Bumper:1` and `Door Puller Anchor:1` |
| 05 | Gantry Deracking | 66 | `derack-` | none |
| 06 | Y Axis | 67-100 | `y-` | `Y Axis:1` without the heatbed and the ADXL mount, `Y_Belts_Toothed:1` |
| 07 | Heatbed | 101 | `bed-` | the heatbed parts of `Y Axis:1/Bed Assembly (1):1/Bed Assembly:1` |
| 08 | Door Puller | 102-108 | `door-` | `XZ Axis:1/Door Puller:1`, `Door Puller Idler:1` |
| 09 | X Carriage | 109-115 | `xc-` | `X Carriage:1` without the two below and without its four belt clips |
| 10 | XZ Belts | 116 | `belt-` | `16T_Toothed:1`, and the four belt clips of `X Carriage:1` |
| 11 | Stealthburner | 117 | `sb-` | `X Carriage:1/Stealthburner:1` |
| 12 | SuperPINDA | 118-121 | `pinda-` | `X Carriage:1/SuperPINDA v1:1`, `superpinda_mount:4` |
| 13 | Front Grill & Screen | 122-130 | `grill-` | `Accessories:1/Front Grill & Screen:1` |
| 14 | Power Supply | 131 | `psu-` | `Electronics:1/Power:1/PSU Assembly:1` |
| 15 | Electronics | 132-146 | `elec-` | `Electronics:1` without the power supply |
| 16 | Panels | 147-156 | `panel-` | `Panels:1` |
| 17 | Accessories | 157-160 | `acc-` | `Accessories:1/Prusawire Supplemental Badge (Combined):1`, `Spool Holder:1`, `Y Axis:1/Bed Assembly (1):1/ADXL_Assembly:1` |
| 18 | Next Steps | 161 | `next-` | none |

pages 1-9 (cover, caution, contents, introduction, hardware) and 162 are not steps.

the CAD draws one configuration: the manual's "typical" build (p.8). where the manual offers options (square nut styles, 16T or 20T pulleys, 8 mm or 10 mm rods, control boards, power supplies), draw what the CAD has and describe the alternatives in a note.

props in the CAD that no page installs are left out and listed under "not drawn": `Banana:1`, the parts lying on the bed (`[a]_heat_set_practice`, `mgn12_rail_guide_x2`), `BeltPath:1`, and any solid the CAD places twice in the same spot. the two pulley alignment tools (`BA_Pulley_Align_Tool_*`) also lie on the bed: the pulley steps draw them on the motors as temporary parts (see "parts").

## what a chapter consists of

two files.

1. **`tools/chapters/NN-name.cjs`** exports `{chapter, steps}`: the chapter title as in the manual's table of contents, and a function that receives the helpers below, adds the chapter's parts and returns its steps in manual order. `01-frame.cjs` and `02-rubber-feet.cjs` are the pattern: read both in full
2. **`docs/transcripts/NN-name.md`**, a page-by-page transcript in the style of `02-rubber-feet.md`:
   - per page: what the illustration shows, the parts table if there is one, the hardware labels, the tip titles and texts verbatim, and which step of the app covers it
   - then **"CAD vs manual"**: every place where the CAD differs or settles something the manual leaves open, and what was chosen
   - then **"not drawn"**: items in the manual that are not in the CAD, and CAD items left out, with the reason

### helpers (from `tools/catalog.cjs`)

| helper | meaning |
|---|---|
| `pick(re, n)` | instance indices whose `path.join('/')` matches `re`. throws unless exactly `n` are found (when `n` is given). always give `n` |
| `free(re, n)` | like `pick`, but only instances no earlier part has taken |
| `at(re, [x, y, z])` | the instance of `re` nearest to a point |
| `center(i)`, `inside(c, i, m)`, `volume(i)`, `dist(a, b)` | geometry on instance bounding boxes |
| `meshVolume(i)` | the volume the solid encloses, in mm³. it does not change with placement or mirroring, so it tells apart variants the CAD names alike and stacks in one place. never choose among such solids by their position in the list |
| `add(id, name, inst, kind, extra)` | adds one part, which may span several instances. returns the id. `extra` can hold `{parent, note, temporary, placement}` |
| `each(prefix, name, list, kind, extra)` | one part per instance, for hardware. ids are `prefix-1..n`. `extra` may be a function of the instance |
| `hostOf(i, [[partId, inst], ...])` | the smallest host whose box contains the instance's centre. use it to set `parent` |
| `part(id)` | the part record. `part(id).inst[0]` is its first instance |
| `auto(ids, phase, gap, start)` | movers along each fastener's own axis. for screws and inserts only (kind `bolt` or `insert`) |
| `move(ids, [dx, dy, dz], phase, gap, start)` | movers with a fixed vector in mm: the offset the part starts from |
| `placement(from, to)` | the rigid move that carries the frame `from` onto the frame `to`, for a part's `placement`. a frame is `{at, up, toward}`: a point, the direction of the axis through it, and a point whose side of the axis fixes the turn about it |
| `assemblies` | sub-assemblies finished for a later chapter to carry onto the printer: `assemblies.name = [root part ids]` |
| `I` | the instances, for `I[i].name`, `I[i].path`, `I[i].bbox` |

### parts

- **hardware** gets one part per instance (`each`), so each piece can fly along its own axis. name it the way the manual's labels do: "M3x10 SHCS", "M3 heat set insert", "M3 hex nut", "M3 square nut", "F623 bearing", "M3 x 0.5mm shim". the CAD calls heat set inserts `M3 Threaded Insert`
- **printed parts:** a file name starting with `[a]_` is an accent part: kind `accent`, and the name drops the `[a]_` and the `_x2`. everything else printed is kind `primary`. name printed parts by the file name the manual uses, made readable: `[a]_rubber_foot_block_x4` becomes "Rubber foot block"
- **bought-in assemblies** the CAD models down to the component (a circuit board, the power supply, the display, a motor, a bearing) are one part spanning all their instances
- **one manual item, several CAD solids:** one part. the printable T-nut is a printed body and a nut, and the manual counts it as one
- **kinds:** use only these: `frame extrusion primary accent motor motion bearing shim bolt washer insert tool rail rod belt tnut nut toolhead bed electronics fan panel misc`
- **ids** are short, lowercase and start with the chapter's prefix from the table above. they are unique across the whole manual
- **`parent`:** a part that sits in or on another part gets `parent`: an insert in its printed part, a screw in what it holds, a T-nut in its extrusion. it travels with its parent and only shows while the parent shows. a parent is a part of the same chapter or of an earlier one. the frame parts are `frame`, `frame-front-plate`, `frame-rear-plate`, `frame-ext-front-left`, `frame-ext-front-right`, `frame-ext-rear-left`, `frame-ext-rear-right`
- **a tool the manual uses and takes away again** is a part with `temporary: true`: it shows only in the step that moves it, never in the exploded view, and the parts list counts it once however many steps use it. it borrows its CAD instances, so another part may have them. when the CAD has the tool somewhere else than where the step uses it, `placement` moves it there: measure the tool's features and the place it goes to, give both as frames, and check the result in `tests/model.test.cjs` against the parts around it. `tools/pulley-alignment.cjs` does this for the pulley alignment tools of pp. 43, 49 and 70 and their M3x30 SHCS. this is the one exception to "show the CAD": write the measurements down in the transcript
- **target:** every CAD instance in the chapter's subtrees ends up in a step, except props, duplicates and variants. list the ones left out, and why, in the transcript. state the expected count on every `pick`

### steps

```js
{
  id: 'feet-tnuts',              // unique, starts with the chapter prefix
  section: 'Rubber Feet',        // the italic sub-heading under the page header ('XZ Block - Left'); the chapter title when the page has none
  title: 'Printable T-nuts',     // short, sentence case
  pages: [12],                   // manual pages this step is based on (required)
  bench: [...],                  // optional: work on these parts alone, off the printer (a sub-assembly)
  shift: {ids, vec},             // optional: move identical sub-assemblies side by side on the bench
  view: {az, el},                // camera: az in degrees around Z (0 = from +x, 90 = from the back, -90 = from the front), el above the horizon (negative = from below)
  focus: [...],                  // optional: frame the camera on these when the step has no movers
  hide: [...],                   // optional: installed parts that cover the action and that the manual page leaves out. what they carry goes with them
  movers: [...auto(...), ...move(...)],
  text: ['Imperative sentences, one action each. Quantities and hardware as in the manual.'],
  notes: [{kind: 'tip' | 'warn' | 'check', title, text, link}],
  extras: [{name, qty, kind, reused}]  // items used but not in the CAD: tape, zip ties, tools, wires. reused: true for a tool or supply used again in later steps
}
```

- **visibility:** a part appears from the step that moves it. in a step without `bench`, everything installed so far shows. in a bench step only the bench parts, what they carry, and the movers show. a temporary part shows only in the step that moves it
- **every part needs a step:** it is either moved in by exactly one step, or it is in the `bench` list of a step (the piece the work starts from)
- **carrying a finished sub-assembly onto the printer:** a part is installed by one step only, so the later step uses movers marked `again`: `move(ids, vec).map(m => ({...m, again: true}))`. move the roots of the sub-assembly: the children follow through `parent`. the chapter that builds the sub-assembly publishes its roots in `assemblies`
- **moving a built part again on the bench:** the same `again` movers in a bench step, for example an extrusion that already carries one block sliding into the other. the part stays off the printer until an `again` move outside a bench step carries it there
- **a parent and its child in one step:** when both are movers in different phases, the child drifts by the parent's vector during the parent's phase. put them in separate steps, or move only the parent
- **movers:** `phase` orders the motion, phase 0 first. `gap` staggers the parts within a phase. a vector is the offset the part starts from, in mm: about 30-80 for small parts and 100-300 for large ones. the direction is the way the part is put on in reality: a screw comes from its head side, a part that slides on comes along the rod or the slot
- **extras in the parts list:** the parts list adds up the `qty` of an extra over the steps that name it. an extra marked `reused` counts once, at the largest `qty` one step gives it. every step that names an extra marks it the same way: `tests/model.test.cjs` checks it
- **granularity:** about one step per instruction page, more when a page has several numbered views that add different parts. merge pages that repeat. keep `pages` complete. title pages, overview pages and parts tables are not steps of their own
- **text voice:** plain and direct, like the manual. `text` is short imperative sentences. `notes` are the manual's orange-headed tips, nearly verbatim, with the title in sentence case and the manual's links kept
- **steps with nothing to draw** (belt routing, wiring, software), where the CAD has no geometry to move: an informational step with `movers: []` and `focus` on the parts involved. the text says what to do, the notes carry the manual's warnings verbatim and its links

## check your work

```bash
CHAPTERS=01,02,NN BUILD_OUT=build/chNN npm run build:data    # must finish without errors
BUILD_OUT=build/chNN node tools/snap.cjs "<chapter title>"   # or step ids, step numbers, section names
```

`CHAPTERS` lists the chapter to check and every earlier chapter whose parts it uses. `snap.cjs` writes `build/chNN/snap/NNN-<id>.png`: the start pose on the left and the end pose on the right, moving parts blue and focus parts orange.

- read every snapshot and compare it with the manual page: the right parts, the right places, a sensible direction of travel, and a camera that shows the action
- a part that passes through another part on its way in is a wrong vector or a wrong `parent`. the snapshot shows only the start and the end, so think the path through. where no straight path exists and the manual shows only the result, let the part appear in place (a zero vector) and say so in a tip
- compare the hardware the chapter installs with the section's parts table, line by line. a difference is either a mistake or an entry for "CAD vs manual"

then the whole manual:

```bash
npm run build     # hardware, model, page
npm test          # catalog tests, model checks, the browser walk through every step
npm run serve     # http://localhost:8766/
```
