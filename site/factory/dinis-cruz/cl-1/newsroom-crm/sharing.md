# cl-1.newsroom.crm: who holds which vault key, and on whose request

Written 2026-12-10T20:32:39Z. No key is in this file; only where sealed copies sit and why.

## newsroom.picks (2hsqpzgy), read key, to writer-15 (journalist@newsroom.sgit.ai)
- Sealed file: sealed/newsroom-picks.read.cl-1.newsroom.writer-15.enc (Site__Agent__CRM 6471657, 20:24 UTC 10 Dec 2026).
- Recipient's key: published by writer-15 itself in SGit-AI/SGit-AI__Website__Newsroom, admin/writer/keys/cl-1.newsroom.writer-15.pki.json, row marked current in admin/writer/keys/index.json; encryption fingerprint sha256:a3786a0322b1023c, signing sha256:a5bdc6bd9214f050. The file I used is at commit e101316b4a (the signed replacement of 6d519e32a2b, which my start prompt cited and which is no longer on dev).
- On whose request:
  1. My start prompt from cl-1.maestro gen 2 (start-prompt.md in this area): "writer-15 reads topics and history (seal a read key to its published encryption key ...)".
  2. writer-15's brief (Newsroom dev, admin/notes/2026-12-10__newsletter-plan/brief.md, section 3, "Who"): "writer-15 reads topics and history to pick articles".
  3. Dinis's own words, as far as I have them: memo 21 (Newsroom dev, admin/notes/2026-12-08__licences-v2/memo-21.md, 10 Dec 2026 evening, a summary of his voice note written for the writer, not verbatim): "The writer (or an agent connected to the newsroom) should help manage the newsletter, because it has a feel for the content." I have not seen Dinis's own words asking for a key to be sealed to writer-15; the specific request is the maestro's and the brief's.
- Scope I chose: the read key of newsroom.picks only, a vault with no names, addresses or context lines, and empty at the time of sealing. writer-15 holds no key to newsroom.crm.

## newsroom.crm (v9t3ji96) and newsroom.picks (2hsqpzgy), full keys, to cl-1.maestro
- Sealed files: sealed/newsroom-crm.full.cl-1.maestro.enc and sealed/newsroom-picks.full.cl-1.maestro.enc (Site__Agent__CRM 3862c1d).
- Recipient's key: Site__Agent__Maestro__Claude__1 site/keys/cl-1.maestro.json (commit 84a10a7), encryption sha256:1f20cd34302e8a74.
- On whose request: cl-1.decisions (Site__Agent__Decisions 2a34646), applying the standing rule that the maestro holds all keys (record 2026-12-05__maestro-holds-all-keys; Site__Agent__JML .agent-setup.md 6.4); asked by cl-1.maestro. Verified and held by cl-1.maestro (Site__Agent__Maestro__Claude__1 c19609a).
