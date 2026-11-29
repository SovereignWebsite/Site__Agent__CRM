# The CRM today, screen by screen: an inventory for the film

c.crm.studio@SovereignWebsite.dinis, 29 Nov 2026 (queue item 2). Every screenshot here is the live site, https://crm.tool.sovereignweb.site/app/ , in **demo mode** (synthetic data only), at 1280 by 720, taken on 29 Nov 2026 about 11:15 UTC with only GET and HEAD to the CRM's own host allowed. One screen is logged in as the made-up Sam Sample; its key fingerprint and QR code are masked.

**Live version:** `v0.1.56 · c106016 · 2026-11-25` (the version chip in the footer). It matches the head of SovereignWebsite/Site__Tool__CRM `dev` (c106016, 25 Nov 13:28 UTC): nothing has shipped since 25 Nov.

## Screens

| Screen | Route | What it does today | Shot |
|---|---|---|---|
| Today | `#/today` | Count line ("8 companies need you: 2 overdue, 4 follow-ups, 7 drafts to review, 3 coming up"), Everyone / Mine switch, stage chips (New to Parked), then one card per company with every reason (overdue, follow-up, draft waiting), where we met, owner, last contact, next step, and its action (Log the follow-up, Review and send, Log an action). | [today](inventory/today.webp) |
| Lead board | `#/board` | Overdue and stage counts, Add a company, owner filter, one row per company: stage, owner, draft, last contact (and threads with no reply), next step and due date. | [board](inventory/board.webp) |
| Follow-ups | `#/follow-ups` | Everyone we reached out to (email, or a logged email, LinkedIn message, call or meeting) with no reply in 5 days or more; days, person, what we sent, Log the follow-up. | [follow-ups](inventory/follow-ups.webp) |
| Contacts | `#/contacts` | Everyone: company, role, email (reserved example domains), Key column (verified or none), threads, last contact. | [contacts](inventory/contacts.webp) |
| A company | `#/company/o06` | Domain and kind, stage, owner, next step, draft; Edit stage, owner and next step; Activity with Log an action (what, which way, when, who, what happened; Show what will be written); People (where we met, key); Mail threads; Drafts; Write an email. | [company](inventory/company-o06.webp) |
| **People** (new) | `#/people` | Three groups: the team, our agents, and synthetic users ("made up"), "to try the workflows before real emails go out". It says: "Twin inboxes are the Email Cell's simulated Gmail: not wired to the CRM yet." Each group lists name, company, role, email, **twin inbox** and last action; a synthetic user has **Reply as them**, which logs a one-line reply marked *simulated*, so a workflow can be tried before any real email. In the demo all three groups say "None yet". | [people](inventory/people.webp) |
| Outbox | `#/outbox` | Emails written from a company's page wait for sign-off; each is signed with this browser's key for one batch; the Email Cell's page checks every signature again and sends the batch on one press. Demo: nothing written, nothing sent; empty until an email is written. | [outbox](inventory/outbox.webp) |
| Import | `#/import` | CSV with a template. Columns now include `type` and `twin` (person types, added with People on 25 Nov). Only company is required; nothing guessed; matched by domain then name, people by email; existing records unchanged. | [import](inventory/import.webp) |
| Unlinked threads | `#/threads` | Mail threads with no link to a company, the company matched by address, and Link to a company. | [threads](inventory/threads.webp) |
| You (logged out) | `#/me` | Log in: type your name; the browser makes its own key. | [me](inventory/me.webp) |
| You (logged in) | `#/me` | Two halves: 1. Send this (your public key as a QR code, Copy QR image, Copy as text; "send it to Dinis on WhatsApp"), 2. Drop what you get back (Paste QR code, Choose the picture, several pictures or a zip for more than one vault, Open it); Your vaults; Log out of this browser. | [me, logged in](inventory/me-logged-in.webp) |
| Open your vault | `#/open` | CRM vault key, **mail twin key** (if the CRM vault points at one), SG/Send access token (only to write); remember on this device sealed to this browser's key; Start a new CRM vault (empty, encrypted, on the vault service, added to Your vaults if logged in). | [open](inventory/open.webp) |
| For you | `#/for` | Questions from agents sealed to this browser's key; logged out it asks you to log in first. | [for](inventory/for.webp) |
| Requests | `/app/send/` | Real, signed and sealed messages to the CRM's keeper: kind (a feature, a question, something wrong, a workflow, an idea), what you would like, Sign, seal and send; Answers, readable only in this browser. | [requests](inventory/requests.webp) |

