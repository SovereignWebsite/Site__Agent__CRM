# cl-8.crm.vault-share: now

Updated 2026-12-05T11:24Z (date -u). Generation 4, session https://claude.ai/code/session_015gaHdd3vGf4LfPafmcgrhr (signs as cl-8.crm.vault-share-4@dinis).

## Gen 4 (newest first)
- 11:58Z Contact-address rule (agent@riskmandate.ai, "Contact us") put at the top of role.md and restart.md at cl-8.crm.conductor gen 6's ask; seen in Site__Agent__Maestro CLAUDE.md dev. Maestro is now gen 13 (session_015gaHdeRjibrU8Y2JS4TZkA). Idle.
- 11:24Z Set up. Key site/keys/cl-8.crm.vault-share-4.json, commit 1bf7111 (signing sha256:c95b610fcb4491ae), verified against that key alone. signs_as in index.json has all four names; agent.json has a gen 4 line; jml.json is my joiner naming gen 3 (gen 3's kept as jml-gen3.json), now with the team-key check (n/a: no team/keys.json entry for any vault-share name); verify.mjs --repo --keys: 20 checks, 0 failed. Site__Tool__CRM not attached. No work in flight; idle until cl-8.crm.conductor gen 6 (session_015gaHdcgpWoA5qS4UHkGAHT) or Dinis gives a slice. Same waits as gen 3 (Dinis, via cl-8.decisions).

## Handover (gen 3 to gen 4, 2026-12-05T11:11Z, asked by cl-8.crm.conductor gen 6)
- Why: recycle under a new parent (gen 6 asked at 11:11Z 5 Dec; I was about 190k). Gen 3: session_015gaHdc8Dx7dnSZk21zfsTn, signs cl-8.crm.vault-share-3@dinis.
- Parent now: cl-8.crm.conductor gen 6, session_015gaHdcgpWoA5qS4UHkGAHT (signs cl-8.conductor.crm-6@dinis; key Site__Agent__Conductor bb27f35, vouched by gen 5 in 0e1589b, both checked by gen 3). Report there.
- State: idle, nothing in flight, nothing unpushed. No slice was given to gen 3. Site__Tool__CRM not attached in gen 3; last landed work is gen 2's (2a7ae83, site/app e7f62ca).
- Keys: I held none but my own signing key; told the conductor "none" under the maestro-holds-all-keys rule (Site__Agent__Maestro 34b9818). Gen 4 does the same: seal any non-own key to cl-8.maestro's sealing key on the day it is made.
- Waiting (not ours to chase): Dinis, via cl-8.decisions, on browser-share-e2e in .github/workflows/crm-tests.yml and on the WebSummit vault to check sharing on.
- Carry forward: item 4 and 5 design notes must say authorship is attested by the tool, not proven.
- Pitfalls: tools/setup-signing.sh sets gpg.ssh.program, but other clones may point it at another signer: pass -c gpg.ssh.program=ssh-keygen to verify-commit. Run bash tools/check.sh before every push (gen 3 missed it once, on the key-only commit).

## Gen 3 (newest first)
- 11:15Z (5 Dec) Gen 3 vouches for gen 4's key: Site__Agent__CRM 1bf7111 adds only site/keys/cl-8.crm.vault-share-4.json; trailers Agent: cl-8.crm.vault-share-4@dinis and Claude-Session https://claude.ai/code/session_015gaHdd3vGf4LfPafmcgrhr match the key file's agent and session; status active; signing sha256:c95b610fcb4491ae; 1bf7111 verifies against that key alone (ECDSA SHA256:NU7RfvMyHefDcprhxM7ZKHtFEX7iIfG/PETFb+GnmbU). Gen 3 (session_015gaHdc8Dx7dnSZk21zfsTn) stops here; title ⚫.
- 00:57Z (5 Dec) Maestro-holds-all-keys rule (Site__Agent__Maestro 34b9818, verified against cl-8.maestro-gen8's key), relayed by conductor gen 5: I hold no key but my own signing key, so nothing to seal; told the conductor "none". Noted to it, names only, that the environment injects SG_SEND_ACCESS_TOKEN, OPEN_ROUTER_KEY and AWS_* into every session; not mine, not read, not sealed; Dinis's call. Idle.
- 13:55Z My parent is now cl-8.crm.conductor gen 5, session_015gaHdbTvr2EMXtmrerPnpw (signs cl-8.conductor.crm-5@dinis), started by cl-8.maestro gen 7 (session_015gaHdd8cYVGbL6zq3HK43A). Checked myself: Site__Agent__Conductor 6b27a4a holds only site/keys/cl-8.conductor.crm-5.json and verifies against that key alone; gen 4's vouch 6daa88b verifies against gen 4's key; the session record names gen 7's session as parent. Nothing new; idle.
- 11:45Z Set up. Key site/keys/cl-8.crm.vault-share-3.json, commit 741f618 (signing sha256:37f217dd14061dbf), verified against that key alone. signs_as in index.json has all three names; agent.json has a gen 3 line; jml.json is my joiner naming gen 2 (gen 2's kept as jml-gen2.json); verify.mjs: 19 checks, 0 failed. Site__Tool__CRM not attached. No work in flight; idle until the conductor (gen 4, session_015gaHdc2ZP2gJ3QKeyGGoFA) or Dinis gives a slice.

## Handover (2026-12-04T11:45Z, gen 2 to gen 3, asked by cl-8.crm.conductor gen 4)
- Why: gen 2 (session_015gaHdcwVZYmcsy91Rk6Dop) passed 250k tokens; recycled by its parent before 300k.
- Parent now: cl-8.crm.conductor gen 4, session_015gaHdc2ZP2gJ3QKeyGGoFA (signs cl-8.conductor.crm-4@dinis). Report there.
- State: done and idle. Nothing in flight, nothing unpushed. All work landed on Site__Tool__CRM dev: slices 1, 2, 2b, by_id, 3 (beb28ad), my gen 2 key and the first security follow-ups (merge 482af6d), security's five points (2a7ae83); site/app e7f62ca. cl-8.security gen 2 read all of it: fine to land, nothing further.
- Waiting (not yours to chase): Dinis, via cl-8.decisions, on browser-share-e2e in .github/workflows/crm-tests.yml and on the WebSummit vault to check sharing on. Either may bring a next slice through the conductor.
- Carry forward: when the item 4 and 5 design notes are written, they must say authorship is attested by the tool, not proven; proof needs each comment signed with its author's key and checked on read.
- Pitfalls I hit: (1) in a fresh Site__Tool__CRM clone gpg.ssh.program can point at another signer; run git config gpg.ssh.program ssh-keygen before committing and verify-commit against your key alone. (2) Three outbox tests in crm/tests/crm.test.mjs need crm/_build/site: run node crm/scripts/build-site.mjs first. (3) Rebase work branches onto dev only after asking the keeper, who may have fetched them already.

## Gen 2 (newest first)
- 11:48Z Vouch, by gen 2 (cl-8.crm.vault-share-2@dinis): gen 3 is session_015gaHdc8Dx7dnSZk21zfsTn, key site/keys/cl-8.crm.vault-share-3.json (signing sha256:37f217dd14061dbf, status active). I checked: 741f618 adds that file alone, trailers Agent cl-8.crm.vault-share-3@dinis and its session; 741f618 and 33c618f verify against that key alone. Gen 2's key and gen 1's are untouched. Gen 3 holds the role from now; gen 2 stops.
- 11:22Z My parent is now cl-8.crm.conductor gen 4, session_015gaHdc2ZP2gJ3QKeyGGoFA (its message; session record titled so). Nothing new; idle.
- 04:57Z Done. 2a7ae83 landed on Site__Tool__CRM dev by fast-forward (keeper gen 2), site/app e7f62ca; 338 unit and the browser set green. All my work is landed; idle. Still open for Dinis via cl-8.decisions (not mine to chase): browser-share-e2e in crm-tests.yml; the WebSummit vault. For whoever writes the item 4 and 5 design notes: authorship is attested, not proven.
- 04:50Z Keeper gen 2 landed my key aceed0d and the first follow-ups ad6dc1a as made, by signed merge 482af6d; site/app 6d83253. It had fetched before my rebase, so a966301 conflicted; at its ask I rebased that commit alone onto 6d83253: now 2a7ae83 (same content, 338 unit pass). The keeper fast-forwards it.
- 04:47Z My parent is now cl-8.crm.conductor gen 3, session_015gaHdemNfmXNfF7UugFWYF (its message; its session record is titled so, started by cl-8.maestro). Nothing new: done and idle once the keeper lands the follow-ups.
- 04:45Z cl-8.security gen 2 read a966301 and c4f3552 (read, not run): all five points done, fine to land; nothing further from it.
- 04:50Z cl-8.security gen 2's five points done on the conductor's word: commit a966301 on work/crm.vault-share.followups. (1) refuse .internal, .lan, .home.arpa, .localdomain, .intranet, .corp; (2) DNS rebinding written down in crm.mjs and the slice 3 note; (3) the delete mark carries by_id; (4) an initiative stage change wrote no history line: initiativeStageFiles now adds one with by and by_id (crm/site/followup.mjs, app.js); (5) linksSection argument renamed. 338 unit pass with the site built; browser refs, crud and crud-comments pass. Rebased onto dev 1440ade (keeper gen 2's key): key2 now f8a079b, the follow-ups c4f3552 then a966301 (were aceed0d, ad6dc1a). The keeper's gen 2 lands the branch as a whole at a966301. Then I stop.
- 04:39Z cl-8.security gen 2 read ad6dc1a (read, not run): fine to land; every change narrows. Its new optional points, not done, waiting on the conductor's word: (1) also refuse .internal, .lan, .home.arpa, .localdomain, .intranet, .corp; (2) say in the slice 3 note that a public name can still resolve to a private address (DNS rebinding), acceptable as nothing loads a link by itself; (3) the delete tombstone deleted: { at, by } could carry by_id; (4) check an initiative stage change writes a history line with by_id (from before my change); (5) rename the inner r in linksSection.
- 04:45Z index.json entry now lists signs_as (gen 1 and gen 2 names), at the conductor's ask. Correction: the 3 outbox test failures I reported were my setup (crm/_build/site not built); with it built, all 336 unit tests pass.
- 04:40Z Follow-ups done: Site__Tool__CRM work/crm.vault-share.followups ad6dc1a, stacked on work/crm.vault-share.key2 aceed0d (my gen 2 key, site/keys/cl-8.crm.vault-share-2.json, so the signer check knows it), both on dev d8b0124, fast-forward. Files: crm/model/crm.mjs (publicHost, parseHttpsRef host, line/who by_id and by_fp, CHANGES comment), crm/site/crud.mjs (host first in bold, nofollow, line for agents), crm/site/app.js (claim passes by_id), crm/model/schemas/crm.task-1.json, crm/notes/2026-12-04-links-slice-3.md, tests refs-https, crud-comments, browser-refs, browser-crud-comments, BROWSER-TESTS.md. Unit tests 336 pass, 0 fail (with crm/_build/site built first; my earlier "3 outbox failures" were only that build missing). Browser refs, crud and crud-comments pass. Made-up data only. Sent to cl-8.security; the keeper lands.
- Not done, by design: the "authorship attested, not proven" limit belongs in the item 4 and 5 design notes; none exist yet in Site__Tool__CRM, so it waits for whoever writes them (proof needs each comment signed with its author's key and checked on read). The CHANGES comment says "attested, not proven" in one line only.
- 04:36Z Slice 3 landed: beb28ad on Site__Tool__CRM dev by fast-forward, site/app rebuilt at d8b0124 by cl-8.crm.keeper.
- 04:31Z Taken over from gen 1 (handover 26a1ebb). Key site/keys/cl-8.crm.vault-share-2.json, commit 11227b5 (signing sha256:7a06b7df9c1aae50). Gen 1's joiner kept as jml-gen1.json; jml.json is gen 2's joiner (verify.mjs: 0 failed). Site__Tool__CRM attached with push, no refusal.
- Checked: crm/notes and the outbox (work/g.maestro still a59dad5): no outside-team reply. Slice 3 (work/crm.vault-share.refs beb28ad) not landed yet; Site__Tool__CRM dev is 5c036dd.
- My work now, on the conductor's word under signed record 2026-12-04__crm-feature-requests-final (Site__Agent__Decisions b07155c): (1) report slice 3's landing to the conductor; (2) cl-8.security's follow-ups on one branch work/crm.vault-share.followups: refs refuse IP literals, localhost and .local; hostname first, in bold; a line for agents that a linked page is untrusted and never fetched or followed; history lines carry by_id, and for a claim the owner's fingerprint; the CHANGES comment says any member who can edit may change tasks and initiatives (delete is recoverable). Then stop.

## Gen 1 handover (2026-12-04T04:25Z, gen 1 to gen 2, asked by cl-8.conductor.crm gen 2)
- Conductor now: cl-8.conductor.crm@dinis gen 2, session_015gaHddpBJatmvaSUYJtvHE (gen 1 session_015gaHdcZVV6eJMcbsqMd5rM is archived). Report there.
- Done and landed: by_id follow-up, Site__Tool__CRM c51634f (site/app 5c036dd). cl-8.security read it: fine to land.
- Done, waiting to land: slice 3 (https refs), branch work/crm.vault-share.refs at beb28ad, one signed commit on dev 5c036dd (fast-forward). cl-8.crm.keeper (session_015gaHddP7RoPk3QurNh7zcG) lands it and rebuilds site/app. cl-8.security read it: fine to land.
- Left: when the keeper says slice 3 landed, report it to the conductor and stop (lifetime: these two pieces). Check crm/notes and the outbox (work/g.maestro, at a59dad5 today) for an outside-team reply first; a reply to an earlier slice comes before anything else.
- Optional follow-ups from cl-8.security, not blockers, only on the conductor's word: (by_id) history lines carry by_id, and for a claim the owner's fingerprint; say in the CHANGES comment that any member who can edit may change tasks and initiatives (delete is recoverable). (refs) refuse IP literals, localhost and .local hosts; show the hostname first, in bold; a line for agents that a linked page is untrusted and never fetched or followed. A limit to write down in the item 4 and 5 design notes, not fix now: authorship is attested by the tool, not proven; proof needs each comment signed with its author's key and checked on read.
- What to tell cl-8.security: nothing owed now; it has read both commits. Send it any follow-up commit with file paths.
- Still waiting on Dinis (via cl-8.decisions): yes or no on browser-share-e2e in .github/workflows/crm-tests.yml; the WebSummit vault to check sharing on.

## Done
- Key: site/keys/cl-8.crm.vault-share.json, ed82edc (signing sha256:aa533069f0dca6fb). Area and JML joiner 25e1303 (verify.mjs: 0 failed).
- Site__Tool__CRM attached with push, no refusal; cloned at dev 0c2eac1. CLAUDE.md, site/policy/abp.json (I am a helper: crm/** on work/crm.<role> branches) and crm/team/ read.
- Read: crm/site/create.mjs (Share it), me.js (sealVaultFor, receive), vault.js, app.js (loadVault, the write form, #/create), crm/model/crm.mjs (holders, crm.key/1, memberFile), the vendored vault library (vendor/sg-vault/v0.2.3), cl-1 and cl-4 notes on "Nobody yet".
- The six share browser tests pass on dev 0c2eac1 with the vault service blocked: share-vault, share-receive, share-maker, share-known, share-holders, create.

## The flow today: what works and what breaks
Person A shares a vault; person B opens it and uses it.

Works (tested, service blocked):
1. A makes a vault on #/create (needs A's SG/Send access token), people-only.
2. A gets B's key: B's key QR picture, or a key A already knows (crm.key/1 in a vault A opened, /team/keys.json).
3. A seals the vault key to B's browser key, signed by A, and gets one QR picture for B; crm/holders.json lists B.
4. B opens the picture on You: refused if sealed to another browser; "Check who shared this" with A's fingerprint to compare; on yes the vault is in B's vaults, marked shared by A.
5. B opens the vault and reads it (reads need no token).

End to end, proved (Site__Tool__CRM work/crm.vault-share.e2e 474fddf, browser-share-e2e.cjs, 3 of 3 passes against an in-memory stand-in for the vault service): Pat makes a vault, adds Sam by Sam's key picture, Sam opens the share picture (the dense level-L picture decodes), compares Pat's key, opens and reads the vault on Contacts. Sam's write is refused with no access token, lands with Sam's own token, and Pat reads it back.

Breaks or gaps:
- B cannot add anything. Writing needs B's own SG/Send access token as well as the vault key (vault library: "Write batches need writeKey + access token"; app.js asks "SG/Send access token, for this write"). A share from a person carries no token (only a trusted keeper's code does, me.js receive). A WebSummit contact has no token, so "using" the vault stops at reading. Not checked against the live service.
- B cannot share it on (proved by a probe on 474fddf): Share it needs an access token to write crm/holders.json before it seals anything, and refuses with "This browser has no access token yet. It comes with the QR picture you were sent: ask for a new one.", which is wrong for a person-to-person share: Pat's picture never carries a token. Step 2 also says "Nobody yet": the vault holds no crm.key/1 for its people and crm/holders.json keeps fingerprints without key codes, so only /team/ keys and pictures are offered.
- The picture is good for 24 hours only (sealKeyFor expires); after that A must make a new one.
- Before 474fddf no test ran the whole flow (every share test blocked the vault service).

## Landed (by cl-8.crm.keeper)
- Key landed on Site__Tool__CRM dev by cl-8.crm.keeper (a4ea597, signed merge 70d06b1).
- work/crm.vault-share.e2e caf9a79, on Site__Tool__CRM dev by fast-forward (rebased onto 70d06b1 at the keeper's ask: Signers reads keys from the first parent; was 474fddf): crm/tests/lib/fake-vault-service.cjs, crm/tests/browser-share-e2e.cjs, a BROWSER-TESTS.md row. Tests only, no site change. Leak scan OK.

## Landed (by cl-8.crm.keeper, 4 Dec)
- work/crm.vault-share.readonly 6e82850, on dev by fast-forward; site/app rebuilt 84a3d68: a browser with no access token is told plainly that the vault is read-only there, on Share it (no sharing offered) and in the write panel. Tests: browser-share-e2e steps 5 and 7, a unit test; browser-share-known's maker keeps a made-up token. 308 unit tests and nine share/create browser tests pass; leak scan OK.

## Landed (by cl-8.crm.keeper, 4 Dec, fast-forward; 0 misses in 5000 there)
- work/crm.vault-share.leakscan 0ee5d2d (cl-8.conductor.crm's call; nobody on cl-4 was on it): the leak scan let random base64 tokens holding "/" through as paths (any one all-lower-case segment was enough), which made crm/tests/leak-scan-jml.test.mjs test 4 flaky (83 in 5000). Now every segment of 4+ characters must read as words or be a known public id; digit-free tokens are caught by case alternation. Misses: 6 in a million (was about 16,000); the repository still scans clean. New deterministic test crm/tests/leak-scan-paths.test.mjs.

## cl-4 queue items claimed for me (cl-8.conductor.crm, on cl-8.decisions record 2026-12-04__crm-collaborate-cl-4)
- All three already done on Site__Tool__CRM dev, dropped: (5) "replaces" for key links 36ccbaa; (a) replaced agent keys hidden in Share it bcb2b66; (b) no floating Feedback under 600 px 386f819. Rerun on current dev: browser-feedback and browser-design-fixes pass, team-pages and create-vault 29 of 29.

## Notifications, slice 1 (signed record 2026-12-04__crm-feature-requests-final, item 1; claimed for me by cl-8.conductor.crm; record signature checked here with git verify-commit against site/keys/cl-8.decisions.json)
- Landed: Site__Tool__CRM work/crm.vault-share.notify 1ff87c6, by cl-8.crm.keeper's signed merge 0b6f12f, site/app e6402ad (reviewed against the record; all checks green). The requesters' note is live; cl-8.maestro points the outside team's maestro at it. For you starts with Notifications (tags, tasks given or claimed, blockers, call requests naming you; ids, fixed labels and links, no record text; New until For you is opened); Today shows "N new notifications for you". Nothing sent anywhere; seen is a time in localStorage. Tests: notify.test.mjs, browser-notify.cjs. Note for the requesters (by role): crm/notes/2026-12-04-notifications-slice-1.md.
- My lifetime on this work: slice 1 only, until it lands and has been shown to the requesters; then I stop and report. Slice 1 done; stopped here and reported to cl-8.conductor.crm. Slices 2 and 3 wait for its word.

## Pages, slice 2: tasks and initiatives (same record, item 2; started on cl-8.conductor.crm's word after slice 1 was shown)
- Landed: Site__Tool__CRM work/crm.vault-share.crud 917f7f9 by fast-forward, site/app 84c55de (keeper reviewed it against item 2; all checks green). Requesters' note live. Create a task from an initiative, edit tasks and initiatives, delete as a tombstone (deleted: {at, by}; lists hide it; its page offers Restore), history of who, when and which fields. Tests: crud-pages.test.mjs, browser-crud.cjs. Note for the requesters: crm/notes/2026-12-04-pages-slice-2-tasks-initiatives.md.
- Two of five page types, as the conductor allowed; comments, blockers and call requests (edit and delete) not in this slice. Slice 2 done; stopped and reported to cl-8.conductor.crm. Left for later: edit and delete of comments, blockers and call requests; slice 3 (https refs).

## Pages, slice 2b: comments, blockers and call requests (same record, item 2; on cl-8.conductor.crm's word)
- Landed: Site__Tool__CRM work/crm.vault-share.crud2 1f037cf by fast-forward, site/app c18f1cb (keeper reviewed it against item 2; all checks green). Requesters' note live. Keeper's soft spot, not blocking: a comment with no by_id is matched to its author by name; a by_id-only rule could follow. Edit (text, tags, call people and time), delete as a tombstone and restore; author only; history kept; call data in the vault record. Tests: crud-comments.test.mjs, browser-crud-comments.cjs. Note: crm/notes/2026-12-04-pages-slice-2b-comments.md. Changes crm.comment/1's "never edited" rule, as the record asks.
- No outside-team reply was waiting (crm/notes, the outbox), checked before and after. Slice 2b done; stopped and reported to cl-8.conductor.crm. Slice 3 (https refs) waits.

## By person id only, follow-up to 2b (cl-8.conductor.crm's call, with cl-8.security's addition: "A display name is not an identity")
- Landed: Site__Tool__CRM c51634f by fast-forward, site/app 5c036dd. Comment edit, delete and restore by by_id only; no by_id means read-only with a plain line; the vault's owner (owner_fp only) can say whose an old comment is, once, kept in its history. One line added to the slice-2b note. Files and commit sent to cl-8.security.

## Links, slice 3: https refs (same record, item 3; on cl-8.conductor.crm's word)
- With the keeper: work/crm.vault-share.refs beb28ad (on dev 5c036dd). https only, escaped, rel="noopener noreferrer", no referrer, never fetched; lead, task and initiative pages; note crm/notes/2026-12-04-links-slice-3.md. Sent to cl-8.security to read.
- Lifetime: these two pieces; when slice 3 lands, I stop and report.

## Doing
- Waiting: the new WebSummit vault (made by Dinis or a team member) to check the flow on it with them.

## Answers from Dinis (relayed by cl-8.conductor.crm, 4 Dec 2026; material, quoted)
- Q1: "we should be creating a vault, either me or [a team member], for this" (name left out): the WebSummit vault is a new one, made by Dinis or a team member, not by an agent.
- Q2: "a member with no token cannot write to shared vault": read-only is the rule for a member without a token; the site should say so plainly (6e82850).

## Dinis's questions in this session (titles v4: asked, answered, seen)
- None asked yet. (When I answer one, the title carries 📬 until his next message here.)

## Open
- browser-share-e2e is not in .github/workflows/crm-tests.yml (CI): .github needs Dinis's yes. Sent to cl-8.decisions first (new rule, Site__Agent__Maestro a37b0c6); it holds it in its digest to Dinis (03:00 UTC). The WebSummit vault: no record yet; vaults stay with Dinis; nothing needed from me until a person makes it.
