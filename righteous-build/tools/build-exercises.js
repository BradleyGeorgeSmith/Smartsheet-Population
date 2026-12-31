// Writes content/exercises.md from tools/exercises.js, taking each setup from tools/plans.js.
// Run: node righteous-build/tools/build-exercises.js
// It stops with an error if an entry is missing a part, so the file cannot be written half-finished.

const fs = require('fs');
const path = require('path');
const PLANS = require('./plans.js');
const LIB = require('./exercises.js');

const OUT = path.join(__dirname, '..', 'content', 'exercises.md');
const planName = p => p.title ? p.title.replace(' Strength Plan', '') : p.name.replace('-', ' ');

// Where each movement is used. The upper-body plan is the founder's own text, so its wording is not used as a setup.
const uses = {}, setups = {};
for (const p of PLANS) for (const [name, targets, , , setup] of p.ex) {
  const key = name.replace(' (Skullcrushers)', '').replace('Incline Dumbbell Chest Press', 'Incline Dumbbell Press').replace('Overhead Dumbbell Press', 'Seated Dumbbell Shoulder Press');
  (uses[key] ||= []).push(planName(p));
  if (!p.tailor && !setups[key]) setups[key] = { targets, setup };
}

const problems = [];
const need = (ok, msg) => { if (!ok) problems.push(msg); };
const names = new Set();
for (const e of LIB) {
  need(!names.has(e.name), `${e.name}: listed twice`); names.add(e.name);
  const s = setups[e.name] || (e.setup && { targets: e.targets, setup: e.setup });
  need(s && s.setup && s.targets, `${e.name}: no setup or targets`);
  need(!(setups[e.name] && e.setup), `${e.name}: has its own setup but is also in a plan`);
  need(Array.isArray(e.cues) && e.cues.length === 3 && e.cues.every(Boolean), `${e.name}: needs exactly three cues`);
  need(Array.isArray(e.mistakes) && e.mistakes.length === 2 && e.mistakes.every(Boolean), `${e.name}: needs exactly two mistakes`);
  need(e.swaps && ['dumbbells', 'bands', 'bodyweight'].every(k => e.swaps[k]), `${e.name}: needs a swap for dumbbells, bands and bodyweight`);
  e.s = s;
}
for (const k of Object.keys(setups)) need(names.has(k), `${k}: used in a plan but not in the library`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

const areas = [...new Set(LIB.map(e => e.area))];
const lines = [
  '# Exercise library',
  '',
  `${LIB.length} movements. Each has a setup, three cues, two common mistakes, and a swap for dumbbells, resistance bands and bodyweight.`,
  'A cue is one short thing to think about while you lift. Pick one a set, not all three.',
  '',
  'This file is written by `tools/build-exercises.js` from `tools/exercises.js`. Setups come from `tools/plans.js`, so the library and the plans always match. Change those files, not this one.',
  '',
  'General fitness information, not medical advice. See a doctor before starting if you have a condition, and at once for pain, chest pain, dizziness, a hard or growing lump or anything that worries you.',
  'With adjustable dumbbells, tighten the collars or check the lock before every set. Anchor a resistance band to a door anchor made for bands, shut in a locked door on the side where your pull holds the door closed, or to a smooth, solid post. Never a door handle or furniture. Wear shoes, and keep the band under the middle of your foot when you stand on it. Check it for nicks before every use and never pull it to full stretch.',
  '',
  '## Contents',
  '',
  ...areas.map(a => `- **${a}:** ${LIB.filter(e => e.area === a).map(e => e.name).join(', ')}`),
];
for (const a of areas) {
  lines.push('', `## ${a}`);
  for (const e of LIB.filter(x => x.area === a)) {
    lines.push('', `### ${e.name}`, '',
      `**Targets:** ${e.s.targets}.  `,
      `**Used in:** ${uses[e.name] ? [...new Set(uses[e.name])].join(', ') : 'no plan yet'}.`,
      '', `**Setup.** ${e.s.setup}`,
      '', '**Cues**', '', ...e.cues.map(c => `- ${c}`),
      '', '**Common mistakes**', '', ...e.mistakes.map(m => `- ${m}`),
      '', '**Swaps**', '',
      `- **Dumbbells:** ${e.swaps.dumbbells}`, `- **Bands:** ${e.swaps.bands}`, `- **Bodyweight:** ${e.swaps.bodyweight}`);
  }
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, lines.join('\n') + '\n');
console.log(`wrote ${LIB.length} movements to content/exercises.md (${Object.keys(setups).length} from the plans, ${LIB.length - Object.keys(setups).length} extra)`);
