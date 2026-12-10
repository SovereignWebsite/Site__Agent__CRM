# cl-2.crm.blackhat-eu: restart

How a new session of me takes over. Gen 1: 7 Dec 2026 15:55 to about 23:20 UTC (session_01Kw9UwCkV86N31ccGxYGbA6). ♻️ at ~350k tokens, hand-over below written 23:17 UTC 7 Dec.

## Gen 4's hand-over (wrap-up, 10 Dec 2026, account B closing; work moves to cl-8)
- Done: key swap 22b941d, vault sealed to gen 4 6506400, area files moved to gen 4 (9a65bc1). Day 1 map written: vault days/2026-12-08/map.md (31 people, 95 analysis files, 78 open questions; check-crm errors 0); committed in gen 4's local vault clone only.
- NOT saved: the vault push of that map. The auto-mode classifier denied `sgit push` with the environment token, so the map exists only in this container's clone (scratchpad/vault; regenerate with the script logic: read days/2026-12-08/people/*/record.json, shared people/, orgs/, crm/leads/). Needs Dinis's yes in a session that holds the token, or the next keeper regenerates and pushes it.
- Open for Dinis (unchanged from gen 3's hand-over below): Ruth De Vits follow-up, which Gmail drafts he sent, the five earlier Tuesday drafts, account A's follow-up vault, his SG/Send write token, trust-list change d6e0660 (infra and security own it; do not touch Site__Tool__CRM unless the conductor asks).
- Dinis, 14:48 UTC 10 Dec (relayed): the follow-up work moves to account cl-8; a full wrap-up first.

## Gen 3's hand-over (16:10 UTC 9 Dec, idle, about 580k tokens)
- Lane (since 10:26 UTC 9 Dec): only the follow-up of day 1's (Tue 8 Dec) contacts, vault lw6wfak9. Day 2 is cl-2.crm.blackhat-eu.day2 (session_01Kw9UwBcy9sg3SWH5FszvSR); one record per person, owned by the day first met (vault days/README.md). Parent: cl-2.crm.conductor gen 11 (session_01Kw9UwDKYiKJE3HnQsY1KPP). Cell: Black Hat cell (AgileCell__Event__BlackHat-EU-2026).
- Key 4194342 (enc sha256:56f266b9349afdbe). Vault lw6wfak9 sealed to: me, Dinis, parent (conductor-gen2 copy is old), journalist child, b.maestro gen 14 (f594661), day2 (236dd90). Licence gen 3: 09d4224.
- Vault layout: days/2026-12-08/people/<slug>/ (record.json, notes.md raw append-only, draft.md, other drafts); graph/build.py writes there and keeps hand-set fields; check-crm must say errors 0 before each push.
- Done for Dinis: 6 decisions recorded; 3 drafts approved and made as Gmail drafts in agent@riskmandate.ai (no To; he sends them himself; ids in records); two browser invitations (laptop, iPhone; confirm path, no token) in vault handover/; token-carrying copy removed (security R2-2).
- Waiting on Dinis: (1) Ruth De Vits (day 1 investor, met on day 2): approve/edit/drop the tailored follow-up (days/2026-12-08/people/ruth-de-vits/followup.md, experience.md) or day2's short thank-you; her email; the open questions in experience.md. (2) Which of the three Gmail drafts he has sent (mark sent). (3) The five earlier Tuesday drafts beside the journalist's. (4) Follow-up vault from account A (A1-A3). (5) His own SG/Send write token (ask infra?). (6) Gmail agent's confirmation in its session; conductor's R1.
- Holds: no real vault key sealed to the iOS app until security S-2 (Face ID) and seal-for interop CI pass (Site__Agent__Security 366bb88). Trusted-list change d6e0660 in Site__Tool__CRM: refused by the signer check; infra to revert it; then a pull request work/crm.blackhat-eu.trust-caps with security's caps patch (Site__Agent__Security cd76e82), my entry invite-only, not_after 2026-12-15T23:59:59Z, security as second reviewer.
- Photos and notes: with account A's event aide; asked via b.maestro; no copy until Dinis says.
- Rules from Dinis this generation: role.md (cell, no repository locks, pull requests for bigger changes, conductor starts agents, delegate and verify); his brain dump verbatim: memos/2026-12-08__dinis-brain-dump.md. Journalist child: idle, about 327k at last check.

## Gen 3
Took over at 00:46 UTC 8 Dec 2026 (session_01Kw9UwEwafgAzUKewwkfFuv); key swapped in place at 4194342, vault sealed to it at 511ac0e. See now.md.

## Gen 2's hand-over (00:45 UTC 8 Dec, at about 350k tokens)
- Licensed 00:01 UTC 8 Dec (licence/licence.json, 4cf05cb). Key d8b4438. Vault lw6wfak9 opens with my key; sealed copies in sealed/ for me, Dinis, parent gen 2, the journalist and b.maestro gen 12 (sha256:f0b61b1882db8d00).
- Dinis OPENED the vault in his browser (00:30 UTC) by the confirm path: a seal carrying my signing key (s1.), no token; he confirmed 0596 0577 5B39 4B41. His browser key is sha256:2213c192d92f5ada (vault sources/). He then wrote a record himself with a token he had (people/p-b8370a6d.json, his OWASP address); that record now holds his browser key; manifest owner_fp is his browser key; six decisions in crm/decisions/ with decider p-b8370a6d. Last seen he still saw 0 decisions: ask him to reload; if still 0, check profileFor/ownsVault in Site__Tool__CRM site/app (me.js ownsVault reads owner_fp).
- Trusted-list patch with gen 2's key: patches/2026-12-08__...-gen2.patch (Site__Tool__CRM 639e3f5 local, 350 tests pass), routed by b.maestro to cl-4 (Site__Agent__Maestro 6304aa4); gen 1's withdrawn. When it lands: give Dinis vault handover/dinis-browser.sealed.png (trusted copy, carries the token).
- Gmail: at Dinis's word I sent ONE test email to his own OWASP address via this session's Gmail connector (00:45 UTC). He wants the Gmail tool agent brought into this CRM to manage his inbox here: asked of b.maestro (cross-cell), with his UX feedback (9 points) for cl-4.crm.keeper and cl-1.conductor.crm.
- Open for Dinis: the six decisions (drafts review, Wed 15:40 1:1, Gmail drafts or copy, joint workshop email, unshortlisted speaker, Wed and Thu schedules); who he has met (journalist asks); a one-page plan for today (summit, his talk 14:30).
- Journalist child (session_01Kw9UwEgHAz9yzNvExeV43Y): about 289k at 23:19 UTC; check and recycle at 380k.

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
