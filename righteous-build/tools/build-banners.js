// Renders the cover and photo strips for the Word plans into docs/img/.
// Run: node righteous-build/tools/build-banners.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const PLANS = require('./plans.js');
const root = path.join(__dirname, '..');
const I = 'file://' + path.join(root, 'app/img') + '/';
const OUT = path.join(root, 'docs/img');
const css = `@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@500&display=swap');
*{margin:0;box-sizing:border-box}body{font-family:'Barlow Condensed',Arial,sans-serif;color:#FFF3E2}
.b{position:relative;overflow:hidden;background:#26140C}.b img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.b .g{position:absolute;inset:0}.t{position:absolute;z-index:2}`;
const cover = P => `<div class="b" style="width:2100px;height:1250px"><img src="${I}${P.cover[0]}" style="object-position:${P.cover[1]}">
<div class="g" style="background:linear-gradient(100deg,rgba(38,20,12,.96) 0%,rgba(96,38,10,.74) 50%,rgba(200,67,14,.22) 100%)"></div>
<div class="t" style="left:150px;top:120px;display:flex;align-items:center;gap:22px;font-weight:800;font-size:58px;letter-spacing:.08em"><i style="width:22px;height:46px;background:linear-gradient(#F0A62B,#D9480F);transform:skewX(-12deg);display:block"></i>RIGHTEOUS BUILD</div>
<div class="t" style="left:150px;bottom:150px;right:150px">
<div style="font-weight:700;font-size:46px;letter-spacing:.2em;color:#F0A62B">MIND · BODY · FAITH · PATIENCE</div>
<div style="font-weight:800;font-size:228px;line-height:.95;margin-top:20px">${P.lines.join('<br>')}</div>
<div style="font-family:Barlow,Arial;font-weight:500;font-size:50px;margin-top:34px;color:rgba(255,243,226,.92)">${P.sub}</div></div></div>`;
const strip = (img, pos, grad = true, warm = false) => `<div class="b" style="width:1720px;height:430px"><img src="${I}${img}" style="object-position:${pos};${warm ? 'filter:sepia(.6) saturate(1.5) hue-rotate(-12deg)' : ''}">${grad ? '<div class="g" style="background:linear-gradient(100deg,rgba(38,20,12,.55) 0%,rgba(140,50,10,.25) 60%,rgba(200,67,14,.08) 100%)"></div>' : ''}</div>`;
const duo = (a, b) => `<div style="width:1720px;height:430px;display:flex;gap:16px;background:#fff"><div class="b" style="flex:1"><img src="${I}${a}"></div><div class="b" style="flex:1"><img src="${I}${b}" style="filter:sepia(.35) saturate(1.2)"></div></div>`;
(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rb-banner-'));
  const br = await chromium.launch(); const pg = await br.newPage({ deviceScaleFactor: 1 });
  const shots = { progress: [strip('dumbbell-bw.jpg', '50% 28%', true, true), 1720, 430], breathe: [strip('sunrise-man.jpg', '50% 45%', false), 1720, 430],
    stack: [duo('capsules.jpg', 'powder.jpg'), 1720, 430], log: [strip('rack.jpg', '50% 60%'), 1720, 430] };
  for (const P of PLANS) { shots[`cover-${P.slug}`] = [cover(P), 2100, 1250]; shots[`routine-${P.slug}`] = [strip(P.strip[0], P.strip[1]), 1720, 430]; }
  for (const [k, [html, w, h]] of Object.entries(shots)) {
    await pg.setViewportSize({ width: w, height: h });
    const f = path.join(tmp, k + '.html'); fs.writeFileSync(f, `<!doctype html><meta charset=utf-8><style>${css}</style>${html}`);
    await pg.goto('file://' + f, { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(OUT, k + '.jpg'), type: 'jpeg', quality: 86 });
  }
  await br.close(); fs.rmSync(tmp, { recursive: true, force: true });
  console.log('wrote', Object.keys(shots).length, 'images to docs/img');
})();
