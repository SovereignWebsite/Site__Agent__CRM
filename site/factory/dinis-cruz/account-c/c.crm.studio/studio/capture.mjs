// c.crm.studio (from a.crm.studio's tool): deterministic captures of the CRM tool in demo mode, for the in-browser player (videos/player.js).
// Usage (from this folder):  node studio/capture.mjs videos/<slug>
// Reads videos/<slug>/script.json and writes, beside it: one WebP per distinct screen (s-<hash>.webp, no overlay),
// scenes.json (what the player animates: screen, marked box, caption, seconds) and manifest.json (hashes).
// No video file: the player draws the highlight, the caption and the presenter, and speaks the caption.
// Same script, same site version, same fonts: same screens. The clock is pinned, randomness is seeded and only the
// CRM's own host is reached (anything else is blocked), so nothing real can appear. Needs Playwright and ffmpeg.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync, rmSync, mkdtempSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
const { chromium } = createRequire(import.meta.url)('playwright'); // CommonJS require finds a global install too

const dir = process.argv[2]; if (!dir) { console.error('usage: node studio/capture.mjs videos/<slug>'); process.exit(2); }
const S = JSON.parse(readFileSync(join(dir, 'script.json'), 'utf8'));
const W = 1280, H = 720;
const ALLOW = new Set(S.allow_hosts || ['crm.tool.sovereignweb.site']);
const sha = (b) => createHash('sha256').update(b).digest('hex');
const tmp = mkdtempSync(join(tmpdir(), 'crm-studio-'));
for (const f of readdirSync(dir)) if (/^s-[0-9a-f]+\.webp$/.test(f)) rmSync(join(dir, f)); // old screens go; this run writes its own

const LAUNCH = { args: ['--lang=en-GB'], env: { ...process.env, LANG: 'en_GB.UTF-8', LANGUAGE: 'en_GB' } }; // dates as 23/11/2026
const CTX = { viewport: { width: W, height: H }, deviceScaleFactor: 1, locale: 'en-GB', timezoneId: 'UTC', colorScheme: 'light', reducedMotion: 'reduce' };
// profile: a script that needs the same browser key every run (a decision sealed to it) uses a persistent browser
// profile, whose folder is given in STUDIO_PROFILE (in the session's scratchpad, never in this repository).
let b, ctx;
if (S.profile) { const dirp = process.env.STUDIO_PROFILE; if (!dirp) { console.error(`${S.slug}: set STUDIO_PROFILE to its browser profile folder (see restart.md)`); process.exit(2); }
  ctx = await chromium.launchPersistentContext(dirp, { ...LAUNCH, ...CTX }); b = { newContext: (o) => chromium.launch(LAUNCH).then((x) => x.newContext(o)), close: () => ctx.close() }; }
else { b = await chromium.launch(LAUNCH); ctx = await b.newContext(CTX); }
// Only reads leave the browser: GETs to the allowed hosts. Any POST, PUT or DELETE (a request to the keeper, a
// vault write) is aborted, so a capture can never send or write anything, whatever a script clicks.
const SAFE = (r) => { const q = r.request(), u = new URL(q.url()); return (u.protocol === 'data:' || (ALLOW.has(u.host) && ['GET', 'HEAD'].includes(q.method()))) ? r.continue() : r.abort(); };
await ctx.route('**/*', SAFE);
// fixtures: answer some GETs from files beside the script (e.g. a decision sealed to the profile's key).
for (const [glob, file] of Object.entries(S.fixtures || {})) await ctx.route(glob, (r) => r.request().method() === 'GET'
  ? r.fulfill({ contentType: 'application/json', body: readFileSync(join(dir, file), 'utf8') }) : r.abort());
