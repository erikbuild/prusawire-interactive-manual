// ABOUTME: Chapter 13, Front Grill & Screen (manual pp. 122-130): the two-piece front grill, the LCD
// ABOUTME: in its supports and cover, and the finished assembly on the front of the Y axis.

module.exports = {
  chapter: 'Front Grill & Screen',
  steps: ({pick, add, each, center, auto, move}) => {
    const GRILL = re => new RegExp('Front Grill & Screen:1/Front Grill:1/' + re);
    const LCD = re => new RegExp('Front Grill & Screen:1/LCD - Prusa RepRapDiscount 2004:1/' + re);
    const byX = (a, b) => center(a)[0] - center(b)[0];
    // The grill halves meet at x = 185: everything left of it belongs to the left half.
    const isLeft = i => center(i)[0] < 185;
    const nearX = (i, xs) => xs.some(x => Math.abs(center(i)[0] - x) < 3);

    const [left, right] = pick(GRILL('front_grill:1'), 2).sort(byX).map((i, n) => add(`grill-${n ? 'right' : 'left'}`, `Front grill ${n ? 'right' : 'left'}`, i, 'primary'));
    const half = i => isLeft(i) ? left : right;
    // Six inserts: two at the outer end of each half for the logo plates, and two in the end
    // of the left half (x = 181) that take the M3x8 SHCS of the right half.
    const grillInserts = pick(GRILL('M3 Threaded Insert'), 6).sort(byX);
    const plateInsertsLeft = each('grill-left-insert', 'M3 heat set insert', grillInserts.filter(i => nearX(i, [94])), 'insert', {parent: left});
    const joinInserts = each('grill-join-insert', 'M3 heat set insert', grillInserts.filter(i => nearX(i, [181.5])), 'insert', {parent: left});
    const plateInsertsRight = each('grill-right-insert', 'M3 heat set insert', grillInserts.filter(i => nearX(i, [276])), 'insert', {parent: right});
    const joinScrews = each('grill-m3x8', 'M3x8 SHCS', pick(GRILL('M3x8 SHCS'), 2), 'bolt', {parent: right});

    // Screen: two supports carry the LCD, the cover goes over it and the knob onto its shaft.
    const supports = pick(LCD('lcd_supports_mk3'), 2).sort(byX).map((i, n) => add(`grill-lcd-support-${n ? 'right' : 'left'}`, 'LCD support', i, 'primary', {note: `lcd_supports_mk3, ${n ? 'right' : 'left'}`}));
    const supportInserts = each('grill-lcd-insert', 'M3 heat set insert', pick(LCD('M3 Threaded Insert'), 4).sort(byX), 'insert', i => ({parent: supports[isLeft(i) ? 0 : 1]}));
    const lcd = add('grill-lcd', 'Prusa MK2/MK3 LCD', pick(LCD('Prusa LCD \\(RepRapDiscount 2004\\)'), 1), 'electronics', {parent: supports[0]});
    // The cover is one multi-colour print: the body, the nine letters, the line and the cross.
    const cover = add('grill-lcd-cover', 'LCD cover', pick(LCD('\\[mmu\\]_lcd_cover_prusawire'), 12), 'primary', {parent: lcd, note: 'mmu_lcd_cover_mk3 or lcd_cover_mk3_single_color'});
    const knob = add('grill-lcd-knob', 'LCD knob', pick(LCD('\\[a\\]_lcd_knob_mk3:2'), 1), 'accent', {parent: lcd});
    const lcdScrews = each('grill-lcd-m3x10', 'M3x10 SHCS', pick(LCD('M3x10 SHCS'), 2).sort(byX), 'bolt', {parent: cover});

    // The grill's twelve M3x10 SHCS: four into the LCD supports (heads inside the grill), four
    // into the Y rod holders behind the grill, four through the logo plates.
    const m3x10 = pick(GRILL('M3x10 SHCS'), 12).sort(byX);
    const screenScrews = each('grill-screen-m3x10', 'M3x10 SHCS', m3x10.filter(i => nearX(i, [125, 245])), 'bolt', i => ({parent: half(i)}));
    const mountScrews = each('grill-mount-m3x10', 'M3x10 SHCS', m3x10.filter(i => nearX(i, [104, 266])), 'bolt', i => ({parent: half(i)}));
    const plates = [
      add('grill-logo-plate-left', 'Front grill logo plate', pick(GRILL('\\[a\\]_front_grill_logo_plates_Left'), 1), 'accent', {parent: left, note: 'left'}),
      add('grill-logo-plate-right', 'Front grill logo plate', pick(GRILL('\\[a\\]_front_grill_logo_plates_Right'), 1), 'accent', {parent: right, note: 'right'})
    ];
    const plateScrews = each('grill-plate-m3x10', 'M3x10 SHCS', m3x10.filter(i => nearX(i, [94, 276])), 'bolt', i => ({parent: plates[isLeft(i) ? 0 : 1]}));

    const again = m => ({...m, again: true});
    // The LCD leans back 45 degrees: its face looks forward and up, its back rearward and down.
    const ONTO_LCD = d => [0, -d, d];
    const THREE_QUARTER = {az: -70, el: 20}, FRONT = {az: -90, el: 20}, BACK = {az: 65, el: 20};

    return [
      {
        id: 'grill-left-inserts', section: 'Front Grill', title: 'Inserts, left half', pages: [124],
        bench: [left], view: {az: -55, el: 25},
        movers: [...auto(plateInsertsLeft, 0, 0.15), ...move(joinInserts, [14, 0, 0], 0, 0.15, 0.3)],
        text: ['Set four M3 heat set inserts into the left half of the front grill: two at its outer end, from the front, and two in the end that meets the right half.']
      },
      {
        id: 'grill-right-inserts', section: 'Front Grill', title: 'Inserts, right half', pages: [124],
        bench: [right], view: {az: -55, el: 25},
        movers: auto(plateInsertsRight, 0, 0.15),
        text: ['Set two M3 heat set inserts into the outer end of the right half, from the front.']
      },
      {
        id: 'grill-join', section: 'Front Grill', title: 'Join the halves', pages: [125],
        bench: [left], view: THREE_QUARTER,
        movers: move([right], [70, 0, 0]),
        text: ['Put the right half of the front grill against the left half.']
      },
      {
        id: 'grill-join-screws', section: 'Front Grill', title: 'Join screws', pages: [125],
        bench: [left, right], view: THREE_QUARTER,
        movers: auto(joinScrews, 0, 0.15),
        text: ['Fasten the halves with two M3x8 SHCS, from inside the right half into the inserts of the left half.']
      },
      {
        id: 'grill-lcd-inserts', section: 'Front Screen', title: 'Inserts, LCD supports', pages: [126],
        bench: supports, shift: {ids: [supports[1]], vec: [-80, 0, 0]}, view: BACK,
        movers: auto(supportInserts, 0, 0.15),
        text: ['Set two M3 heat set inserts into each of the two LCD supports.']
      },
      {
        id: 'grill-lcd', section: 'Front Screen', title: 'LCD', pages: [122, 126],
        bench: supports, view: THREE_QUARTER,
        movers: move([lcd], ONTO_LCD(40)),
        text: ['Fit the Prusa MK2/MK3 LCD onto the two LCD supports.'],
        notes: [{kind: 'tip', title: 'Screen options', text: 'We demonstrate installation and usage of the Prusa MK2/MK3-era LCD Panel used with the Einsy RAMbo control board. Other great options exist, including the BTT HDMI 5 and BTT PI TFT50 V2.1. Check out the Mods directory on the Prusawire GitHub.', link: 'https://github.com/Positron3D/Prusawire/tree/main/Mods'}]
      },
      {
        id: 'grill-lcd-cover', section: 'Front Screen', title: 'Cover and knob', pages: [127],
        bench: supports, view: THREE_QUARTER,
        movers: [...move([cover], ONTO_LCD(35)), ...move([knob], ONTO_LCD(65), 1)],
        text: ['Put the LCD cover over the LCD.', 'Push the LCD knob onto the shaft of the LCD.'],
        notes: [{kind: 'tip', title: 'LCD cover', text: 'Use mmu_lcd_cover_mk3 or lcd_cover_mk3_single_color.'}]
      },
      {
        id: 'grill-lcd-screws', section: 'Front Screen', title: 'Cover screws', pages: [127],
        bench: supports, view: {az: 60, el: -25},
        // These screws lie 45 degrees between y and z: they come from behind and below.
        movers: move(lcdScrews, [0, 20.5, -20.5], 0, 0.15),
        text: ['Fasten the LCD in its cover with two M3x10 SHCS from the rear of the LCD, one at each lower corner.']
      },
      {
        id: 'grill-screen-on', section: 'Front Screen', title: 'Screen onto the grill', pages: [128],
        bench: [left, right], view: THREE_QUARTER,
        movers: move(supports, [0, -80, 0], 0, 0).map(again),
        text: ['Hold the screen assembly against the front of the front grill assembly.']
      },
      {
        id: 'grill-screen-screws', section: 'Front Screen', title: 'Screen screws', pages: [128],
        bench: [left, right, ...supports], view: BACK,
        movers: auto(screenScrews, 0, 0.15),
        text: ['Fasten the screen assembly with four M3x10 SHCS, from the back of the grill into the inserts of the LCD supports.']
      },
      {
        id: 'grill-mount', section: 'Front Grill & Screen', title: 'Grill and screen onto the printer', pages: [129],
        view: THREE_QUARTER,
        movers: move([left, right, ...supports], [0, -90, 0], 0, 0).map(again),
        text: ['Place the front grill and screen on the front of the printer, against the front left and front right Y rod holders.']
      },
      {
        id: 'grill-mount-screws', section: 'Front Grill & Screen', title: 'Grill screws', pages: [129],
        view: FRONT,
        movers: auto(mountScrews, 0, 0.15),
        text: ['Fasten the front grill with four M3x10 SHCS, two on each side, into the Y rod holders.']
      },
      {
        id: 'grill-logo-plates', section: 'Front Grill & Screen', title: 'Logo plates', pages: [130],
        view: FRONT,
        movers: move(plates, [0, -60, 0], 0, 0.2),
        text: ['Put the two front grill logo plates into the ends of the grill, over the screws.']
      },
      {
        id: 'grill-logo-screws', section: 'Front Grill & Screen', title: 'Logo plate screws', pages: [130],
        view: FRONT,
        movers: auto(plateScrews, 0, 0.15),
        text: ['Fasten each logo plate with two M3x10 SHCS.']
      }
    ];
  }
};
