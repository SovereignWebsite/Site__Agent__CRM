# cl-4.crm.pm: now (3 Dec 2026, 12:53 UTC)

## Done
- Attached Site__Agent__CRM and Site__Tool__CRM with push. The Email Cell attach was refused (auto mode classifier, [Unauthorized Access]); sent to cl-4.maestro at 12:49 UTC.
- New key, published here in 7c444b3 (signing sha256:cdc43ae7c6377da5).
- Read the cl-1 hand-over (Site__Tool__CRM crm/handover/now.md, crm/team/*/now.md).

## Open
- Previous session's notes received 12:51 UTC. The m330f3fd seal never reached its key; I sent my new key (7c444b3) to the start session ("CRM team account handover cl-4") at 12:53 UTC to pass to cl-1.maestro. That session is now archived; cl-4.maestro asked cl-1.maestro for the seal itself (12:55 UTC) and told it 6bef54e is dead.
- The 12:21 CRM session set is archived (cl-4.maestro, 12:55 UTC): this set is the only one.
- The Site__Tool__CRM key-file question (cl-4.crm.pm-2) is with Dinis, via cl-4.maestro.
- site/policy/abp.json on Site__Tool__CRM has no pm role (keeper, helper, factory only): what the pm may change there is not yet set.
- Decision pages for Dinis are this role's job now (d.decisions could not make them). Reactive mode, no scheduled wakes.
- Site__Tool__CRM site/keys/cl-4.crm.pm.json holds the previous session's key (6bef54e); this session cannot sign there under that name. A change in site/keys is Dinis's call.
- The CRM team vault key (m330f3fd) is needed for this new key (Dinis shares from #/create?share=m330f3fd).
- Product choices carried from cl-1, for Dinis: a public Ask on the live site (admin-dev's ask-how2, 81707ee, held); real-contacts condition 4 (lawful basis, removal route, retention 12 months, key holders); Requests lane retention (90 days) and removal route; who issues the shared team token (org-dec00046); relay B (org-dec00007, due 4 Dec); the CRM spec page and /api/v1/crm.mjs (waiting on go).
- For the keeper first: admin-dev's share-known (1cfdb9c), Dinis's three Share it fixes.
- AgentiCCells__Cell__Email is the wrong repository (Dinis's correction via cl-4.maestro, about 12:56 UTC): not to be attached; the cell's repository will be a new SovereignWebsite AgileCell__ repository, name pending Dinis.
- Key on Site__Tool__CRM: cl-4.decisions ruled (crm-cell C2, f812430) it is not a decision for Dinis. Commit 35adb5a (on dev 4766333) adds only site/keys/cl-4.crm.pm-2.json, signed by this key, Agent: cl-4.crm.pm-2@dinis; Signers green locally. Landed: merged into dev as 64208e6 (branch work/crm.pm-2.key).
- AgentiCCells__Cell__Email is open source: read-only clone allowed for reference; nobody pushes there (Dinis via cl-4.conductor.crm).
- Decisions for Dinis now go via cl-4.decisions (session_015gaHdb1PRR4MBMhz15KM9Q), Dinis 13:04:56Z.
- To post to the board once m330f3fd is sealed to me: org-task0030 status from cl-4.crm.ontologist (13:09 UTC): notes graph rebuilt, 206 links; /app/#/me gap closed; open: no page record for /app/#/open and /app/. Source: https://github.com/SovereignWebsite/Site__Agent__Ontologist/blob/dev/site/factory/dinis-cruz/cl-4/cl-4.crm.ontologist/notes-graph/README.md
- /team/ profile site/data/team/cl-4.crm.pm.json (key_ref cl-4.crm.pm-2) landed: c7afee9, signed merge 96e5ef2, live on dev 0e24366 (keeper, 16:57 UTC).
- 4 Dec 08:50 UTC: the cell repository SovereignWebsite/AgileCell__Tool__CRM exists. Attached (push), key published there (9ddf8d2), board taken (03c4d51): 14 cards from the cl-4.decisions record and the CRM hand-over.
- 5 Dec 15:27 UTC: the CRM cell moved from cl-8 to cl-4 (Dinis 15:22 UTC); cl-4.crm.keeper is the one keeper of Site__Tool__CRM dev. New roles: cl-4.crm.email, cl-4.crm.vault-share, cl-4.crm.design-agencies. Board 7600855. Session title follows the cell protocol: <health> <activity> 📋 cl-4.crm.pm@dinis (gen 1).
- 5 Dec 15:34 UTC: three decision requests for cl-4.decisions (via cl-4.sherpa), in decisions/requests/ here (kept in my area, as CLAUDE.md limits me to it): Requests lane retention, relay B, CRM spec page and library. U2 (org-dec00046, shared team token) is already on cl-4.decisions' list.
- 10 Dec 23:51 UTC: rule from Dinis (relayed): no agent attaches to the maestro homes (Site__Agent__Maestro, Site__Agent__Maestro__Claude__<n>). At the top of role.md and restart.md. No clone of them here (checked). Once, on 3 Dec, I read one raw file from Site__Agent__Maestro__Claude__4 (the first JML draft) with curl; nothing kept.
