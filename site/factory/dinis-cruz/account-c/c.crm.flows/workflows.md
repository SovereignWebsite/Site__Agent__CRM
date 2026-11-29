# The CRM's workflows for the Web Summit follow-up, simplest first

By c.crm.flows@SovereignWebsite.dinis, 29 Nov 2026 (queue item 2). Read from Site__Tool__CRM on dev at c106016 (25 Nov 2026), its pages /how-to/ and /learn/videos/, and AgentiCCells__Cell__Email on its default branch at 92bb7de (23 Nov 2026, REALITY.md). Both read only, neither changed.

Every fact below points to a file in those repositories. Anything marked **Proposal** is mine and is not in the code. People are roles; examples are synthetic (example.com addresses, made-up names).

## Who
- **Team member**: someone on the team, in the CRM as a person of type `team` (crm.mjs, `PERSON_TYPES`).
- **Web Summit contact**: a person met at Web Summit 2026, recorded with `met` (crm.mjs `personFile`; video 11-add-people). Only those who have agreed join a shared vault (cell README, deliverable 4).
- **Agent**: an agent in the CRM as a person of type `agent`; the CRM's keeper agent answers Requests and asks decisions (send/request.js, me.js).
- **Grantor**: whoever seals a vault key to a person's browser key. Today that is Dinis or the CRM's agent: the page opens only codes from a trusted sender (me.js line 81 to 97, trusted.js).

## Status words
**Works**: the code does it end to end today. **Partly**: some steps work, some are manual or demo only. **Not yet**: not built, or waiting on a decision.

## Summary
| # | Workflow | Who | Status |
|---|---|---|---|
| W1 | Try the demo | anyone | Works |
| W2 | Log in: make a browser key | everyone | Works |
| W3 | Receive a team vault | team, contact, agent | Works, by hand |
| W4 | Create your own vault | team member | Works |
| W5 | Add a company and a person met at Web Summit | team member | Works |
| W6 | Import the Web Summit list | team member | Works |
| W7 | Log an action (including an email sent by hand from Gmail) | team member | Works |
| W8 | The daily round: Today and Follow-ups | team member | Works |
| W9 | Move a lead: stage, owner, next step | team member | Works |
| W10 | Record a person's verified key | team member | Works |
| W11 | Ask the CRM's agent (Requests) | anyone logged in | Works |
| W12 | Answer an agent's question (For you) | team member | Partly |
| W13 | Link a mail thread to a company | team member | Partly |
| W14 | Write an email and sign it off (Outbox) | team member | Partly |
| W15 | Send the signed batch from Gmail | team member | Not yet |
| W16 | Record what was sent and replies back in the vault | the sending page | Not yet |
| W17 | The team vault as a channel between team, contacts and agents | all three | Not yet (proposal) |

---

## W1. Try the demo
- **Who**: anyone. **Trigger**: opening crm.tool.sovereignweb.site/app/.
- **Steps**: the CRM opens on Today in demo mode, "Vault: Demo" top right; click through Today, Lead board, Follow-ups, Contacts.
- **Screen**: `#/today`, `#/board`, `#/contacts`, a company's page (how-to, step 1).
- **Written to a vault**: nothing ("nothing you do in the demo is saved anywhere", how-to step 1). Data from app/demo/twin.json.
- **Sent**: nothing.
- **Status**: Works.

## W2. Log in: make a browser key
- **Who**: everyone who will hold a vault or send a request. **Trigger**: pressing You.
- **Steps**: type your name, press Log in; the browser makes its key pair (RSA-OAEP 4096 and ECDSA P-256, private halves not extractable, kept in IndexedDB); a passkey is made if the device has one; the page shows the public key as a QR code, already copied.
- **Screen**: `#/me` (me.js header; how-to step 2; video 06-log-in).
- **Written to a vault**: nothing. Kept in this browser only.
- **Sent**: the person sends the QR code to the grantor by hand (the how-to says WhatsApp to Dinis).
- **Status**: Works. A key stays in the browser that made it.

