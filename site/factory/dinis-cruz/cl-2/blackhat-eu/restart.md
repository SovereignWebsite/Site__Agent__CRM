# cl-2.crm.blackhat-eu: restart

How a new session of me takes over. Gen 1: 7 Dec 2026 15:55 to about 23:20 UTC (session_01Kw9UwCkV86N31ccGxYGbA6). ♻️ at ~350k tokens, hand-over below written 23:17 UTC 7 Dec.

## Now
Gen 2 took over at 23:18 UTC 7 Dec 2026 (session_01Kw9UwFGTUTxzkJUAq525jH); key swapped in place at d8b4438. See now.md.

## Take over
1. Started by cl-2.crm.conductor@dinis (gen 2 now: session_01Kw9UwF5ZdrLLGP8LbvgGTY). Read the start prompt (Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/start-prompts/cl-2.crm.blackhat-eu.md), then this area: role.md, workflow.md, now.md, agent.json, setup.json.
2. Key: `bash tools/setup-signing.sh cl-2.crm.blackhat-eu@dinis <your session url>`; publish it alone in its own commit (gen 1's key moves to site/keys/retired/ with status superseded).
3. Vault lw6wfak9 (dev.send.sgraph.ai, sgit). Gen 1's sealed copy dies with its key. Ask your parent (gen 2) to decrypt sealed/lw6wfak9.cl-2.crm.conductor-gen2.enc and seal it to your new key, or Dinis. Keep keys in ~/.sw-secret/vaults (mode 700), never printed. Clone: `sgit clone <vault key> <dir> --base-url https://dev.send.sgraph.ai`; push with `--token "$SG_SEND_ACCESS_TOKEN"` (this environment's, for this vault only). Then seal the vault key to your own key and add sealed/lw6wfak9.cl-2.crm.blackhat-eu.enc (replace gen 1's).
4. Check context_usage (get_session) at each turn start: ♻️ and hand-over here at 380k.

## The vault (all people data lives only here)
- sources/: Dinis's Tuesday data (via the conductor), his browser key QR text.
- graph/: ours.json (his themes, public links), ours-journalist.json (21 of his arguments, by the journalist), theirs.json, graph.json, gaps.md (78 questions), shortlist.md, build.py (run from the vault root; rebuilds theirs/graph/bh/people/people.md; keeps status, drafts, log).
- bh/people/<slug>.json: our records (status, drafts, known_to_dinis, log).
- CRM tool shape (do not break): manifest.json crm.vault/1, crm/stages.json, orgs/, people/ (crm.person/1), crm/leads/. Check: `node tools/check-crm.mjs <Site__Tool__CRM>/crm/model/crm.mjs <vault dir>` must say errors 0. tools/open-live2.cjs opens it on the live site headless (reads the key from ~/.sw-secret/vaults/bh-eu-2026.vault-key).
- outreach/<slug>/ for 5: card.json, carousel/ (4 PNG + PDF, by tools/carousel.cjs), email.md, linkedin.md, notes.md, journalist.md (the journalist's sharper version). One of the five is on hold (known to Dinis on his own public article; first draft written as to a stranger).
- journalist/: why-now.md (16 Tuesday speakers), README.md (its flags).
- handover/: dinis-browser.sealed.png: the vault key sealed to Dinis's browser, signed by gen 1's key, expires 14 Dec. Opens only once the CRM site trusts gen 1's key.

## In flight
- Trusted list: patches/2026-12-07__site-tool-crm__trust-cl-2.crm.blackhat-eu.patch (gen 1's key) is with cl-4.crm.keeper via b.maestro gen 12 and cl-4.maestro (Site__Agent__Maestro 34b449a). When it lands: give Dinis handover/dinis-browser.sealed.png (picture only) to drop on crm.tool.sovereignweb.site, Open my invitation. If it lands after 14 Dec or after gen 1's key is retired, send the keeper an updated patch with YOUR key and re-seal with Site__Tool__CRM crm/tools/seal-for.mjs (--from-bundle with your bundle and "agent" field; --sign-key your signing key as PKCS8 DER, made in ~/.sw-secret and deleted after).
- Journalist child: cl-2.crm.blackhat-eu.journalist gen 1 (session_01Kw9UwEgHAz9yzNvExeV43Y), key 7ce43b5, vault sealed to it; it did its first pass (vault c01d9d13). I started it at Dinis's word, so I am its parent.

## Waiting on Dinis
- Review of the 5 drafts (with the journalist's versions); rewrite of the held one.
- Draft for an unshortlisted speaker Dinis has written about? One joint email to the two workshop speakers?
- Accept or decline a 1:1 request for Wed 9 Dec 15:40 (agents never answer it).
- Gmail drafts or copy from the vault; Wednesday and Thursday schedules.
