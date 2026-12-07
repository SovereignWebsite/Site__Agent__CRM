// Render a 4-slide outreach carousel (PNG per slide + one PDF) from a JSON card.
// Usage: node carousel.cjs <card.json> <outdir>
// Card: {to:{name,role,org}, from:{name,role,org,talk}, hook, seen_because:[..], debrief:[..], why_sync:[..], talk_about:[3], close, sources:[..]}
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const [,, cardPath, out] = process.argv;
const c = JSON.parse(fs.readFileSync(cardPath, 'utf8'));
fs.mkdirSync(out, { recursive: true });
const esc = s => String(s).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const li = a => a.map(x => `<li>${esc(x)}</li>`).join('');
const css = `*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;font-family:Inter,system-ui,sans-serif;background:#f6f1e7;color:#1d2b24}
.s{width:1080px;height:1350px;padding:90px 84px;display:flex;flex-direction:column;position:relative}
.k{font-size:26px;letter-spacing:.14em;text-transform:uppercase;color:#d9692c;font-weight:700}
h1{font-family:'DM Serif Display',Georgia,serif;font-size:76px;line-height:1.05;margin-top:28px;font-weight:400}
h2{font-family:'DM Serif Display',Georgia,serif;font-size:58px;line-height:1.1;margin:24px 0 36px;font-weight:400}
p,li{font-size:34px;line-height:1.4}ul{padding-left:0;list-style:none}li{margin:0 0 26px;padding-left:44px;position:relative}
li:before{content:'';position:absolute;left:0;top:16px;width:20px;height:20px;border-radius:50%;background:#1f5d44}
ol{padding-left:0;list-style:none;counter-reset:n}ol li:before{counter-increment:n;content:counter(n);background:#1f5d44;color:#fff;width:52px;height:52px;top:0;font-size:30px;display:flex;align-items:center;justify-content:center}ol li{padding-left:80px;min-height:60px}
.who{margin-top:auto;border-top:3px solid #1f5d44;padding-top:28px;font-size:28px;color:#3d4f45}
.pg{position:absolute;right:84px;bottom:60px;font-size:24px;color:#8a978f}
.dark{background:#1f5d44;color:#f6f1e7}.dark .k{color:#f3b48c}.dark li:before{background:#d9692c}.dark .who{border-color:#f3b48c;color:#dce7e0}
.tag{display:inline-block;background:#e8dcc6;border-radius:40px;padding:10px 26px;margin:0 14px 14px 0;font-size:28px}`;
const slides = [
 `<div class="s dark"><div class="k">Black Hat Europe 2026 · ${esc(c.when||'')}</div><h1>${esc(c.hook)}</h1><p style="margin-top:40px;font-size:36px">For ${esc(c.to.name)}, ${esc(c.to.role)}, ${esc(c.to.org)}</p><div class="who">From ${esc(c.from.name)}, ${esc(c.from.role)}, ${esc(c.from.org)}<br>${esc(c.from.talk||'')}</div><div class="pg">1 / 4</div></div>`,
 `<div class="s"><div class="k">You are seeing this because</div><h2>Where your work meets ours</h2><div style="margin-bottom:30px">${(c.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div><ul>${li(c.seen_because)}</ul><div class="pg">2 / 4</div></div>`,
 `<div class="s"><div class="k">What I am working on</div><h2>${esc(c.debrief_title||'The short debrief')}</h2><ul>${li(c.debrief)}</ul><div class="pg">3 / 4</div></div>`,
 `<div class="s dark"><div class="k">Why we should talk</div><h2>Three things, twenty minutes</h2><ol>${li(c.talk_about)}</ol><p style="margin-top:20px">${esc(c.close||'')}</p><div class="who">${(c.sources||[]).map(esc).join(' · ')}</div><div class="pg">4 / 4</div></div>`
];
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const all = slides.map(s => `<section style="page-break-after:always">${s}</section>`).join('');
  for (let i = 0; i < slides.length; i++) {
    await pg.setContent(`<!doctype html><meta charset="utf-8"><style>${css}</style>${slides[i]}`);
    await pg.screenshot({ path: path.join(out, `slide-${i+1}.png`) });
  }
  await pg.setContent(`<!doctype html><meta charset="utf-8"><style>${css}@page{size:1080px 1350px;margin:0}</style>${all}`);
  await pg.pdf({ path: path.join(out, 'carousel.pdf'), width: '1080px', height: '1350px', printBackground: true });
  await b.close(); console.log('rendered', out);
})();
