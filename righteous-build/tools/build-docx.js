// Builds one A4 Word plan per entry in tools/plans.js into docs/. Run: node righteous-build/tools/build-docx.js [slug]
const fs = require('fs'), path = require('path');
const D = require('docx');
const { Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  AlignmentType, VerticalAlign, HeadingLevel, LevelFormat, Footer, PageNumber, PageBreak, TextWrappingType,
  HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom } = D;
const root = path.join(__dirname, '..'), IMG = f => fs.readFileSync(path.join(root, 'docs/img', f));
const C = { ember:'C8430E', deep:'26140C', amber:'F0A62B', paper:'FAF3E8', muted:'705B4C', line:'E6D6C2', ink:'24160E', tint:'FDEBD3' };
const W = 9746; // content width in DXA: A4 with 0.75 in margins
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: none, bottom: none, left: none, right: none };
const line = { style: BorderStyle.SINGLE, size: 6, color: C.line };

const t = (text, o = {}) => new TextRun({ text, font: 'Arial', ...o });
const p = (text, o = {}) => new Paragraph({ spacing: { after: 120, line: 300 }, ...o.par, children: Array.isArray(text) ? text : [t(text, o.run)] });
const eyebrow = text => new Paragraph({ spacing: { before: 200, after: 60 }, children: [t(text.toUpperCase(), { bold: true, size: 18, color: C.ember, characterSpacing: 40 })] });
const h1 = text => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [t(text.toUpperCase())] });
const h2 = text => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [t(text)] });
const bullet = (runs) => new Paragraph({ numbering: { reference: 'bul', level: 0 }, spacing: { after: 80, line: 290 }, children: runs });
const strip = (file, alt) => new Paragraph({ spacing: { after: 160 }, children: [new ImageRun({ type: 'jpg', data: IMG(file), transformation: { width: 650, height: 162 }, altText: { title: alt, description: alt, name: file } })] });
const vb = { left: { style: BorderStyle.SINGLE, size: 24, color: C.amber, space: 12 } };
const verse = (text, ref) => [
  new Paragraph({ keepNext: true, spacing: { before: 220, after: 0, line: 320 }, indent: { left: 300 }, border: vb, children: [t(text, { italics: true, size: 24, font: 'Georgia' })] }),
  new Paragraph({ spacing: { before: 0, after: 200 }, indent: { left: 300 }, border: vb, children: [t(ref.toUpperCase() + ' (JND)', { bold: true, size: 17, color: C.ember, characterSpacing: 30 })] })];
const cell = (children, width, o = {}) => new TableCell({ width: { size: width, type: WidthType.DXA }, borders: o.borders || noBorders, verticalAlign: o.v || VerticalAlign.TOP,
  shading: o.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fill } : undefined, margins: o.margins || { top: 110, bottom: 110, left: 140, right: 140 }, children });
const table = (widths, rows) => new Table({ width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: widths, rows });
const callout = (title, body, fill = C.tint) => table([W], [new TableRow({ cantSplit: true, children: [cell([
  new Paragraph({ spacing: { after: 60 }, children: [t(title.toUpperCase(), { bold: true, size: 19, color: C.ember, characterSpacing: 30 })] }),
  new Paragraph({ spacing: { after: 0, line: 290 }, children: [t(body)] })], W, { fill, borders: { ...noBorders, left: { style: BorderStyle.SINGLE, size: 36, color: C.ember } }, margins: { top: 160, bottom: 160, left: 220, right: 200 } })] })]);
const gap = (after = 160) => new Paragraph({ spacing: { after }, children: [] });