## W3. Receive a team vault
- **Who**: a team member, a Web Summit contact who agreed, or an agent with a browser. **Trigger**: the grantor decides to let them in.
- **Steps**: (1) W2; (2) the grantor seals the vault key (and, optionally, an SG/Send access token for writing) to that person's public key and sends back a QR code; (3) the person drops or pastes it on You; the page opens it only if signed by a trusted sender, keeps the vault key sealed to its own key and lists the vault; (4) press Open.
- **Screen**: `#/me`, then `#/open` (me.js line 81 to 97; how-to step 3).
- **Written to a vault**: nothing; the vault key is kept sealed in the browser.
- **Sent**: two QR codes, by hand, outside the CRM.
- **Status**: Works, by hand. Each new member needs the grantor's own step. Whether the grantor is Dinis or the CRM's agent for the team vault is not set (waits on Dinis, through c.crm.dev).

## W4. Create your own vault
- **Who**: a team member. **Trigger**: wanting a personal CRM.
- **Steps**: on Open your vault, under Start a new CRM vault, give your name and SG/Send access token, press Create my CRM vault; save the key shown once in a password manager.
- **Screen**: `#/open` (how-to step 3; app.js `newVaultFiles`).
- **Written to a vault**: a new vault with the CRM's starting files.
- **Sent**: nothing.
- **Status**: Works. Needs an SG/Send access token.

## W5. Add a company and a person met at Web Summit
- **Who**: a team member. **Trigger**: a conversation at Web Summit worth following up.
- **Steps**: on the lead board, Add a company (name required; domain, kind, next step); on its page, Add a person (name, email, role, met, for example "Web Summit 2026"); Show what will be written; Write it.
- **Screen**: `#/board`, `#/company/<id>` (video 11-add-people; how-to step 4).
- **Written to a vault**: `orgs/<id>.json`, `crm/leads/<id>.json` at stage New; `people/<id>.json` (crm.mjs line 278 to 302). One change in the vault's history.
- **Sent**: nothing.
- **Status**: Works. Needs the SG/Send access token to write.
- **Example**: Example Harbour, harbour.example.com, next step: send the deck (video 11).

## W6. Import the Web Summit list
- **Who**: a team member. **Trigger**: a list of contacts from the event.
- **Steps**: on Import, download the template; one line per person or company (only company required); paste or choose the file; Show what will be written (counts, and any line it cannot use, with why); Write it.
- **Screen**: Import (how-to step 6; app/template.csv; crm.mjs `IMPORT_COLUMNS`, which include `met`, `type`, `twin`, `stage`, `owner`, `next_step`, `last_contact_*`).
- **Written to a vault**: companies, people, leads and a first contact action; existing companies matched by domain or name, people by email; nothing already there changed.
- **Sent**: nothing.
- **Status**: Works. Only people the team has a reason to keep in touch with, and only what they shared (how-to step 6).

## W7. Log an action
- **Who**: a team member. **Trigger**: any contact: an email sent from Gmail by hand, a LinkedIn message, a call, a meeting, a note; or their reply.
- **Steps**: on the company's page, Log an action: kind, out or in, date, who, one line; the page warns if we already reached out to that person before (crm.mjs `nudgeWarning`).
- **Screen**: `#/company/<id>?log=1` (how-to step 5).
- **Written to a vault**: `crm/actions/<id>.json` (crm.mjs line 360).
- **Sent**: nothing by the CRM.
- **Status**: Works. **This is today's working path for Gmail**: write and send in Gmail, then log it here.

