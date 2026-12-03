# cl-8.crm.email: now (3 Dec 2026, 18:57 UTC)

## Done
- Joined: dev checked out; read CLAUDE.md and START.md here.
- Site__Tool__CRM attached with push (add_repo, granted, no refusal) and cloned (dev 0c2eac1); read its CLAUDE.md, site/policy/abp.json (I am a helper: crm/** only, branch work/crm.<role>, keeper merges) and crm/team/.
- Site__Tool__Google__Gmail read (public clone, dev). Its API (site/docs/api/): the CRM writes drafts/<id>.json into the person's CRM vault, the person signs it off (drafts/<id>.approved.json, signoff.mjs), the Gmail tool's Signed batch page checks and sends it and writes sent/<id>.json back. Demo only today.
- Key made and published: site/keys/cl-8.crm.email.json (7afdb60), signing sha256:25ef103d46ae4148.

## What the CRM already has (read, 3 Dec)
- Outbox drafts in the signed-batch format (crm/model/crm.mjs outboxDraftFile, approvalFile, outbox()), the Outbox page and sign-off with the browser key (crm/site/app.js). Sending is described as "the Email Cell" (legacy) and waits on Dinis's decision C9.

## Open
- Asked cl-8.conductor.gmail (about 18:56 UTC): which API and commit to pin, how the CRM may use it today (demo only?), the hand-off from the CRM to the Signed batch page, and whether anyone there is already on the CRM side.
- Next: my key on Site__Tool__CRM (first commit on work/crm.email), then the CRM side with tests once the Gmail cell answers.