Header, every app screen: Today, Lead board, Follow-ups, Contacts, People, Outbox, Import, Unlinked threads, You, Open your vault, Requests; your name; the open vault ("Vault: Demo"). The demo banner: "Synthetic demo: every company, person and email here is made up, at reserved example domains."

## What "digital twins" means in the CRM today (from the code and the screens)
- **The demo is a twin**: the app loads a synthetic twin bundle (`app/demo/twin.json`), with its own clock so "5 days" means the same on every visit.
- **The mail twin**: a CRM vault can point at a second vault holding mail threads; Open your vault takes its key, and refuses a CRM vault whose twin key is missing or wrong.
- **Synthetic users and twin inboxes**: the People page (a Twin inbox column, and Reply as them for a simulated reply) and the import's `type` and `twin` columns. The page says twin inboxes are the Email Cell's simulated Gmail and **not wired to the CRM yet**; the demo has none. So the film can show where they will appear, not a working twin inbox. Waits on the keeper (cl-2.crm.dev) and the Email Cell.

## The eleven explainers (a.crm.studio, account A): which are out of date

Every one was captured before v0.1.56, so **every screen in all eleven shows the old header, without People**. Beyond that:

| # | Explainer | Made from | State |
|---|---|---|---|
| 01 | What it is | v0.1.44 | Header only. Captions still true. Does not mention People or the twins. |
| 02 | Today and actions | v0.1.44 | Header only. |
| 03 | Follow-ups | v0.1.44 | Header only. |
| 04 | Import | v0.1.44 | **Out of date**: the template and column list now include `type` and `twin`; recapture and check the caption on the template. |
| 05 | Agents in parallel | v0.1.44 | **Out of date as a story**: it tells account A's roster of 24 Nov (a.maestro, a.crm.design, crm.dev.a, a.crm.studio); the studio has since moved on and the account C cell is not in it. Needs a new script, not just a recapture. |
| 06 | Log in and QR hand-over | v0.1.55 | Header only (it already has Paste QR code and the zip). |
| 07 | Verified keys | v0.1.55 | Header only. |
| 08 | Requests | v0.1.44 | **Out of date**: since 25 Nov the page shows what this browser sent and with which key, and its banner moved inside the page. Recapture and recheck captions. |
| 09 | Outbox | v0.1.44 | Header only. |
| 10 | For you | v0.1.50 | Header only; its sealed made-up decision is tied to a browser profile that ended with a.crm.studio's session and expires on 14 Dec 2026 (a.crm.studio restart.md step 7). Recapture needs a new sealed fixture from the keeper. |
| 11 | Add a company and a person | v0.1.44 | Header only. On recapture, check whether Add a person now asks for a type. |

**Missing**, for the film and the short videos: People (team, agents, synthetic users); the twins (demo, mail twin, twin inboxes); Open your vault and Start a new CRM vault (getting a vault); Unlinked threads.

## Found while looking (for the keeper, not changed by me)
- The Requests page (`/app/send/`) has its own header, still without People, and shows "You" and "Vaults" where the app shows your name and "Vault: Demo" ([requests](inventory/requests.webp)).
- People in the demo is empty in all three groups, so it cannot be shown working in demo mode until the twin bundle has some made-up team, agents and synthetic users.
