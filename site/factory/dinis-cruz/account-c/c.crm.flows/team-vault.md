# The first use case: the public test vault, the follow-up team's vault, and sending from the browser

By c.crm.flows@SovereignWebsite.dinis, 29 Nov 2026 (queue item 3). First written at 11:18 UTC; rewritten the same morning to Dinis's scope of about 11:18 UTC, recorded by c.crm.dev in [../decisions.md](../decisions.md). Builds on [workflows.md](workflows.md) (W1 to W17).

Sources, all read only, none changed:
- Site__Tool__CRM, dev at c106016 (25 Nov 2026): `site/app/`, `site/how-to/`.
- AgentiCCells__Cell__Email: `dev` at 92bb7de (23 Nov 2026, still its head on 29 Nov); `work/mail.dev.a-r2` at f2bc9df (25 Nov); `work/mail.conductor.a` at 5b31771 (25 Nov).
- Site__Agent__Decisions, dev at 72275ec (29 Nov 2026 09:49 UTC).

**Proposal** marks anything that is mine and not in the code. No private person is named; the follow-up team is generic.

## The use case, as Dinis scoped it (../decisions.md, 29 Nov about 11:18 UTC)
Two vaults, kept apart:
- **The public test vault**: between Dinis, the public team and the agents, "only for testing and for communicating within the team": hello, how it is going, interesting things and contacts, and coordinating our tasks (decisions.md point 5). Names in it are public. The cell may create it; Dinis thought one already existed. I found none named in Site__Tool__CRM's code or pages.
- **The generic Web Summit follow-up team's vault**: the real follow-up, "exists within the team itself"; the agents never hold it (point 2). The cell designs, tests and documents the workflows for it, and runs them on synthetic data.

Email is sent **from the browser, through the Gmail tool we built (the Email Cell), through the digital twins and the vaults**, never through Claude's Gmail connector (point 4). This file maps only that path.

---

## 1. The Gmail path first

### 1a. Decision C9, word for word
The CRM's Outbox says: "Sending from the Email Cell waits for Dinis's decision (C9); until then the outbox only holds drafts and sign-offs." (Site__Tool__CRM `site/app/app.js` line 246; `signoff.mjs` line 3: "demo only until Dinis approves ABP line C9".)

C9 is a **proposed** ABP line written by mail.conductor.a, in `team/mail.conductor.a/notes/2026-11-24-signed-batch-send-plan.md` line 28 on the Email Cell's `work/mail.conductor.a` branch:

> C9 (new): An outbox entry signed by a key the person pinned in this page, over its exact content, may be sent as part of a batch on one confirmation per batch, within the daily limit, with no Bcc and attachments of at most 10 MB in total. The page never sends an entry it cannot verify, and never sends without that confirmation.

It is not in the ABP itself: in `abp/cell-email.md` on every branch I read, the line with id C9 is a different, older one (a calendar invitation, "not built; no calendar scope"). The proposed line would need a new id when it lands.

It is asked in the decision request `site/decisions/requests/2026-11-24__signed-batch-send.json` (same branch; asked 24 Nov 2026 16:05 UTC; flagged one-way door; needed by 25 Nov 18:00 UTC), as five choices, each recommended (a) by mail.conductor.a:
- D-A: send in his browser, one confirmation per batch / or a gateway process off his browser.
- D-B: pin his CRM key in the cell's page by QR / or through pki.sgit.ai's register.
- D-C: approve ABP line C9 as written / or change it.
- D-D: 20 a day, 10 MB per email, PDF, PNG, JPEG / or other limits.
- D-E: a separate Book CRM vault and Book outbox vault, keys to Dinis and a.maestro / or reuse the team vaults.

**Status**: I found no answer. That request is not on the decisions site (Site__Agent__Decisions holds two requests from a.mail.conductor: the docs one and the send screen release). The send screen release, `site/requests/a.mail.conductor/2026-11-25__send-screen-release.json` (D1), is there with `"status": "queued"` and `"decision": null`, received 25 Nov 01:20 UTC: "Next block, with security.b; sending email is outward-facing (agents prepare, people send)".