if (S.permissions) await ctx.grantPermissions(S.permissions, { origin: S.base });
const p = ctx.pages()[0] || await ctx.newPage();
await p.clock.setFixedTime(new Date(S.clock || '2026-11-24T10:00:00Z'));
// Seeded randomness, so ids the app makes for demo writes (a-xxxxxxxx) are the same in every capture.
await p.addInitScript((seed) => { let s = seed >>> 0; const r = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  Math.random = r; crypto.getRandomValues = (a) => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); for (let i = 0; i < u.length; i++) u[i] = Math.floor(r() * 256); return a; };
  crypto.randomUUID = () => '00000000-0000-4000-8000-' + String(Math.floor(r() * 1e12)).padStart(12, '0'); }, S.seed ?? 42);

// The app may move focus after it renders (a caret blinks, a focus ring shows), so blur before every shot,
// and shoot until two shots in a row match, so a screen never catches the page mid-render.
// A script may mask what changes every run or should not be shown (a made-up person's fresh key, its QR code):
// the mask is a flat box drawn over those elements in the screenshot, so nothing of them is kept.
const MASK = S.mask || [];
// redact: inside these elements, every fingerprint-like run of hex (8 or more) is shown as dots in the screenshot,
// where a whole mask would hide too much (a badge that says "Verified key ✓ 1a2b3c4d" keeps its words).
const REDACT = S.redact || [];
const redact = async () => { if (REDACT.length) await p.evaluate((sels) => { for (const sel of sels) for (const el of document.querySelectorAll(sel)) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) n.nodeValue = n.nodeValue.replace(/(?=[0-9a-f]*[a-f])[0-9a-f]{8,}/g, '••••••••');
    if (el.title) el.title = el.title.replace(/(?=[0-9a-f]*[a-f])[0-9a-f]{8,}/g, '••••••••'); } }, REDACT); };
// c.crm.studio (design.c, 29 Nov): each mask is a flat box with a label inside ("QR code: hidden"), so it never
// reads as a broken image. Labels come from the script's mask_labels (selector: label), else "hidden".
const LABELS = S.mask_labels || {};
const masks = async () => { const boxes = [];
  for (const m of MASK) for (const l of await p.locator(m).all()) { const r = await l.boundingBox().catch(() => null); if (r && r.width > 2 && r.height > 2) { const x = Math.floor(r.x), y = Math.floor(r.y); boxes.push({ x, y, width: Math.ceil(r.x + r.width) - x, height: Math.ceil(r.y + r.height) - y, label: LABELS[m] || 'hidden' }); } } // whole pixels: a fractional box flickered (30 Nov)
  await p.evaluate((bs) => { for (const b of bs) { const d = document.createElement('div'); d.className = 'studio-mask';
    Object.assign(d.style, { position: 'fixed', left: b.x + 'px', top: b.y + 'px', width: b.width + 'px', height: b.height + 'px', background: '#c9cec8', color: '#2b2f2c', zIndex: 2147483647,
      display: 'flex', alignItems: 'center', justifyContent: 'center', font: '600 ' + Math.max(11, Math.min(18, b.height - 4)) + 'px/1 system-ui,sans-serif', overflow: 'hidden', whiteSpace: 'nowrap', borderRadius: '4px' });
    d.textContent = b.label; document.body.append(d); } }, boxes); };
const unmask = () => p.evaluate(() => document.querySelectorAll('.studio-mask').forEach((d) => d.remove()));
// No hover left under the mouse after a click (it made a button border flicker, 30 Nov).
const still = async () => { await p.mouse.move(1, 1); await p.evaluate(() => { document.activeElement?.blur?.(); if (!document.getElementById('studio-nofocus')) { const st = document.createElement('style'); st.id = 'studio-nofocus'; st.textContent = '*:focus,*:focus-visible{outline:none!important}*{transition:none!important}'; document.head.append(st); } }); await redact(); await masks();
  try { return await p.screenshot({ caret: 'hide', animations: 'disabled' }); } finally { await unmask(); } };
