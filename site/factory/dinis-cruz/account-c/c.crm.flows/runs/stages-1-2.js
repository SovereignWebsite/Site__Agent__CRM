// Stages 1 and 2 of c.crm.flows/test-plan.md on the live demo. Synthetic data only. Nothing is sent.
// Run: node stages-1-2.js <output-folder> (Playwright with Chromium). Writes results.json and a masked screenshot per failure.
// By c.crm.flows@SovereignWebsite.dinis, 29 Nov 2026.
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = 'https://crm.tool.sovereignweb.site/app/';
const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const results = [];
let version = '';
const today = new Date().toISOString().slice(0, 10);

async function shot(page, id) {
  const p = `${OUT}/${id}.png`;
  await page.screenshot({ path: p, mask: [page.locator('canvas, img, code, textarea, pre, .fp, #mykey')] }).catch(() => {});
  return `${id}.png`;
}
async function test(page, id, what, fn) {
  try {
    const note = await fn();
    results.push({ id, what, result: 'pass', note: note || '' });
  } catch (e) {
    const s = await shot(page, id);
    results.push({ id, what, result: 'fail', note: String(e.message).split('\n')[0].slice(0, 300), shot: s });
  }
  console.log(results.at(-1).id, results.at(-1).result, results.at(-1).note);
}
const expect = (c, m) => { if (!c) throw new Error(m); };
const go = async (page, hash) => { await page.goto(BASE + hash); await page.waitForTimeout(1200); };
const body = (page) => page.locator('main, body').first().innerText();
async function openDetails(page, sel) { await page.evaluate((s) => { const f = document.querySelector(s); const d = f && f.closest('details'); if (d) d.open = true; }, sel); }
async function pendingText(page) { await page.waitForSelector('#w-go', { timeout: 8000 }); return await body(page); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  page.on('dialog', (d) => d.dismiss());

  // Stage 1
  await test(page, 'T1', 'The demo opens', async () => {
    await go(page, '');
    const mode = await page.locator('#mode').innerText();
    const banner = await page.locator('#banner').innerText();
    version = (await page.locator('footer').innerText()).match(/v\d+\.\d+\.\d+[^\n]*/)?.[0] || '';
    expect(/Vault: Demo/.test(mode), `mode chip says "${mode}"`);
    expect(/Synthetic demo/.test(banner), `banner says "${banner}"`);
    expect(/today/.test(page.url()) || /Today/.test(await body(page)), 'did not open on Today');
    return `"${mode.replace(' ▾', '')}"; banner "${banner.slice(0, 60)}..."`;
  });
  await test(page, 'T2', "Today's count line and cards", async () => {
    await go(page, '#/today');
    const t = await body(page);
    const m = t.match(/\d+ compan[^\n]*need you[^\n]*/);
    expect(m, 'no count line');
    const actions = await page.locator('main a.button, main button').count();
    expect(actions > 0, 'no actions on cards');
    return m[0].trim();
  });
  await test(page, 'T3', 'Follow-ups rule: 5 days or more, oldest first', async () => {
    await go(page, '#/follow-ups');
    const days = await page.locator('table.grid tbody tr td.num').allInnerTexts();
    expect(days.length > 0, 'no rows');
    const n = days.map(Number);
    expect(n.every((d) => d >= 5), `a row under 5 days: ${n}`);
    expect(n.every((d, i) => i === 0 || n[i - 1] >= d), `not oldest first: ${n}`);
    return `${n.length} rows, days ${n.join(', ')}`;
  });
  let newOrg = null;
  await test(page, 'T4', 'Add a company met at Web Summit', async () => {
    await go(page, '#/board');
    await openDetails(page, '#add-org');
    await page.fill('#o-name', 'Example Harbour');
    await page.fill('#o-domain', 'harbour.example.com');
    await page.fill('#o-next', 'send the deck');
    await page.locator('#add-org button[type=submit]').click();
    const t = await pendingText(page);
    expect(/orgs\//.test(t) && /crm\/leads\//.test(t), 'pending page does not list orgs/ and crm/leads/');
    await page.click('#w-go'); await page.waitForTimeout(1200);
    await go(page, '#/board');
    const link = page.locator('a', { hasText: 'Example Harbour' }).first();
    expect(await link.count(), 'not on the board after Write it');
    newOrg = (await link.getAttribute('href')).split('/').pop();
    return `files listed: orgs/ and crm/leads/; on the board as ${newOrg}`;
  });
  await test(page, 'T5', 'Add a synthetic person met at Web Summit', async () => {
    expect(newOrg, 'needs T4');
    await go(page, `#/company/${newOrg}`);
    await openDetails(page, '#add-person');
    await page.fill('#p-name', 'Ada Example');
    await page.fill('#p-email', 'ada@harbour.example.com');
    if (await page.locator('#p-role').count()) await page.fill('#p-role', 'Partner');
    await page.fill('#p-met', 'Web Summit 2026');
    await page.locator('#add-person button[type=submit]').click();
    const t = await pendingText(page);
    expect(/people\//.test(t), 'pending page does not list people/');
    await page.click('#w-go'); await page.waitForTimeout(1200);
    await go(page, `#/company/${newOrg}`);
    const b = await body(page);
    expect(/Ada Example/.test(b), 'person not shown');
    expect(/Web Summit 2026/.test(b), 'met not shown');
    expect(/No key yet/.test(b), '"No key yet" not shown');
    const hasType = await page.locator('#add-person select, #add-person [id^=p-type]').count();
    return `people/ file; shows met and No key yet. Add a person has a type field: ${hasType ? 'yes' : 'no'}`;
  });
  await test(page, 'T4b', 'Example Harbour gone after reload (nothing saved)', async () => {
    await page.goto(BASE + '#/board'); await page.reload(); await page.waitForTimeout(1500);
    expect(!(await page.locator('a', { hasText: 'Example Harbour' }).count()), 'still there after reload');
  });
  await test(page, 'T6', 'A synthetic person off the reserved domains is refused (import)', async () => {
    await go(page, '#/import');
    await page.fill('#i-text', 'company,domain,person,email,type\nExample Pier,pier.example.com,Bo Example,bo@harbour.test,synthetic\n');
    await page.locator('#import button[type=submit]').click();
    await page.waitForTimeout(1200);
    const t = await body(page);
    const m = t.match(/line \d+:[^\n]*/);
    expect(m && /example/.test(m[0]), `no refusal line; page says: ${t.slice(0, 200)}`);
    return m[0];
  });
  await test(page, 'T7', 'Import: existing company matched, new one added', async () => {
    await go(page, '#/import');
    await page.fill('#i-text', 'company,domain,person,email,met\nExample Ventures (demo),ventures.example.net,Cy Example,cy@ventures.example.net,Web Summit 2026\nExample Quay,quay.example.org,Di Example,di@quay.example.org,Web Summit 2026\nExample Bad,,No Email,,\n');
    await page.locator('#import button[type=submit]').click();
    await page.waitForTimeout(1200);
    const t = await body(page);
    const counts = t.match(/[^\n]*(compan|people|person)[^\n]*\d[^\n]*/i);
    expect(/w-go/.test(await page.content()) || counts, 'no summary');
    return (counts ? counts[0] : '').slice(0, 200) + ((t.match(/line \d+:[^\n]*/) || [''])[0] ? ' | ' + t.match(/line \d+:[^\n]*/)[0] : '');
  });
  await test(page, 'T8', 'Log a hello as a note', async () => {
    await go(page, '#/company/o06?log=1');
    await openDetails(page, '#log-action');
    await page.selectOption('#a-kind', 'note');
    await page.selectOption('#a-dir', 'none');
    await page.fill('#a-at', today);
    await page.selectOption('#a-person', '').catch(() => {});
    await page.fill('#a-sum', 'hello from the test');
    await page.locator('#log-action button[type=submit]').click();
    const t = await pendingText(page);
    expect(/crm\/actions\//.test(t), 'pending page does not list crm/actions/');
    await page.click('#w-go'); await page.waitForTimeout(1200);
    await go(page, '#/company/o06');
    expect(/hello from the test/.test(await body(page)), 'not in Activity');
    return 'crm/actions/ file; shown in Activity';
  });
  async function logEmailOut(sum) {
    await go(page, '#/company/o06?log=1');
    await openDetails(page, '#log-action');
    await page.selectOption('#a-kind', 'email');
    await page.selectOption('#a-dir', 'out');
    await page.selectOption('#a-person', 'p06');
    await page.fill('#a-at', today);
    await page.fill('#a-sum', sum);
    await page.locator('#log-action button[type=submit]').click();
    return await pendingText(page);
  }
  await test(page, 'T9', 'The nudge warning (log one email out to Rui Kowalski, then a second)', async () => {
    const first = await logEmailOut('first nudge');
    expect(!/Already reached out/.test(first), 'warned on the first');
    await page.click('#w-go'); await page.waitForTimeout(1200);
    const t = await logEmailOut('a second nudge');
    const m = t.match(/Already reached out[^\n]*/);
    expect(m, 'no warning on the second');
    await page.click('#w-cancel').catch(() => {});
    return 'none on the first (his last thread message is his reply); on the second: ' + m[0].slice(0, 160);
  });
  await test(page, 'T10', 'Move a lead', async () => {
    await go(page, '#/company/o06');
    await openDetails(page, '#edit-lead');
    await page.selectOption('#l-stage', 'talking');
    await page.fill('#l-next', 'book a call');
    await page.locator('#edit-lead button[type=submit]').click();
    const t = await pendingText(page);
    expect(/crm\/leads\/o06\.json/.test(t), 'pending page does not list crm/leads/o06.json');
    await page.click('#w-go'); await page.waitForTimeout(1200);
    await go(page, '#/board');
    const row = await page.locator('tr', { hasText: 'Example Ventures' }).first().innerText();
    expect(/Talking/.test(row) && /book a call/.test(row), `board row: ${row}`);
    return 'crm/leads/o06.json; board row shows Talking, book a call';
  });
  async function writeEmail(subject) {
    await go(page, '#/company/o06');
    await openDetails(page, '#write-email');
    await page.selectOption('#e-person', 'p06');
    await page.fill('#e-subject', subject);
    await page.fill('#e-text', 'A made-up follow-up for the test.');
    await page.locator('#write-email button[type=submit]').click();
    const t = await pendingText(page);
    await page.click('#w-go'); await page.waitForTimeout(1200);
    return t;
  }
  await test(page, 'T11', 'Write an email to the Outbox', async () => {
    const t = await writeEmail('Test follow-up one');
    expect(/drafts\//.test(t), 'pending page does not list drafts/');
    await go(page, '#/outbox');
    const row = await page.locator('tr', { hasText: 'Test follow-up one' }).first().innerText();
    expect(/Not signed off/.test(row), `outbox row: ${row}`);
    return 'drafts/ file; Outbox row "Not signed off"';
  });
  await test(page, 'T12', 'People page', async () => {
    await go(page, '#/people');
    const t = await body(page);
    const none = (t.match(/None yet/g) || []).length;
    expect(/team/i.test(t) && /agents/i.test(t) && /synthetic/i.test(t), 'three groups not found');
    return `three groups; "None yet" ${none} times`;
  });
  await test(page, 'T13', 'Unlinked threads: link one', async () => {
    await go(page, '#/threads');
    const btn = page.locator('main button, main a.button').filter({ hasText: /Link/ }).first();
    expect(await btn.count(), 'no Link button');
    await btn.click();
    const t = await pendingText(page);
    expect(/crm\/links\//.test(t), 'pending page does not list crm/links/');
    return 'crm/links/ file listed';
  });

  // Stage 2
  await test(page, 'T14', 'Log in', async () => {
    await go(page, '#/me');
    await page.fill('#li-name', 'Sam Sample');
    await page.locator('#login button[type=submit]').click();
    await page.locator('#copykey, button:has-text("Copy as text")').first().waitFor({ timeout: 30000 });
    const qr = await page.locator('canvas, img, svg').count();
    expect(qr > 0, 'no QR');
    return 'browser key made; QR shown (fingerprint not recorded)';
  });
  await test(page, 'T15', 'Sign off', async () => {
    await writeEmail('Test follow-up two');
    await go(page, '#/outbox');
    const row = page.locator('tr', { hasText: 'Test follow-up two' }).first();
    await row.locator('[data-approve]').click();
    await page.waitForTimeout(3000);
    const r = await page.locator('tr', { hasText: 'Test follow-up two' }).first().innerText();
    const st = await page.locator('#ob-status').innerText().catch(() => '');
    if (!/Signed off/.test(r) && (await page.locator('#w-go').count())) { await page.click('#w-go'); await page.waitForTimeout(1500); await go(page, '#/outbox'); }
    const r2 = await page.locator('tr', { hasText: 'Test follow-up two' }).first().innerText();
    expect(/Signed off/.test(r2), `row: ${r2}; status: ${st}`);
    return `row "${r2.replace(/\s+/g, ' ').slice(0, 120)}"`;
  });
  await test(page, 'T16', 'Record a verified key', async () => {
    const ctx2 = await browser.newContext();
    const p2 = await ctx2.newPage();
    await p2.goto(BASE + '#/me'); await p2.waitForTimeout(1200);
    await p2.fill('#li-name', 'Rui Test Key');
    await p2.locator('#login button[type=submit]').click();
    await p2.locator('#mykey').waitFor({ timeout: 30000 });
    const k = await p2.locator('#mykey').inputValue();
    await ctx2.close();
    expect(k, 'could not read the second profile\'s key text');
    await go(page, '#/company/o06');
    const form = page.locator('form.add-key[data-person="p06"]');
    await page.evaluate(() => { const f = document.querySelector('form.add-key[data-person="p06"]'); const d = f && f.closest('details'); if (d) d.open = true; });
    expect(await form.count(), 'no Add their key form for p06');
    await page.fill('[data-keytext="p06"]', k);
    await form.locator('button[type=submit]').click();
    const t = await pendingText(page);
    expect(/crm\/keys\//.test(t), 'pending page does not list crm/keys/');
    await page.click('#w-go'); await page.waitForTimeout(1500);
    await go(page, '#/company/o06');
    expect(/Verified key/.test(await body(page)), '"Verified key" not shown');
    await go(page, '#/contacts');
    expect(/Key/.test(await body(page)), 'no Key column');
    return 'crm/keys/ file; "Verified key" on the person; Key column in Contacts';
  });
  results.push({ id: 'T17', what: 'Reply as a synthetic user', result: 'blocked', note: 'the demo has no person of type synthetic (T12)' });
  results.push({ id: 'T18', what: 'A code from an unknown sender is refused', result: 'not run', note: 'needs a sealed code signed by an untrusted key; the CRM pages cannot make one, and I did not build one' });

  fs.writeFileSync(`${OUT}/results.json`, JSON.stringify({ version, at: new Date().toISOString(), results }, null, 2));
  await browser.close();
})();
