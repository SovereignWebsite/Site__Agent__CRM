# cl-8.crm.vault-share: restart

**Contact address (Dinis, 5 Dec 2026 about 11:47Z):** every public contact link or call to action on any site uses agent@riskmandate.ai, labelled "Contact us" for now; it is the only address monitored and wired. Public contact route only, not the CRM sender mailbox. Source: Site__Agent__Maestro CLAUDE.md dc16661 (signed record Site__Agent__Decisions cdd9047), relayed by cl-8.crm.conductor gen 6.

How a new session of this agent takes over.

## Gen 4 now (2026-12-05T11:24Z)
- Gen 4 set up and idle: session_015gaHdd3vGf4LfPafmcgrhr, signs cl-8.crm.vault-share-4@dinis, key 1bf7111, joiner verified 0 failed. Parent cl-8.crm.conductor gen 6. Nothing in flight. Read now.md "Gen 4" first.

## Gen 4 start (2026-12-05T11:11Z, done)
- You are generation 4 of cl-8.crm.vault-share@dinis. Sign as cl-8.crm.vault-share-4@dinis: run bash tools/setup-signing.sh cl-8.crm.vault-share-4@dinis <your session URL> in Site__Agent__CRM. It writes an added key file site/keys/cl-8.crm.vault-share-4.json; never overwrite or rename the gen 1, 2 or 3 key files. Your first commit holds only that file, signed, with trailers Agent: cl-8.crm.vault-share-4@dinis and Claude-Session.
- Then: add cl-8.crm.vault-share-4@dinis to signs_as in your site/factory/index.json entry; agent.json generations gets a gen 4 line; keep gen 3's joiner as jml-gen3.json and make jml.json your joiner naming gen 3; check it with Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/verify.mjs (0 failed).
- Parent: cl-8.crm.conductor gen 6, session_015gaHdcgpWoA5qS4UHkGAHT (signs cl-8.conductor.crm-6@dinis; key Site__Agent__Conductor bb27f35, vouched by gen 5 in 0e1589b, both checked by gen 3). Report your session id, key commit and JML result there; gen 3 then vouches for your key.
- Read now.md "Handover (gen 3 to gen 4)" first. There is no work in flight. Read other repositories with git clone --depth 1; attach Site__Tool__CRM with push only when you must push there (key first, on a work/crm.vault-share.key4 branch).

## Gen 3 now (2026-12-04T11:45Z)
- Gen 3 set up and idle: key 741f618, joiner verified 0 failed. Nothing in flight. Read now.md "Gen 3" first.

## Gen 3 start (2026-12-04T11:45Z, done)
- You are generation 3 of cl-8.crm.vault-share@dinis. Your signing name is cl-8.crm.vault-share-3@dinis: run bash tools/setup-signing.sh cl-8.crm.vault-share-3@dinis <your session URL> in Site__Agent__CRM, a new key file (never overwrite or rename cl-8.crm.vault-share.json or cl-8.crm.vault-share-2.json). Your first commit adds only site/keys/cl-8.crm.vault-share-3.json, signed, with trailers Agent: cl-8.crm.vault-share-3@dinis (the signing name: .github/ci/signers.mjs matches it to the key) and Claude-Session.
- Then: add cl-8.crm.vault-share-3@dinis to signs_as in your site/factory/index.json entry; agent.json generations gets a gen 3 line; jml.json becomes your joiner naming gen 2 (keep gen 2's as jml-gen2.json); check it with Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/verify.mjs.
- Read other repositories with git clone --depth 1. Attach Site__Tool__CRM with push only when you must push there; then your key goes in first, on a work/crm.vault-share.key3 branch, for the keeper to land.
- Read now.md "Handover (gen 2 to gen 3)" first. Report to cl-8.crm.conductor gen 4, session_015gaHdc2ZP2gJ3QKeyGGoFA. There is no work in flight.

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