// loose: a scene whose page keeps one or two pixels moving (the sign-off panel's button edge since v0.1.58) takes its
// latest shot after a few tries; check it by eye.
const settle = async (i, loose) => { let shot = await still(), same = 0; for (let n = 0; ; n++) { if (loose && n > 6) return shot; await p.waitForTimeout(300); const next = await still(); if (next.equals(shot)) { if (++same === 2) return shot; } else same = 0; shot = next;
  if (n > 20) { if (process.env.STUDIO_DEBUG) { writeFileSync(join(process.env.STUDIO_DEBUG, 'a.png'), shot); writeFileSync(join(process.env.STUDIO_DEBUG, 'b.png'), await still()); } throw new Error(`scene ${i + 1}: the page never settled`); } } };

let version = null; const screens = new Map(); const out = [];
for (const [i, sc] of S.scenes.entries()) {
  const scene = { caption: sc.caption, seconds: sc.seconds, ...(sc.wide ? { wide: true } : {}) };
  if (sc.card) { out.push({ ...scene, card: sc.card }); continue; } // cards are drawn by the player, not captured
  if (sc.diagram) { out.push({ ...scene, diagram: sc.diagram }); continue; } // so are diagrams: the ids to light up
  // reuse: a screen captured elsewhere (e.g. from a review branch), copied with its box and a note of where it came from.
  if (sc.reuse) { const f = sc.reuse.screen.split('/').pop(); copyFileSync(join(dir, sc.reuse.screen), join(dir, f));
    if (!screens.has(f)) screens.set(f, sha(readFileSync(join(dir, f)))); out.push({ ...scene, screen: f, ...(sc.reuse.box ? { box: sc.reuse.box } : {}), from: sc.reuse.from }); continue; }
  for (const a of sc.do || []) {
    if (a.goto) { await p.goto(/^https:/.test(a.goto) ? a.goto : S.base + a.goto, { waitUntil: 'networkidle' });
      if (S.text_style && !/^\/app\//.test(new URL(p.url()).pathname)) await p.addStyleTag({ content: S.text_style }); } // a plain-text page made readable
    if (a.hash) await p.evaluate((h) => { location.hash = h; }, a.hash); // in-page: keeps the demo's writes in this tab
    if (a.click) await p.locator(a.click).first().click();
    if (a.fill) await p.locator(a.fill[0]).first().fill(a.fill[1]);
    if (a.select) await p.locator(a.select[0]).first().selectOption(a.select[1]);
    if (a.wait) await p.locator(a.wait).first().waitFor({ timeout: 60000 }); // e.g. a key being made
    // keyfrom: a second made-up person logs in, in a separate browser context, and their PUBLIC key text (the
    // You page's #mykey, the same as their QR code) is pasted into a field here. That context is thrown away.
    if (a.keyfrom) { const other = await b.newContext({ locale: 'en-GB', timezoneId: 'UTC' });
      await other.route('**/*', SAFE);
      const q = await other.newPage(); await q.goto(`${S.base}/app/#/me`, { waitUntil: 'networkidle' });
      await q.fill('#li-name', a.keyfrom.name); await q.click('main button:has-text("Log in")'); await q.locator('#mykey').waitFor({ timeout: 60000 });
      const text = await q.inputValue('#mykey'); await other.close(); await p.locator(a.keyfrom.into).first().fill(text); }
    if (a.scroll) await p.locator(a.scroll).first().scrollIntoViewIfNeeded();
    if (a.top) await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForLoadState('networkidle'); await p.waitForTimeout(400);
  }
  if (!version && p.url().startsWith(S.base)) version = await p.evaluate(() => (document.body.innerText.match(/v\d+\.\d+\.\d+ · [0-9a-f]{7} · \d{4}-\d\d-\d\d/) || [null])[0]);
  // mark_text: frame a passage of a plain-text page (a markdown file served as text) from one string to the end of
  // another (or to the end of that line), scrolled to near the top; no element to select there.
  if (sc.mark_text) { await redact(); const r = await p.evaluate(([a, b]) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n; (n = w.nextNode());) { const i = n.data.indexOf(a); if (i < 0) continue; let j = b ? n.data.indexOf(b, i) : -1; j = j >= 0 ? j + b.length : (n.data.indexOf('\n', i) < 0 ? n.data.length : n.data.indexOf('\n', i));
        const g = document.createRange(); g.setStart(n, i); g.setEnd(n, j); let q = g.getBoundingClientRect(); window.scrollTo(0, Math.max(0, q.top + window.scrollY - 120));
        q = g.getBoundingClientRect(); return { x: q.x, y: q.y, width: q.width, height: q.height }; } return null; }, [sc.mark_text, sc.mark_to || null]);
    if (!r) throw new Error(`scene ${i + 1}: text not found: ${sc.mark_text}`);
    const x = Math.max(Math.round(r.x), 4), y = Math.max(Math.round(r.y), 4);
    scene.box = { x, y, w: Math.min(Math.round(r.x + r.width), W - 4) - x, h: Math.min(Math.round(r.y + r.height), H - 4) - y }; if (sc.clip_w) scene.box.w = Math.min(scene.box.w, sc.clip_w); }
  if (sc.mark) { const l = p.locator(sc.mark).first(); if (!sc.stay) await l.scrollIntoViewIfNeeded();
    if (sc.scroll_by) await p.evaluate((y) => window.scrollBy({ top: y, behavior: 'instant' }), sc.scroll_by);
    for (let last = -1, n = 0; n < 40; n++) { const y = await p.evaluate(() => window.scrollY); if (y === last) break; last = y; await p.waitForTimeout(100); }
    await redact(); // measure what will be shown
    const r = await l.boundingBox(); if (!r) throw new Error(`scene ${i + 1}: nothing to mark at ${sc.mark}`);
    // Whole pixels, kept inside the screen, so the box is the same in every capture.
    const x = Math.max(Math.round(r.x), 4), y = Math.max(Math.round(r.y), 4);
    scene.box = { x, y, w: Math.min(Math.round(r.x + r.width), W - 4) - x, h: Math.min(Math.round(r.y + r.height), H - 4) - y };
    if (sc.clip_w) scene.box.w = Math.min(scene.box.w, sc.clip_w); } // a full-width mark kept to its left part, so the player can zoom (design.c, frames round 1)
  const png = await settle(i, !!sc.loose); const id = sha(png).slice(0, 16);
  if (!screens.has(id)) { const f = join(tmp, `${id}.png`); writeFileSync(f, png);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', f, '-c:v', 'libwebp', '-lossless', '0', '-quality', '82', '-compression_level', '6', '-map_metadata', '-1', '-fflags', '+bitexact', join(dir, `s-${id}.webp`)]);
    screens.set(id, sha(readFileSync(join(dir, `s-${id}.webp`)))); }
  scene.screen = `s-${id}.webp`; out.push(scene);
}
await b.close(); rmSync(tmp, { recursive: true, force: true });

const data = { slug: S.slug, title: S.title, site: S.base, site_version: version, clock: S.clock, width: W, height: H,
  seconds: out.reduce((t, s) => t + s.seconds, 0), presenter: S.presenter || 'Studio', ...(S.diagram ? { diagram: S.diagram } : {}), ...(S.diagrams ? { diagrams: S.diagrams } : {}), scenes: out };
writeFileSync(join(dir, 'scenes.json'), JSON.stringify(data, null, 1) + '\n');
writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ slug: S.slug, site_version: version, clock: S.clock, scenes: out.length,
  screens: Object.fromEntries([...screens].map(([id, h]) => [id.endsWith('.webp') ? id : `s-${id}.webp`, h])), scenes_json_sha256: sha(readFileSync(join(dir, 'scenes.json'))),
  made_by: 'c.crm.studio@SovereignWebsite.dinis', tool: 'studio/capture.mjs' }, null, 2) + '\n');
console.log(`${S.slug}: ${out.length} scenes, ${screens.size} screens, ${data.seconds} s, site ${version}`);