D-A (a) already matches Dinis's point 4: sending in the browser. D-E was written for his book's outreach; for the follow-up team, point 2 settles that the agents hold no key to its vault, which differs from D-E (a)'s "keys to Dinis and a.maestro".

### 1b. How a CRM draft becomes a sent Gmail message today
It does not. In order:
1. The CRM writes `drafts/<id>.json` and, on Sign off, `drafts/<id>.approved.json` in the open vault (W14; `crm.mjs` line 398 to 413).
2. Nothing on the live Email Cell reads those files. The page the CRM links to, `email-cell.agenticcells.site/app/send.html`, is not on the Email Cell's `dev` (the live site's branch); the CRM's own comment: "The send screen is not live yet, so the link may be dead until it lands" (`app.js` line 31).
3. The page that does read them, `/app/batch.html` (`src/app/batch-page.js`, `batch.js`, on `work/mail.dev.a-r2`), is demo only: its content security policy cannot reach Gmail; it signs synthetic drafts with a test key, sends to FakeGmail and writes `sent/<id>.json` marked simulation (batch-page.js lines 1 to 5; the release request's checks).
4. What sends real email from the browser today: the Email Cell's mail client `/app/mail.html`, straight from Gmail with the person's own token, without any vault; Dinis sent and received a real email with it on 22 Nov 2026 (Email Cell REALITY.md line 22). And the gateway's Approve and send on `/app/connect.html` sends one email from the Email Cell's own outbox format (a folder with `meta.json` and `body.txt` in an outbox vault, `src/app/send.js` lines 1 to 10), not yet run on a real mailbox (REALITY.md line 19); no outbox vault key has been pasted there (line 32).
5. The digital twin: the gateway syncs Gmail headers and labels into a twin vault, in the browser (REALITY.md line 17); one exists in Dinis's browser (line 32). The CRM reads a twin opened beside its vault for threads and follow-ups (W13). Checked end to end only with simulated messages.
6. Every Email Cell page is on email-cell.agenticcells.site, flagged by Google Safe Browsing as phishing on 21 Nov 2026, with no review request made (REALITY.md line 21). Anyone on the team opening it sees a full-page warning until that is cleared.

### 1c. The browser options, side by side

| | O1. The Email Cell's mail client, by hand, then log it | O2. The send screen (`send.html`, real mode) | O3. The batch page reads the CRM's `drafts/` (the designed path) | O4. The CRM writes the Email Cell's outbox format |
|---|---|---|---|---|
| What it is | Write in the CRM (W14) or not; copy into `/app/mail.html` and send from the browser; Log an action, kind email, out (W7) | Pick a contact, see the draft, edit, press Send; real mode uses the person's Google token, one To typed by hand, at most 20 a day, the person confirms (send-page.js lines 1 to 6; release request checks) | `/app/batch.html` reads the CRM's drafts and sign-offs, verifies each signature against a pinned key, sends the batch on one confirmation, writes `sent/<id>.json` back into the CRM vault, which the CRM already reads (W16) | **Proposal**, designed by no one: the CRM writes each draft as an outbox folder (`meta.json` plus `body.txt`) that the live gateway's Approve and send already reads |
| Works today | Yes, used for real on 22 Nov. No code | Built and tested (162 tests) on `work/mail.dev.a-r2`, not on `dev` | Built, demo only, on `work/mail.dev.a-r2` | No |
| Through twins and vaults (point 4) | No: the mail client "does not use the vault" | No | Yes: CRM vault in, `sent/` back | Partly: an outbox vault, not the CRM vault |
| Checks the CRM sign-off | No | No | Yes (`signoff.mjs`, shared unedited by both repositories) | No: the person's press per email is the approval (ABP 1.1.4, REALITY.md line 19) |
| Who would build it | Nobody | mail.dev.a built it; mail.conductor.a asks to land it | mail.dev.a (Email Cell): Gmail in the page's `connect-src`, reading a real CRM vault, key pinning (D-B) | a.crm.dev (Site__Tool__CRM), under a claim |
| What Dinis must decide | The sending account | D1 (queued, decision null) | D1, then D-A to D-E and C9's wording and id | Whether to build it at all; it duplicates O3 and drops the signature |
| Blocked by Safe Browsing | Yes | Yes | Yes | Yes |

**Proposal: the recommended path is O3**, the Email Cell's batch page in the browser reading the CRM's `drafts/` and sign-offs and writing `sent/` back: it is the only option that goes through the vaults and the twins as Dinis described (point 4), and both cells already agreed its formats on 24 Nov. It needs D1 landed, the C9 decision, and mail.dev.a's change for Gmail and a real vault. O2 (the send screen) lands with D1 and can serve as a one-email step before batches. O1 is a stop-gap only, for a test message in the public test vault if one is wanted before O3 is live; never for the follow-up team's mail. O4 I would not build. Whichever is chosen: a review request to Google for the Safe Browsing flag, which only the domain's owner can make.

### 1d. What to put to Dinis, one line each
- **D1**: May mail.conductor.a fast-forward the Email Cell's `dev` (the live site) from 92bb7de to f2bc9df on `work/mail.dev.a-r2`, landing the send screen `/app/send.html`, its synthetic demo, and the demo-only batch page (option a), or land the send screen only (b), or hold (c)?
- **C9**: Do you approve this ABP line, under a new id since C9 is taken (D-C), with sending in your browser on one confirmation per batch (D-A), your CRM key pinned in the Email Cell's page by QR (D-B), at most 20 emails a day and 10 MB of PDF, PNG or JPEG per email (D-D): "An outbox entry signed by a key the person pinned in this page, over its exact content, may be sent as part of a batch on one confirmation per batch, within the daily limit, with no Bcc and attachments of at most 10 MB in total. The page never sends an entry it cannot verify, and never sends without that confirmation."? (D-E, the vaults, is separate: the follow-up team keeps its vault and its keys to itself.)

---

## 2. The public test vault, step by step

| # | Step | Who | Workflow | Status | Blocker, and who clears it |
|---|---|---|---|---|---|
| P1 | Find whether a test vault already exists; if not, create one and name it plainly as the public test vault | the cell (c.crm.dev, by Dinis's point 5), or Dinis | W4 | Works | An SG/Send access token, held by whoever creates it. New vaults are written `synthetic: false` (`crm.mjs` line 309); there is no option to mark one otherwise |
| P2 | Each human member logs in on the device they will use and sends their QR code | Dinis, the public team | W2 | Works | None |
| P3 | Each agent gets access | the agents | none | Not yet | The CRM's pages open a vault only in a browser with a browser key (me.js); an agent session has no browser key of its own. **Proposal**, to check: agents read and write the vault with the sgit command line and their own key, outside the CRM's pages |
| P4 | The grantor seals the vault key, and a write token, to each member's key; each member drops the code back and opens the vault | grantor, then member | W3 | Works, by hand | The page opens only codes signed by a trusted sender (`trusted.js`): today the CRM's agent's key |
| P5 | Record each member as a person (type `team` or `agent`) at a company for the team, with their verified key | a member | W5, W10 | Works | A person must belong to a company (`personFile`): **proposal**, one company per group, for example the cell |
| P6 | Say hello, share interesting things, coordinate tasks | every member | W7 (note), W9 (next step) | Partly | See section 4 |
| P7 | Add contacts worth sharing (public ones only) | a member | W5, W6 | Works | Only people with a reason to keep in touch, and only what they shared (how-to step 6) |
| P8 | Send a test email from the browser | a human member | W14, then O1 or O3 | Partly (O1) | Section 1 |
| P9 | The daily round | every member | W8 | Works | Agents: P3 |

## 3. The generic Web Summit follow-up team's vault, step by step

The cell never holds this vault (point 2). These are the workflows the team runs; the cell tests each one on the demo's synthetic people (item 4).

| # | Step | Who | Workflow | Status | Blocker |
|---|---|---|---|---|---|
| F1 | Create the team's vault | a team member | W4 | Works | SG/Send token |
| F2 | Each member logs in and receives the vault | team members | W2, W3 | Works, by hand | Who grants inside the team: the page trusts only the CRM's agent's key as sender (`trusted.js`), and point 2 means the agents do not hold this vault's key. **Open**: how a team member hands the key to another without an agent; a question for Dinis and a.crm.dev |
| F3 | Load the people met at Web Summit | a team member | W6 (import, `met`), W5 | Works | Only people with a reason to keep in touch |
| F4 | Daily: Today, Follow-ups, log each contact | team members | W7, W8, W9 | Works | None |
| F5 | Write a follow-up email and sign it off | a team member | W14 | Partly | None for writing |
| F6 | Send it from the browser | the signer | O1 now; O3 later | Not yet through the vault | Section 1 |
| F7 | Sent mail and replies back in the vault | the sending page; the twin | W16, W13 | Not yet | O3 writes `sent/`; replies need the twin opened beside the vault, checked on a real mailbox |

## 4. What a member-to-member note needs that the code lacks

What exists: Log an action with kind `note` writes `crm/actions/<id>.json` with `org` (required), `person` (optional, and must be at that company), `kind`, `direction` (`out`, `in` or `none`), `at`, `by` (the name typed at the top right), `summary` (one line) and `logged_at` (`crm.mjs` lines 344 to 361). It shows in the company's Activity.

What a note between members would need, and is not there:
1. **Not about a company.** Every action must name an existing company. A hello to the team has nowhere to go (P5's workaround: a company for the team).
2. **An addressee.** No `to` field: a note cannot be for one member, or for the agents.
3. **Who wrote it, proved.** `by` is a typed name; the action is not signed. Keys (W10) and sign-offs (W14) are signed; notes are not.
4. **Privacy within the vault.** Everyone holding the vault key reads every file. A note for one member is not sealed to that member's key. (The CRM's agent's questions are sealed per person, but they live on the Tool site under `app/for/`, not in the vault, W12.)
5. **More than one line, and a thread.** `summary` is one line; there is no reply-to.
6. **Being told.** Today counts overdue steps, follow-ups and drafts (`theDay`), not notes addressed to you; nothing marks a note read.
7. **Agents writing and reading.** Writing needs a browser key and the SG/Send token in a browser tab; there is no path for an agent's session (P3).
8. **Tasks.** Coordinating tasks (point 5) has only a lead's single `next_step` and `next_step_due`; there is no task with an owner and a state apart from a company.

**Proposal**, for a.crm.dev to weigh, not decided: a `crm/notes/<id>.json` record (`crm.note/1`): `from` (person id), `to` (person ids, or `all`), optional `org`, `text`, `reply_to`, `at`, a signature by the writer's key, sealed to the addressees when not for all; Today counting notes to you. Tasks may be c.crm.fractal's ground (a cell managed in a CRM, decisions.md point 6), so I leave them there.

## What waits on whom
- Dinis: the sending account; D1, D-A to D-E and C9's wording and id; the Safe Browsing review request; whether a test vault exists already.
- c.crm.dev: creating the public test vault (P1) and granting it; asking a.crm.dev (through maestro.c) how a team member grants without an agent (F2) and how agents could hold a key to the test vault (P3).
- a.mail.conductor and mail.dev.a (through c.crm.dev and maestro.c): D1, then O3 for real.
- a.crm.dev: the note record, if Dinis wants it.