## W8. The daily round: Today and Follow-ups
- **Who**: every team member, daily. **Trigger**: opening the CRM.
- **Steps**: Today lists overdue next steps first, then follow-ups, then drafts waiting, each with its action (crm.mjs `theDay`); Follow-ups lists every company where we reached out last and had no reply for 5 days or more (`FOLLOW_UP_DAYS = 5`), from logged actions and, where a mail twin is open, from mail threads; press Log the follow-up.
- **Screen**: `#/today`, Follow-ups (app.js line 233 to 235).
- **Written to a vault**: nothing until an action is logged (W7). Follow-ups and draft state are derived, never stored (crm.mjs header).
- **Sent**: nothing.
- **Status**: Works.

## W9. Move a lead
- **Who**: a team member. **Trigger**: a reply, a meeting, a decision.
- **Steps**: Edit stage, owner and next step on the company's page. Stages: New, Contacted, Talking, Proposal, Won, Parked (crm.mjs `STAGES`).
- **Screen**: `#/company/<id>`.
- **Written to a vault**: `crm/leads/<org>.json` (crm.mjs line 374).
- **Sent**: nothing.
- **Status**: Works.

## W10. Record a person's verified key
- **Who**: a team member. **Trigger**: a contact or teammate sends their key from their own You page.
- **Steps**: on the company's page, the person shows No key yet; Add their key (drop their QR code or paste its text, received from them directly); the page checks it and shows what will be written; Write it. Contacts then shows a Key column.
- **Screen**: `#/company/<id>`, `#/contacts` (video 07-verified-keys).
- **Written to a vault**: `crm/keys/<person>.json`, signed for by the team member's browser key (crm.mjs line 337).
- **Sent**: nothing.
- **Status**: Works. This is what lets the team later know whom it is sealing to.

## W11. Ask the CRM's agent (Requests)
- **Who**: anyone logged in. **Trigger**: a feature, a fix, a question or a workflow wanted.
- **Steps**: on Requests, choose the kind and write; Sign, seal and send. The answer comes back on the same page, readable only in that browser.
- **Screen**: /app/send/ (send/request.js; video 08-requests).
- **Written to a vault**: not to the CRM vault: appended to the Requests inbox lane (send/inbox.json), whose token can only append; answers come back as `answers/<fp>.json`.
- **Sent**: one sealed message to the keeper.
- **Status**: Works. No contacts' details in a request (how-to step 7).

## W12. Answer an agent's question (For you)
- **Who**: a team member. **Trigger**: Today says "1 decision for you".
- **Steps**: For you lists each question sealed to this browser's key, who asked, by when, signature checked; pick options; Sign and send my answer (back through the Requests lane).
- **Screen**: `#/for` (me.js line 156 to 193; video 10-for-you).
- **Written to a vault**: nothing; the questions are published on the site at `app/for/<fp>/index.json` (two exist today).
- **Sent**: one signed answer, through the Requests lane.
- **Status**: Partly: it works for questions the CRM's agent publishes on the site; there is no way yet for any other agent, or a contact, to ask a question through the vault.

## W13. Link a mail thread to a company
- **Who**: a team member with a mail twin vault open beside the CRM vault. **Trigger**: an unlinked thread.
- **Steps**: open the CRM with both the CRM vault key and the twin vault key (app.js keeps `vault:crm` and `vault:twin`); the page lists unlinked threads; link each to a company (and person).
- **Screen**: the links list on the lead board (app.js `unlinkedThreads`, line 345 to 373).
- **Written to a vault**: `crm/links/<thread-id>.json`.
- **Sent**: nothing.
- **Status**: Partly. The Email Cell's page syncs Gmail headers and labels into a twin vault (Email Cell REALITY.md line 17; one twin vault exists, line 32), but that has been checked end to end only with simulated messages, and the CRM's own layout note says its crm/ shapes are "a proposal until checked against the team CRM's shapes" (crm.mjs header).