// ---------- shared pieces ----------
const PLANS = require('./plans.js');
const exRow = (e, i) => new TableRow({ cantSplit: true, children: [
  cell([new Paragraph({ alignment: AlignmentType.CENTER, children: [t(String(i + 1), { bold: true, size: 56, color: 'FFFFFF' })] })], 900, { fill: C.ember, v: VerticalAlign.CENTER, borders: { ...noBorders, bottom: { style: BorderStyle.SINGLE, size: 18, color: 'FFFFFF' } } }),
  cell([
    new Paragraph({ spacing: { after: 20 }, children: [t(e[0], { bold: true, size: 26, color: C.deep })] }),
    new Paragraph({ spacing: { after: 70 }, children: [t('Targets: ' + e[1], { italics: true, color: C.muted, size: 20 })] }),
    new Paragraph({ spacing: { after: 70 }, children: [t(e[2].toUpperCase(), { bold: true, color: C.ember, size: 20, characterSpacing: 20 }), t('     ' + e[3].toUpperCase(), { bold: true, color: C.muted, size: 20, characterSpacing: 20 })] }),
    new Paragraph({ spacing: { after: 0, line: 280 }, children: [t('Setup: ', { bold: true }), t(e[4])] })
  ], W - 900, { fill: C.paper, borders: { ...noBorders, bottom: { style: BorderStyle.SINGLE, size: 18, color: 'FFFFFF' } }, margins: { top: 140, bottom: 150, left: 220, right: 200 } })
] });
const fact = (big, small) => cell([
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 }, children: [t(big, { bold: true, size: 44, color: C.ember })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [t(small.toUpperCase(), { bold: true, size: 16, color: C.muted, characterSpacing: 30 })] })
], Math.floor(W / 4), { fill: C.paper, borders: { ...noBorders, right: { style: BorderStyle.SINGLE, size: 18, color: 'FFFFFF' } }, margins: { top: 180, bottom: 180, left: 80, right: 80 } });
const th = (text, w) => cell([new Paragraph({ spacing: { after: 0 }, children: [t(text.toUpperCase(), { bold: true, size: 17, color: 'FFFFFF', characterSpacing: 30 })] })], w, { fill: C.deep });
const td = (runs, w, o = {}) => cell([new Paragraph({ spacing: { after: 0, line: 270 }, children: Array.isArray(runs) ? runs : [t(runs, { size: 20 })] })], w, { borders: { ...noBorders, bottom: line }, ...o });
const grid = (widths, head, rows) => table(widths, [new TableRow({ tableHeader: true, children: head.map((x, i) => th(x, widths[i])) }),
  ...rows.map(r => new TableRow({ cantSplit: true, children: r.map((x, i) => td(x, widths[i])) }))]);
const b = s => t(s, { bold: true, size: 20 }), n = s => t(s, { size: 20 }), m = s => t(s, { size: 18, color: C.muted });
const brk = () => new Paragraph({ children: [new PageBreak()] });
const wk = () => cell([1, 2, 3].map(s => new Paragraph({ spacing: { after: 70 }, children: [t(`${s}  ___ kg × ___`, { size: 18, color: C.muted })] })), 1850, { borders: { ...noBorders, bottom: line, left: line }, margins: { top: 110, bottom: 110, left: 100, right: 60 } });

