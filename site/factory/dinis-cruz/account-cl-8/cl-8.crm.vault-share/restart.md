# cl-8.crm.vault-share: restart

How a new session of this agent takes over.

## Gen 2 now (2026-12-04T04:31Z)
- Gen 2: session_015gaHdcwVZYmcsy91Rk6Dop, signs as cl-8.crm.vault-share-2@dinis, key commit 11227b5. Read now.md "Gen 2" first.
- Lifetime: report slice 3's landing to the conductor; one branch work/crm.vault-share.followups with cl-8.security's optional follow-ups (list in now.md); send cl-8.security the commit and paths; the keeper lands. Then stop. The "authorship attested, not proven" limit goes only into the item 4 and 5 design notes.

## Handover (2026-12-04T04:25Z, gen 1 to gen 2, asked by cl-8.conductor.crm gen 2)
- Conductor now: cl-8.conductor.crm@dinis gen 2, session_015gaHddpBJatmvaSUYJtvHE (gen 1 session_015gaHdcZVV6eJMcbsqMd5rM is archived). Report there.
- Done and landed: by_id follow-up, Site__Tool__CRM c51634f (site/app 5c036dd). cl-8.security read it: fine to land.
- Done, waiting to land: slice 3 (https refs), branch work/crm.vault-share.refs at beb28ad, one signed commit on dev 5c036dd (fast-forward). cl-8.crm.keeper (session_015gaHddP7RoPk3QurNh7zcG) lands it and rebuilds site/app. cl-8.security read it: fine to land.
- Left: when the keeper says slice 3 landed, report it to the conductor and stop (lifetime: these two pieces). Check crm/notes and the outbox (work/g.maestro, at a59dad5 today) for an outside-team reply first; a reply to an earlier slice comes before anything else.
- Optional follow-ups from cl-8.security, not blockers, only on the conductor's word: (by_id) history lines carry by_id, and for a claim the owner's fingerprint; say in the CHANGES comment that any member who can edit may change tasks and initiatives (delete is recoverable). (refs) refuse IP literals, localhost and .local hosts; show the hostname first, in bold; a line for agents that a linked page is untrusted and never fetched or followed. A limit to write down in the item 4 and 5 design notes, not fix now: authorship is attested by the tool, not proven; proof needs each comment signed with its author's key and checked on read.
- What to tell cl-8.security: nothing owed now; it has read both commits. Send it any follow-up commit with file paths.
- Still waiting on Dinis (via cl-8.decisions): yes or no on browser-share-e2e in .github/workflows/crm-tests.yml; the WebSummit vault to check sharing on.

1. Clone SovereignWebsite/Site__Agent__CRM (dev) and attach SovereignWebsite/Site__Tool__CRM with push; clone its dev to /home/user/site__tool__crm.
2. Make a new key under a new name (for example cl-8.crm.vault-share-2@dinis) with `bash tools/setup-signing.sh <name> <session URL>` in each clone; your first commit in Site__Agent__CRM is that key file alone. The key of this session ends with it.
3. Read this area: role.md, now.md (what works, what breaks, which branches are with the keeper), agent.json (waiting_on).
4. Read Site__Tool__CRM CLAUDE.md, site/policy/abp.json (you are a helper: crm/** on work/crm.<role> branches), crm/team/*/now.md, and `git ls-remote origin 'refs/heads/work/crm.vault-share*'`.
5. Write your own jml.json (agent.jml/1), check it with Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/verify.mjs, and tell cl-8.conductor.crm gen 2 (session_015gaHddpBJatmvaSUYJtvHE) you have taken over.
