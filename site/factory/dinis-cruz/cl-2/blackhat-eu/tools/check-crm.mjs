import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const M = await import(process.argv[2]); const root = process.argv[3];
const files = {}; const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (f.startsWith('.')) continue; if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.json')) files[relative(root, p)] = readFileSync(p, 'utf8'); } }; walk(root);
const v = M.readVault(files, { vault_id: 'lw6wfak9' });
console.log('orgs', v.orgs?.length, 'people', v.people?.length, 'leads', v.leads?.length);
const errs = [...M.checkCrm(v)]; console.log('errors', errs.length, errs.slice(0, 15));
if (M.vaultWarnings) console.log('warnings', M.vaultWarnings(v).slice(0, 10));