// Pages 4 and 5 are the same in every plan, apart from the verse.
const breathe = P => [
  strip('breathe.jpg', 'A man with arms open at sunrise'), h1('Breathe and be still'),
  p('Recovery is part of the programme. Two minutes of slow breathing before and after training, and five quiet minutes a day, cost nothing and help everything else.'),
  grid([2500, 2700, 4546], ['Pattern', 'Count', 'When to use it'], [
    [[b('Box breathing')], [n('4 in · 4 hold · 4 out · 4 hold')], [n('Before training, to settle and focus.')]],
    [[b('Long exhale')], [n('4 in · 8 out')], [n('After the last set, to bring your heart rate down.')]],
    [[b('Steady five')], [n('5 in · 5 out')], [n('Any time of day. About six breaths a minute.')]],
    [[b('4-7-8')], [n('4 in · 7 hold · 8 out')], [n('In bed, to wind down for sleep.')]]]),
  p('Under the weight: breathe in as you lower, breathe out through the hardest part of the lift. Stop and breathe normally if you feel dizzy.', { run: { color: C.muted, size: 20 }, par: { spacing: { before: 120, after: 120 } } }),
  h2('Five-minute scripture meditation'),
  bullet([t('Settle. ', { bold: true }), t('Sit upright with both feet on the floor. Take three slow breaths.')]),
  bullet([t('Read. ', { bold: true }), t('Read one verse slowly, twice. Aloud if you can.')]),
  bullet([t('Dwell. ', { bold: true }), t('Stay on the phrase that stands out. Repeat it quietly.')]),
  bullet([t('Pray. ', { bold: true }), t('Turn the verse into prayer in your own words.')]),
  bullet([t('Carry. ', { bold: true }), t('Choose one way to act on it today.')]),
  ...verse(P.verses[1][0], P.verses[1][1]),
  h2('This week'),
  grid([2746, 1000, 1000, 1000, 1000, 1000, 1000, 1000], ['Habit', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    ['Train', 'Breathe', 'Be still', 'Protein target'].map(h => [[b(h)], ...Array(7).fill(0).map(() => [n('☐')])])),
  p('One day off is rest. Two in a row is a slide. Keep the bar low enough that you always clear it.', { run: { color: C.muted, size: 20 }, par: { spacing: { before: 120, after: 0 } } }),
  brk()
];
const stack = () => [
  strip('stack.jpg', 'Amber capsules and a scoop of white powder'), h1('Supplements come last'),
  p('Training, food and sleep do nearly all of the work. A supplement can only add a little on top, so this list is sorted by how strong the evidence is. Naming a brand is not an endorsement, and no brand has paid to appear.'),
  h2('Well supported'),
  grid([2700, 3900, 3146], ['What', 'Why people use it', 'Typical use'], [
    [[b('Protein powder'), m('  Whey or a plant blend. MuscleTech is one of many makers.')], [n('A convenient way to reach your daily protein target when food falls short.')], [n('One serving (20–30 g protein) as needed')]],
    [[b('Creatine monohydrate'), m('  Sold by MuscleTech and most sports brands.')], [n('The most-studied supplement for strength and lean mass.')], [n('3–5 g daily, any time, with plenty of water')]],
    [[b('Caffeine'), m('  Coffee counts.')], [n('Can lift training performance and alertness.')], [n('Before training, not late in the day')]]]),
  h2('Personal choice: limited independent evidence'),
  grid([2700, 3200, 3846], ['What', 'What it is', 'What to know'], [
    [[b('Ambrotose'), m('  Mannatech')], [n('A blend of plant-sourced sugars (glyconutrients) sold for general wellness.')], [n('Independent clinical evidence is limited. An optional extra, never a replacement for food, sleep or medical care.')]],
    [[b('ASEA Redox'), m('  ASEA')], [n('A salt-water-based drink sold as a redox signalling supplement.')], [n('Independent evidence for health or performance benefits is limited. Optional, and never instead of the basics.')]]]),
  gap(120),
  callout('Not a supplement: peptides', 'Peptides, such as those sold by Direct Peptides, are supplied for laboratory research. They are not approved medicines for human use in most countries, some are prescription-only, and several are banned in tested sport. This plan does not recommend using them. If peptides interest you, raise it with a doctor who can prescribe and monitor an approved treatment.'),
  p('Nothing on this page treats, cures or prevents any condition. Check with your doctor or pharmacist before starting anything new, especially alongside medication.', { run: { color: C.muted, size: 20 }, par: { spacing: { before: 160, after: 0 } } }),
  brk()
];

// ---------- one plan ----------
function build(P) {
  const title = P.title || `${P.name} Strength Plan`;
  const cover = [
    new Paragraph({ spacing: { after: 0 }, children: [new ImageRun({ type: 'jpg', data: IMG(`cover-${P.slug}.jpg`), transformation: { width: 794, height: 473 },
      altText: { title: 'Cover', description: `Righteous Build: ${title}. ${P.coverAlt}`, name: 'cover' },
      floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 },
        wrap: { type: TextWrappingType.TOP_AND_BOTTOM }, margins: { top: 0, bottom: 228600 } } })] }),
    eyebrow('How this plan works'),
    p(P.how, { run: { size: P.tailor ? 26 : 24 }, par: { spacing: { after: 200, line: P.tailor ? 340 : 320 } } }),
    table([2436, 2436, 2437, 2437], [new TableRow({ children: P.facts.map(f => fact(f[0], f[1])) })]),
    eyebrow('What you need'), p(P.need),
    ...(P.tailor ? [eyebrow('Tailor it'),
      p([t('Equipment:  ', { bold: true }), t('☐ Full gym     ☐ Adjustable dumbbells     ☐ Resistance bands')]),
      p([t('Experience:  ', { bold: true }), t('☐ Beginner     ☐ Intermediate     ☐ Advanced')])]
      : [eyebrow(P.cover2[0]), p(P.cover2[1])]),
    p(P.beginners, { run: { color: C.muted, size: 20 } }),
    ...verse(P.verses[0][0], P.verses[0][1]),
    brk()
  ];
  const routine = [
    strip(`routine-${P.slug}.jpg`, P.routineAlt), h1('The routine'),
    p(P.routineIntro, { run: { color: C.muted } }),
    table([900, W - 900], P.ex.map(exRow)),
    brk()
  ];
  const g = P.page3;
  const progression = [
    strip('progress.jpg', 'A bodybuilder curling a dumbbell'), h1(g.h1),
    ...g.sections.flatMap(([head, body]) => [h2(head), p(body)]),
    gap(60), callout(g.callout[0], g.callout[1]),
    h2('A week that works'),
    grid([1392, 1392, 1392, 1392, 1392, 1393, 1393], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], [g.week.map(([x, bold]) => [bold ? b(x) : n(x)])]),
    p(g.weekNote, { run: { color: C.muted, size: 20 }, par: { spacing: { before: 120, after: 0 } } }),
    h2('My numbers'),
    grid([3900, 2923, 2923], ['Measure', 'How to work it out', 'Mine'], g.numbers.map(r => [[b(r[0])], [n(r[1])], [n(r[2])]])),
    brk()
  ];
  const log = [
    strip('log.jpg', 'A rack of dumbbells in a gym'), h1('Four-week training log'),
    p(P.tailor ? 'Write the weight and reps for each set. When all three sets reach the top of the range, go up next session.'
      : 'Write the weight and reps for each set (seconds or steps where the plan uses them). When every set reaches the top of the range, go up next session.', { run: { color: C.muted } }),
    table([2346, 1850, 1850, 1850, 1850], [
      new TableRow({ tableHeader: true, children: [th('Exercise', 2346), th('Week 1', 1850), th('Week 2', 1850), th('Week 3', 1850), th('Week 4', 1850)] }),
      ...P.ex.map(e => new TableRow({ cantSplit: true, children: [cell([
        new Paragraph({ spacing: { after: 30 }, children: [t(e[0], { bold: true, size: 20 })] }),
        new Paragraph({ spacing: { after: 0 }, children: [t(e[2].replace(/^[\d–]+ sets × /, '') + ' · ' + e[3].toLowerCase(), { size: 17, color: C.muted })] })], 2346, { borders: { ...noBorders, bottom: line } }), wk(), wk(), wk(), wk()] }))]),
    ...(P.tailor ? [] : [p('Where this plan comes from: written fresh for Righteous Build, informed by published training research on weekly sets, training frequency and exercise selection. Sources are listed in the project\'s sources file.', { run: { color: C.muted, size: 17 }, par: { spacing: { before: 200, after: 0, line: 260 } } })]),
    p('General fitness information, not medical advice. See a doctor before starting if you have a condition, and at once for pain, chest pain, dizziness, a hard or growing lump or anything that worries you. Scripture quotations are from the J. N. Darby translation. Photos are free-licence stock from Unsplash and Pexels.', { run: { color: C.muted, size: 17 }, par: { spacing: { before: P.tailor ? 240 : 100, after: 0, line: 260 } } })
  ];
  const doc = new Document({
    creator: 'Righteous Build', title: `Righteous Build: ${title}`, description: `A4 ${P.name.toLowerCase()} dumbbell plan with progression, recovery, supplements and a four-week log.`,
    styles: { default: { document: { run: { font: 'Arial', size: 22, color: C.ink } },
      heading1: { run: { font: 'Arial', size: 44, bold: true, color: C.ember, characterSpacing: 20 }, paragraph: { spacing: { before: 60, after: 140 }, keepNext: true } },
      heading2: { run: { font: 'Arial', size: 26, bold: true, color: C.deep }, paragraph: { spacing: { before: 240, after: 100 }, keepNext: true } } } },
    numbering: { config: [{ reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 500, hanging: 260 } }, run: { color: C.ember } } }] }] },
    sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [t(`RIGHTEOUS BUILD  ·  ${title.toUpperCase()}  ·  `, { size: 15, color: C.muted, characterSpacing: 30 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Arial', size: 15, color: C.muted })] })] }) },
      children: [...cover, ...routine, ...progression, ...breathe(P), ...stack(), ...log] }]
  });
  return Packer.toBuffer(doc).then(buf => { const out = path.join(root, 'docs', P.file + '.docx'); fs.writeFileSync(out, buf); console.log('wrote', path.basename(out), buf.length); });
}

const only = process.argv[2];
PLANS.filter(P => !only || P.slug === only).reduce((q, P) => q.then(() => build(P)), Promise.resolve());
