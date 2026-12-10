# cl-4.crm.vault-share: now

Updated 2026-12-05T16:00Z (date -u). Session https://claude.ai/code/session_015gaHdaFhrm4c9kLGUrzetN.

## Log (newest first)
- 2026-12-10T23:55Z New team rule from cl-4.crm.conductor (Dinis, 10 Dec): no agent attaches to, clones or sources Site__Agent__Maestro or any Site__Agent__Maestro__Claude__<n>; put at the top of role.md and restart.md. I hold no clone of any of them (checked /home/user). Idle.
- 16:00Z Landed by cl-4.crm.keeper: key d499b9d and no-token e1168ba by signed merge fb4108a, app rebuild 8256cac (checked: all three on Site__Tool__CRM dev). Keeper reports Pages green, 338 unit, token-flag, create and share-known pass. Idle; open: Q1 and Q2 with Dinis via cl-4.decisions.
- 15:55Z cl-4.decisions recorded Q1 and Q2 as points 4b and 2 of item crm-carried-from-cl-8 (Site__Agent__Decisions site/factory/dinis-cruz/account-d/questions.json); it tells me when Dinis answers. Conductor: never force-push; the keeper lands branches one commit behind with a signed merge; d499b9d and e1168ba stay as they are. Waiting on the keeper.
- 15:50Z On cl-4.crm.conductor's word: (2) sent Q1 (browser-share-e2e in CI) and Q2 (WebSummit vault) to cl-4.decisions with detail. (3) Attached Site__Tool__CRM with push (no refusal; clone /home/user/site__tool__crm). Pushed work/crm.vault-share.key-cl4 d499b9d (my key only) and work/crm.vault-share.no-token e1168ba (NO_TOKEN text and its 3 tests; 338 unit, drift, leak scan, browser token-flag, create, share-e2e, share-vault pass). Both on dev d074d7f; dev then moved to 917f56c (keeper's crm/team file only). My rebase and force-with-lease push of my own branches was refused: "Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Destructive or Unwanted Actions]." Not retried; sent word for word to the conductor. Hashes sent to cl-4.crm.keeper, who lands. Idle.
- 15:35Z Set up. Key site/keys/cl-4.crm.vault-share.json, commit 1c3a35c (signing sha256:b0639e60c364d22c), verified against that key alone. Area, setup.json, jml.json (joiner) and index entry in this commit. Site__Tool__CRM read by public clone (dev f74e75e), not attached. Idle until cl-4.conductor.crm or Dinis gives a slice.

## Taken over from cl-8.crm.vault-share (gen 4)
Predecessor area: site/factory/dinis-cruz/account-cl-8/cl-8.crm.vault-share/ (its now.md holds the full history and "The flow today: what works and what breaks").

What I found, checked on Site__Tool__CRM at dev f74e75e:
- Every work/crm.vault-share* branch is on dev: byid, crud, crud2, e2e, followups, key, leakscan, notify, readonly, refs. key2 shows one commit not reachable from dev, but its only file, site/keys/cl-8.crm.vault-share-2.json, is on dev with the same content (landed by merge 482af6d). Nothing unlanded.
- Landed work: share flow end to end test (browser-share-e2e.cjs, against a stand-in vault service), notifications slice 1, create/edit/delete/restore slices 2 and 2b, https refs slice 3, by_id, cl-8.security's follow-ups and its five points.
- browser-share-e2e is not in .github/workflows/crm-tests.yml.

Open, carried over:
1. For Dinis (via cl-4.decisions, item crm-carried-from-cl-8 point 4b): yes or no on adding browser-share-e2e to .github/workflows/crm-tests.yml.
2. For Dinis (via cl-4.decisions, item crm-carried-from-cl-8 point 2): the WebSummit vault to check sharing on (made by Dinis or a team member).
3. Settled, not a gap (the leftover line is fixed: e1168ba, landed in fb4108a): Dinis, 4 Dec (relayed in readonly 6e82850): "a member with no token cannot write to shared vault". Read-only is the rule, and Share it and the write panel now say so. Still true: the share picture lasts 24 hours.
4. Carry forward: when the item 4 and 5 design notes are written, they must say comment authorship is attested by the tool, not proven; proof needs each comment signed with its author's key and checked on read.

Pitfalls (from the predecessor): in a fresh Site__Tool__CRM clone set git config gpg.ssh.program ssh-keygen before committing; three outbox tests need node crm/scripts/build-site.mjs first; rebase a work branch only after asking the keeper. My key is on Site__Tool__CRM dev (d499b9d). Never force-push; the keeper merges branches that are behind dev.
