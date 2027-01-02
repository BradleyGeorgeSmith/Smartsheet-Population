// Writes the body-part plans from tools/plans.js into app/index.html,
// between the "plans:start" and "plans:end" markers.
// Run: node righteous-build/tools/build-app-plans.js
// The upper-body and full-body plans in the app are hand-written and are not touched.

const fs = require('fs');
const path = require('path');
const PLANS = require('./plans.js');

const APP = path.join(__dirname, '..', 'app', 'index.html');
const START = '/* plans:start';
const END = '/* plans:end */';

const kebab = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function exercise(slug, row, bodyweight) {
  const [name, target, sets, rest, setup] = row;
  const m = sets.match(/^(\d+)(?:–(\d+))? sets × (\d+)–(\d+) (reps|seconds|steps)( per \w+)?$/);
  if (!m) throw new Error(`Cannot read sets for ${slug} / ${name}: "${sets}"`);
  const r = rest.match(/(\d+)(?:–(\d+))? seconds$/);
  if (!r) throw new Error(`Cannot read rest for ${slug} / ${name}: "${rest}"`);
  const min = +m[1], max = +(m[2] || m[1]);
  const ex = {
    id: `${slug}-${kebab(name)}`, name, target,
    lo: +m[3], hi: +m[4], unit: m[5], per: m[6] || '',
    rest: [+r[1], +(r[2] || r[1])],
    sets: max, min, setsLabel: sets.split(' × ')[0],
    setup: setup.replace(/^Setup:\s*/, ''),
  };
  if (bodyweight || /push-up|plank/i.test(name)) ex.body = true; // no weight to add: the hint says to make the move harder
  return ex;
}

const out = {};
for (const p of PLANS) {
  if (p.tailor) continue; // the upper-body plan stays hand-written in the app
  const bodyweight = p.unit === 'moves';
  out[p.slug] = {
    name: p.name, short: p.short || p.name, draft: false, img: `img/${p.cover[0]}`,
    intro: p.how, need: p.need, begin: p.beginners, warm: p.routineIntro,
    progress: p.page3.sections[0][1], food: p.page3.sections[1][1],
    check: p.page3.callout, other: p.page3.weekNote,
    ex: p.ex.map(row => exercise(p.slug, row, bodyweight)),
  };
}

const block = `${START} (written by tools/build-app-plans.js from tools/plans.js; do not edit by hand) */\n`
  + `const FOCUS_PLANS = ${JSON.stringify(out, null, 1)};\n${END}`;

const html = fs.readFileSync(APP, 'utf8');
const a = html.indexOf(START), b = html.indexOf(END);
if (a < 0 || b < 0 || b < a) throw new Error('Markers "plans:start" and "plans:end" not found in app/index.html');
fs.writeFileSync(APP, html.slice(0, a) + block + html.slice(b + END.length));
console.log(`wrote ${Object.keys(out).length} plans into app/index.html: ${Object.keys(out).join(', ')}`);