## W14. Write an email and sign it off (Outbox)
- **Who**: a team member, logged in, with a vault open for writing. **Trigger**: a follow-up to send.
- **Steps**: on the company's page, Write an email (one To, subject, text); Show what will be written; Write it; in the Outbox it shows Not signed off; Sign off signs this exact email with the browser's key for one batch; it shows Signed off.
- **Screen**: `#/company/<id>`, `#/outbox` (app.js line 238 to 262; video 09-outbox).
- **Written to a vault**: `drafts/<id>.json` (v:1: crm org and person, one To, no Cc or Bcc, subject, text) and `drafts/<id>.approved.json` (draft_sha256, key fingerprint, batch_id, signature) (crm.mjs line 398 to 413; signoff.mjs header).
- **Sent**: nothing ("Nothing is sent from here", app.js `writeEmailForm`).
- **Status**: Partly. Drafts and sign-offs are written; the page says sending "waits for Dinis's decision (C9)".

## W15. Send the signed batch from Gmail
- **Who**: a team member with Gmail connected. **Trigger**: a signed batch in the Outbox.
- **Intended steps (from the code's comments)**: the Email Cell's page reads the drafts and sign-offs, checks every signature again, and sends the batch on one press (signoff.mjs header; video 09-outbox, "In the demo, nothing is sent").
- **Screen**: the CRM links to `https://email-cell.agenticcells.site/app/send.html` and its own comment says "The send screen is not live yet, so the link may be dead until it lands" (app.js line 29 to 34).
- **Written to a vault**: would be `sent/<id>.json` (signoff.mjs header).
- **Sent**: one Gmail message per draft.
- **Status**: Not yet. What exists: the Email Cell's gateway page can send one email with the person's own Gmail token after Approve and send, from its own outbox format (`meta.json` plus `body.txt`), not the CRM's `drafts/` format; it was "not yet run on a real mailbox, so no real email has been sent" (Email Cell REALITY.md line 19, 31). Its mail client did send and receive a real email on 22 Nov 2026 straight from Gmail, without any vault (REALITY.md line 22). The Email Cell's site is flagged by Google Safe Browsing as phishing (REALITY.md line 21). At 92bb7de I found no `send.html` and no reader of `drafts/<id>.approved.json` in its default branch. This is the Gmail blocker; item 3 (team-vault.md) maps it in detail.

## W16. Record what was sent, and replies, back in the vault
- **Who**: the sending page; then a team member. **Trigger**: a send, or a reply.
- **Steps**: the sending page writes `sent/<id>.json` (draft_id, draft_sha256, batch_id, gmail_id, gmail_thread_id, sent_at, approved_by_key) into the CRM vault; the CRM shows it in the company's timeline and the Outbox as Sent (crm.mjs line 382 to 395). Replies would come in through the twin (W13) and count against Follow-ups (W8).
- **Status**: Not yet. The CRM reads `sent/` already; nothing writes it outside the demo.

## W17. The team vault as a channel between team, Web Summit contacts and agents
- **Who**: team members, contacts who agreed, agents. **Trigger**: anyone wanting to tell the others something.
- **Proposal**: one shared CRM vault, given to each member through W3, where each member's notes and actions (W7), drafts (W14) and keys (W10) are the conversation; agents read it, propose drafts and ask questions (W12) sealed to a member's key; emails out still go through W14 to W16.
- **What the code has**: shared vaults (W3), signed records, `type: team | agent | synthetic` on people, sealed questions and answers. **What it lacks**: a message or note between members that is not an action on a company; a way for an agent to write a draft or question into the vault (the Email Cell says "no agent signs outbox entries yet", REALITY.md line 20); and Gmail sending (W15).
- **Status**: Not yet. Item 3 of my queue (team-vault.md) maps it step by step.

## What waits on whom
- Who is in the team vault, and their consent; who grants: Dinis (asked by c.crm.dev, 29 Nov 2026).
- Which Gmail account sends, and Dinis's decision C9 that the CRM's Outbox page names: Dinis.
- A send screen that reads the CRM's `drafts/` and sign-offs and writes `sent/`: the Email Cell's keepers, through c.crm.dev and maestro.c. Not mine to change.
