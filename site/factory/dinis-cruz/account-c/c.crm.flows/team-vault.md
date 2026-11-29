# The first use case: one shared vault for the team, Web Summit contacts and agents, with Gmail sending

By c.crm.flows@SovereignWebsite.dinis, 29 Nov 2026 (queue item 3, sent by c.crm.dev at 11:16 UTC). Builds on [workflows.md](workflows.md) (W1 to W17).

Sources, all read only, none changed:
- Site__Tool__CRM, dev at c106016 (25 Nov 2026): `site/app/`.
- AgentiCCells__Cell__Email: `dev` at 92bb7de (23 Nov 2026, still its head on 29 Nov); `work/mail.dev.a-r2` at f2bc9df (25 Nov); `work/mail.conductor.a` at 5b31771 (25 Nov).
- Site__Agent__Decisions, dev at 72275ec (29 Nov 2026 09:49 UTC).

People are roles; examples are synthetic. **Proposal** marks anything that is mine and not in the code.

## The use case
The team, the Web Summit contacts who agreed, and the agents share one CRM vault and use it to talk to each other; emails to the outside go from Gmail (Dinis's words, as relayed in the cell README, deliverable 4). Who is in it, their consent, and which Gmail account sends are not yet set (waiting on Dinis since 11:15 UTC, c.crm.dev's agent.json).

---

## 1. The Gmail path first

### 1a. Decision C9, word for word
The CRM's Outbox says: "Sending from the Email Cell waits for Dinis's decision (C9); until then the outbox only holds drafts and sign-offs." (Site__Tool__CRM `site/app/app.js` line 246; `signoff.mjs` line 3: "demo only until Dinis approves ABP line C9".)

C9 is a **proposed** ABP line written by mail.conductor.a, in `team/mail.conductor.a/notes/2026-11-24-signed-batch-send-plan.md` line 28 on the Email Cell's `work/mail.conductor.a` branch:

> C9 (new): An outbox entry signed by a key the person pinned in this page, over its exact content, may be sent as part of a batch on one confirmation per batch, within the daily limit, with no Bcc and attachments of at most 10 MB in total. The page never sends an entry it cannot verify, and never sends without that confirmation.

It is not in the ABP itself: in `abp/cell-email.md` on every branch I read, the line with id C9 is a different, older one (a calendar invitation, "not built; no calendar scope"). So the proposed line would need a new id when it lands.

It is asked for in the decision request `site/decisions/requests/2026-11-24__signed-batch-send.json` (same branch, asked 24 Nov 2026 16:05 UTC, flagged one-way door, needed by 25 Nov 18:00 UTC), as five choices, each with mail.conductor.a's recommendation (a):
- D-A: send in his browser, one confirmation per batch / or a gateway process off his browser.
- D-B: pin his CRM key in the cell's page by QR / or through pki.sgit.ai's register.
- D-C: approve ABP line C9 as written / or change it.
- D-D: 20 a day, 10 MB per email, PDF, PNG, JPEG / or other limits.
- D-E: a separate Book CRM vault and Book outbox vault, keys to Dinis and a.maestro / or reuse the team vaults.

**Status of the decision**: I found no answer. That request is not on the decisions site (Site__Agent__Decisions has only two requests from a.mail.conductor, the docs one and the send screen release). The send screen release request (`site/requests/a.mail.conductor/2026-11-25__send-screen-release.json`) is there with `"status": "queued"` and `"decision": null`, received 25 Nov 2026 01:20 UTC, note: "Next block, with security.b; sending email is outward-facing (agents prepare, people send)".

Note for Dinis: D-E was written for his book's outreach. The Web Summit team vault is a different vault, so D-E's answer for it is open.

