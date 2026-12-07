const { chromium } = require('playwright'); const fs = require('fs');
const key = fs.readFileSync(process.env.HOME + '/.sw-secret/vaults/bh-eu-2026.vault-key', 'utf8').trim();
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
  await p.goto('https://crm.tool.sovereignweb.site/app/#/open', { waitUntil: 'networkidle' });
  await p.fill('#k-crm', key);
  await p.click('form:has(#k-crm) button[type=submit]');
  await p.waitForTimeout(9000);
  console.log('url', p.url().replace(/#.*/, '#…'));
  console.log((await p.innerText('main').catch(() => '')).slice(0, 1200).replace(/\n+/g, ' | '));
  await p.screenshot({ path: process.argv[2] + '/board.png' });
  await b.close();
})();
