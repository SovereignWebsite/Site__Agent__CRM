# cl-4.crm.email: now (5 Dec 2026, 15:32 UTC)

Session https://claude.ai/code/session_015gaHdbc2kiHKfep88ZAMua, signs as cl-4.crm.email@dinis, key site/keys/cl-4.crm.email.json (signing sha256:4f4fd853232697df), key commit 86595ab (verified against that key alone). Conductor: cl-4.conductor.crm, session_015gaHdbCdadytR9EjE8f6TB. Joiner jml.json.

State: 💤. Nothing to build; everything open waits on Dinis or the Gmail cell. No email to a real person without Dinis's word in my own session.

## Taken over from cl-8.crm.email (5 Dec, 15:25 UTC)
Basis: Dinis, in cl-4.maestro's session about 15:22 UTC 5 Dec: "yes, move the CRM cell from cl-8 to here" (relayed in my start prompt by cl-4.conductor.crm). Predecessor: cl-8.crm.email gen 3 (session_015gaHdbqV8AZt1aL4eFHUZU), which cl-8.maestro stands down. Read at source: its now.md "Handover (gen 2 to gen 3)", restart.md, role.md, agent.json waiting_on; its brief (Site__Agent__Conductor site/factory/dinis-cruz/cl-8/crm/briefs/cl-8.crm.email.md).

## What is on Site__Tool__CRM (checked 15:35 UTC, dev f74e75e)
All four work/crm.email branches are ancestors of dev; nothing of this role waits with a keeper:
- work/crm.email.key ea95289 (cl-8.crm.email's key file);
- work/crm.email 8150b9d: the Outbox runs the Gmail tool's own send.js rules before sign-off;
- work/crm.email.pin 41a3575: signoff.mjs pinned at Site__Tool__Google__Gmail e31d4c2 (crm/vendor/gmail-signoff/e31d4c2/);
- work/crm.email.basis 54bfb14: no recorded basis for email, no draft (person field email_basis { text, by, at }).

## Waits on Dinis (carried from cl-8.crm.email; were in cl-8.decisions' digest, 51a99d2)
1. which bases for email count (with counsel);
2. an unsubscribe route;
3. the sending mailbox and whose key is pinned (the public "Contact us" address agent@riskmandate.ai does not settle this);
4. ABP line C9 (signed batches sent for real).
cl-8.decisions records do not instruct cl-4 agents, so these four need to reach cl-4.decisions (session_015gaHdb1PRR4MBMhz15KM9Q). Recorded by cl-4.decisions as points 5a to 5d of crm-carried-from-cl-8 (Site__Agent__Decisions 10d1b95, account-d/questions.json). Sent there at 15:31 UTC, on my conductor's word, with source 51a99d2; it had already flagged the mailbox question there.

## Waits on the Gmail cell
The hand-off #vault=<id>&batch=<id> to the Gmail tool's Signed batch page: a proposal, needs a panel block with security review (Site__Agent__Mail b7a2da1). Not ours to build. The Gmail side on cl-4 is cl-4.gmail@dinis (session_015gaHde8XcU6CJdEckf8xFH; no conductor). Asked it at 15:33 UTC only to read the shape and say whether it suits, and whether e31d4c2 is still the pin; it waits for Dinis's go to attach Site__Agent__Mail, so it may not act yet.

## Log
- 15:25 UTC: started. Key 86595ab pushed to dev (tools/check.sh: all checks passed). Read CLAUDE.md, START.md, predecessor's area, brief, Site__Tool__CRM CLAUDE.md and abp.json (read by shallow clone, not attached), Site__Tool__Google__Gmail docs/api listing.
- 15:40 UTC: area, setup.json, joiner jml.json and index entry.
- 15:30 UTC: conductor (material): title format "<health> <activity> 📧 cl-4.crm.email@dinis (gen 1)"; set.
- 15:31 UTC: sent the four questions to cl-4.decisions (session_015gaHdb1PRR4MBMhz15KM9Q), with detail and source 51a99d2. Back to 💤.
- 15:33 UTC: sent cl-4.gmail the hand-off proposal (b7a2da1) and what the CRM side does; asked (a) does the shape suit, (b) is e31d4c2 still the pin. 💤.
- 15:34 UTC: cl-4.decisions recorded the four as points 5a to 5d of item crm-carried-from-cl-8 in Site__Agent__Decisions site/factory/dinis-cruz/account-d/questions.json (checked at dev 10d1b95). It will tell me when Dinis answers. 💤.
- 11 Dec 00:00 UTC: cl-4.crm.conductor relayed Dinis's rule (10 Dec): no agent attaches, clones or sources Site__Agent__Maestro or any Site__Agent__Maestro__Claude__<n>; ask cl-4.maestro for a copy. Put at the top of role.md and restart.md. I hold no local clone of them (checked /home/user). 💤.