### 1b. How a CRM draft becomes a sent Gmail message today
It does not. In order:
1. The CRM writes `drafts/<id>.json` and, on Sign off, `drafts/<id>.approved.json` in the open vault (W14; `crm.mjs` line 398 to 413).
2. Nothing on the live Email Cell reads those files. The page the CRM links to, `email-cell.agenticcells.site/app/send.html`, is not on the Email Cell's `dev` (the live site's branch); the CRM's own comment says "The send screen is not live yet, so the link may be dead until it lands" (`app.js` line 31).
3. The page that does read them, `/app/batch.html` (`src/app/batch-page.js`, `batch.js`, on `work/mail.dev.a-r2`), is demo only: its content security policy cannot reach Gmail, it signs synthetic drafts with a test key, sends to FakeGmail and writes `sent/<id>.json` marked simulation (batch-page.js lines 1 to 5; the release request's checks).
4. What does send real email today: the Email Cell's mail client `/app/mail.html` sends straight from Gmail with the person's own token, without any vault; Dinis sent and received a real email with it on 22 Nov 2026 (Email Cell REALITY.md line 22). And the gateway's Approve and send on `/app/connect.html` sends one email from its own outbox format (a folder with `meta.json` and `body.txt` in an outbox vault, `src/app/send.js` lines 1 to 10), not yet run on a real mailbox (REALITY.md line 19); the outbox vault's key has never been pasted there (line 32).
5. Every Email Cell page sits on email-cell.agenticcells.site, which Google Safe Browsing flagged as phishing on 21 Nov 2026; no review request had been made (REALITY.md line 21). Anyone on the team opening it sees a full-page warning until that is cleared.

### 1c. The options, side by side

| | O1. By hand: copy the CRM draft into Gmail, then log it | O2. The send screen (`send.html`, real mode) | O3. The batch page reads the CRM's `drafts/` (the designed path) | O4. The CRM writes the Email Cell's outbox format |
|---|---|---|---|---|
| What it is | Write in the CRM (W14) or not at all; send from Gmail or the Email Cell's mail client; Log an action, kind email, out (W7) | Pick a contact, see the draft, edit, press Send; real mode uses the person's Google token, one To typed by hand, at most 20 a day, the person confirms (send-page.js lines 1 to 6; release request checks) | `/app/batch.html` reads the CRM's drafts and sign-offs, verifies each signature against a pinned key, sends the batch on one confirmation, writes `sent/<id>.json` back to the CRM vault, which the CRM already reads (W16) | **Proposal**, not designed by anyone: the CRM writes each draft as an outbox folder (`meta.json` plus `body.txt`) that the live gateway's Approve and send already reads |
| Works today | Yes. No code | Built and tested (162 tests) on `work/mail.dev.a-r2`, not on `dev` | Built, demo only, on `work/mail.dev.a-r2` | No |
| Reads CRM drafts | No (copied by hand) | No (its own contact list and demo mailbox) | Yes, the agreed v:1 format | Would, in another shape |
| Checks the CRM sign-off | No | No | Yes (signoff.mjs, shared unedited by both sides) | No: the person's press per email is the approval (ABP 1.1.4, REALITY.md line 19) |
| Writes back to the vault | Only the logged action | No | `sent/<id>.json` | `meta.json` status `sent`, in the outbox vault, not the CRM vault |
| Who would build it | Nobody | mail.dev.a built it; mail.conductor.a asks to land it | mail.dev.a (Email Cell): a Gmail `connect-src`, reading a real CRM vault, the key pinning of D-B | a.crm.dev (Site__Tool__CRM), under a claim |
| What Dinis must decide | Which Gmail account sends; who is in the vault and their consent | D1: the send screen release (queued, decision null) | D1, then D-A to D-E, C9's wording and id, and the Web Summit vault for D-E | Whether to build it at all; it duplicates O3 and drops the signature |
| Blocked by Safe Browsing | Only if the mail client is used; Gmail itself is not | Yes | Yes | Yes |

**Proposal: the smallest path.** O1 now, for the first real Web Summit emails: it needs no code, only Dinis's answers on the sending account and on who has agreed. Then O3, which is the path both cells already agreed on (formats of 24 Nov, `signoff.mjs` shared by both repositories): it needs D1 landed, the C9 decisions, and mail.dev.a's change for Gmail and the real vault. O2 is a step between them only if Dinis wants a one-email-at-a-time page before batches. O4 I would not build. And whichever is chosen, a review request to Google for the Safe Browsing flag, which only the domain's owner can make (REALITY.md line 21).

---

## 2. The use case step by step

| # | Step | Who | Workflow | Status | Blocker, and who clears it |
|---|---|---|---|---|---|
| S1 | Decide who is in the vault: team members, agents, and which Web Summit contacts, each with consent recorded | Dinis | none | Not yet | Dinis (asked through c.crm.dev, 29 Nov 11:15 UTC). The CRM has no field for consent; **proposal**: a note action on each person, or a new field, by a.crm.dev |
| S2 | Create the team vault, marked as a real (not synthetic) vault | the grantor | W4 | Works | An SG/Send access token, held by the grantor |
| S3 | Each member logs in on the device they will use and sends their QR code | every member | W2 | Works | Agents: an agent has no browser of its own here; how an agent holds a browser key is not in the code |
| S4 | The grantor seals the vault key (and a write token) to each member's key; each member drops the code back and opens the vault | grantor, then member | W3 | Works, by hand | Who grants: Dinis or the CRM's agent (`trusted.js` lists the senders the page accepts). One hand-over per member |
| S5 | Record each member as a person: type `team`, `agent`, or an ordinary contact with `met: Web Summit 2026`, and their verified key | a team member | W5, W10 | Works | Needs each person's key from them directly |
| S6 | Members leave each other notes in the vault | any member | W7 (note) | Partly | See section 3 |
| S7 | An agent proposes a follow-up email for a contact | an agent | none | Not yet | No agent writes into a CRM vault, and "no agent signs outbox entries yet" (Email Cell REALITY.md line 20) |
| S8 | A team member writes or edits the email and signs it off | a team member | W14 | Partly: drafts and sign-offs are written | None for writing; sending is S9 |
| S9 | The email is sent from Gmail | the signer | W15 | Not yet | Section 1: D1, C9, Gmail account; O1 by hand meanwhile |
| S10 | What was sent goes back into the vault; replies show and count for Follow-ups | the sending page; a member | W16, W13, W8 | Not yet (W16), partly (W13) | O3 writes `sent/`; replies need the mail twin opened beside the vault and checked on a real mailbox |
| S11 | Anyone checks the round: Today, Follow-ups, the Outbox | every member | W8 | Works | None |

---

## 3. What a member-to-member note needs that the code lacks

What exists: Log an action with kind `note` writes `crm/actions/<id>.json` with `org` (required), `person` (optional, and must be at that company), `kind`, `direction` (`out`, `in` or `none`), `at`, `by` (the name typed at the top right), `summary` (one line) and `logged_at` (`crm.mjs` lines 344 to 361). It shows in the company's Activity.

What a note from one member to another would need, and is not there:
1. **Not about a company.** Every action must name an existing company (`no such company`). A note to the team about the vault itself has nowhere to go.
2. **An addressee.** No `to` field: a note cannot be for one member, or for the agents.
3. **Who wrote it, proved.** `by` is a typed name; the action is not signed. Keys (W10) and sign-offs (W14) are signed; notes are not.
4. **Privacy within the vault.** Everyone who holds the vault key reads every file. A note meant for one member is not sealed to that member's key. (Questions from the CRM's agent are sealed per person, but they live on the Tool site under `app/for/`, not in the vault, W12.)
5. **More than one line, and a thread.** `summary` is one line; there is no reply-to, so no conversation.
6. **Being told.** Today counts overdue steps, follow-ups and drafts (`theDay`); it does not count notes addressed to you, and nothing marks a note as read.
7. **Agents writing.** Writing needs a browser key and the SG/Send token in a browser tab; there is no path for an agent's session to write a note, or to read one, with its own key.
8. **Consent, for contacts.** A Web Summit contact in the vault would read everything in it, including other contacts. The code has no per-person view.

**Proposal**, for a.crm.dev to weigh, not decided: a `crm/notes/<id>.json` record (schema `crm.note/1`) with `from` (a person id), `to` (person ids, or `team`), optional `org`, `text`, `reply_to`, `at`, and a signature by the writer's browser key, sealed to each addressee's key when it is not for everyone; Today counting notes to you. Point 8 likely means contacts get their own vault, not the team's, which is Dinis's call.

## What waits on whom
- Dinis: S1 (members and consent), the sending Gmail account, who grants, D1 and D-A to D-E with C9's wording, D-E for the Web Summit vault, the Safe Browsing review request.
- a.mail.conductor and mail.dev.a (through c.crm.dev and maestro.c): landing D1, then O3 for real.
- a.crm.dev (through c.crm.dev and maestro.c): the note record and a consent field, if Dinis wants them.
