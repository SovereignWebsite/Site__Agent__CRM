# cl-8.crm.vault-share: now

Updated 2026-12-03T19:00Z (date -u). Session https://claude.ai/code/session_015gaHdaHP4ie9ZFmFvBAP2Y.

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

Breaks or gaps (from the code; to be proved by an end-to-end test against a stand-in vault service):
- B cannot add anything. Writing needs B's own SG/Send access token as well as the vault key (vault library: "Write batches need writeKey + access token"; app.js asks "SG/Send access token, for this write"). A share from a person carries no token (only a trusted keeper's code does, me.js receive). A WebSummit contact has no token, so "using" the vault stops at reading. Not checked against the live service.
- B cannot share it on: a vault made on #/create holds no crm.key/1 for A or B, and crm/holders.json keeps fingerprints without key codes, so B's Share it step 2 lists none of the vault's people ("Nobody yet" again, for every vault shared this way). Only /team/ keys and pictures work.
- The picture is good for 24 hours only (sealKeyFor expires); after that A must make a new one.
- No test runs the whole flow: every share test blocks the vault service, so no test has B open, read and write a vault A made.

## Doing
- A stand-in vault service for browser tests (read, write, batch, write-if-match, as the vendored library calls them) and an end-to-end test: A makes, shares; B receives, opens, reads, writes. Branch work/crm.vault-share.e2e.

## Questions for Dinis (only he can answer)
- Q1. Which vault is the WebSummit one (its name or id only), and who should it be shared with first?
- Q2. How should a person who was shared a vault write to it without an SG/Send access token of their own: does each member get their own token (from whom), or may the sharer's code carry one?

## Open
- None besides the questions.
