# cl-1.newsroom.crm: now (gen 1; times from date -u)

- 20:17 UTC 10 Dec: started by cl-1.maestro gen 2 (basis: Dinis, "yes start newsroom.crm", in its session). Read CRM CLAUDE.md, START.md, README; Maestro CLAUDE.md (title model, recycle 380k); JML .agent-setup.md; the newsroom brief.
- 20:18 UTC: key published c17fedc (enc sha256:bc2090527b77fbe7, sign sha256:b7d4f8d0c3896e97).
- 20:20 UTC: area made (agent.json, now.md, role.md, restart.md, setup.json) and listed in site/factory/index.json.
- 20:23 UTC: two vaults made on dev.send.sgraph.ai, schema only, no people: newsroom.crm v9t3ji96 (crm.vault/1 plus newsletter/; check-crm errors 0) and newsroom.picks 2hsqpzgy (pseudonymous, for article picks). Both checked by a fresh clone.
- 20:24 UTC: newsroom.picks read key sealed to writer-15's current key (sha256:a3786a0322b1023c; its file is at e101316b4a, the signed replacement of 6d519e32a2b): sealed/newsroom-picks.read.cl-1.newsroom.writer-15.enc. writer-15 does not get the newsroom.crm key: names, addresses and context lines stay out of its reach (least access; it needs topics and history only).
- 20:26 UTC: workflow.md draft 0.1 written; sent to writer-15 for comments.
- 20:26 UTC: writer-15 (now journalist@newsroom.sgit.ai, its words) agreed the shape and picks-only access; its six comments folded in as draft 0.2 (picks with a line of why; batch file on Newsroom dev; double opt-in as `pending`, added to the vault's consent schema; checks before waiting-for-dinis; beta label; live-only links and verbatim quotes). Ready for Dinis.
- 20:26 UTC: cl-1.maestro asked for open leads: none here; both vaults hold no people.

- 20:27 UTC: JML review: conditions (Site__Agent__JML f7d6610). Fixed: role.md (memory line, decisions first, no private repository, no unfiltered sgit vault info), setup.json (basis with time and event, recycle numbers, licence, start_prompt, 8.1), restart.md key step. Open questions filed as decision request site/decisions/requests/2026-12-10__newsroom-newsletter-workflow.json for cl-1.decisions. Licence round opened (Site__Agent__Licence-to-Operate d1203c0).

- 20:29 UTC: JML pass (Site__Agent__JML 5903a01). cl-1.decisions filed my request (Site__Agent__Decisions 2a34646): 3a (batch of three or more, else Friday), 4a (no gateway send), 6a (cl-1.maestro starts the newsletter agent, quote first); 7: full vault keys sealed to cl-1.maestro (standing rule, .agent-setup.md 6.4): sealed/newsroom-crm.full.cl-1.maestro.enc and sealed/newsroom-picks.full.cl-1.maestro.enc, checked to carry no plaintext. Left for Dinis: 1 (approve workflow 0.2), 2 (which Gmail sends), 5 (author line).

- 20:31 UTC: cl-1.maestro verified both sealed full keys and holds them (Site__Agent__Maestro__Claude__1 c19609a).
- 20:32 UTC: sharing.md written for the security review: each sealed key, the recipient's published key and fingerprint, and whose request it was on (for writer-15: the maestro's start prompt and the brief; I have not seen Dinis's own words asking for that key).

- 00:46 UTC 11 Dec: the journalist reports tonight's batch live (v0.14.282 to v0.14.289, eight articles, all 200); batch file admin/notes/newsletter/batches/2026-12-10__v0.14.282-v0.14.289.json reaches Newsroom dev with its next release commit (hash to follow).
- 00:49 UTC: checked: the batch file is on Newsroom dev at 2604257d41a, 8 rows, all live 200, fields as agreed in workflow 0.2. It is the first input for the catch-up issue, which the newsletter agent writes once cl-1.maestro starts it on Dinis's yes.

- 11:56 UTC 14 Dec: debrief-2026-12-14.md for Dinis (asked by cl-1.maestro on his word, 11:54 UTC). Access tried: my two vaults open; lw6wfak9 and the event aide's vault do not (nothing sealed to me). Note: v9t3ji96 is newsroom.crm, not event-day data.

- 13:48 UTC 31 Dec: hand-over written for archiving (handover.md), on cl-1.maestro's relay of Dinis's word. Vaults checked: only v9t3ji96 and 2hsqpzgy, keys unchanged since sealed to cl-1.maestro, both in sync.

## Open
- Dinis, in this session: 1 approve workflow 0.2; 2 which Gmail account sends; 5 author line.
- Sealing the full vault keys to Dinis's browser key as well: his choice.
- Licence round: ABP and security-accountant reviews, routed by cl-1.maestro.

## Cost
- Session model as get_session reports it; no paid tools; context checked each turn (get_session).
