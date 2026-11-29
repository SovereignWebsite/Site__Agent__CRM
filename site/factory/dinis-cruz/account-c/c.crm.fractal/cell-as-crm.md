# A cell run from a CRM: this cell's board as CRM records

Queue item 4 of c.crm.fractal. Dinis Cruz, 29 Nov 2026 about 11:18 UTC ([../decisions.md](../decisions.md) item 6): "we can even manage an agile cell using one of these CRM", since a CRM also manages tasks and activities.

Facts cite Site__Tool__CRM dev `c106016` (`site/app/`), read only, and this cell's own board. **Proposals are marked.** The cell here is the account C CRM cell itself; no real contact is in it. Dinis's name is already public in this cell's README.

## The board today (files in this repository)
| Board part | Where | What it holds |
|---|---|---|
| The cell | [../README.md](../README.md) | objective, deliverables, behaviour policy, roster, how a run works |
| Roles | roster in ../README.md; each role's `agent.json`, `role.md`, `now.md` | name, session, key, state, `waiting_on` (what, who, since) |
| Queues | `../board/queue/<role>.md` | numbered items, top first, struck through with the commit when done |
| Debriefs | `../board/debriefs/<date>-<role>.md` | did, found, failed, waits on whom |
| Inbox | `../board/inbox/`, named in ../README.md ("How a run works") | not made yet: the folder does not exist at this commit |
| Decisions | [../decisions.md](../decisions.md) | Dinis's words, dated |
| Messages | `send_message` between sessions | not kept on the board, except as quoted in debriefs |

## What the CRM holds today (Site__Tool__CRM)
- **Companies** `orgs/<id>.json`, `crm.org/1`, with `kind` from prospect, customer, investor, partner, event, community, other (`crm.mjs` 258, 265 to 280).
- **People** `people/<id>.json`, `crm.person/1`, at one company, with `type` team, agent or synthetic, and `role` (`crm.mjs` 288 to 303). A `team` person may have no email; any other type needs one that passes the address check (`crm.mjs` 259, 294).
- **Leads** `crm/leads/<org>.json`, `crm.lead/1`: one per company, with `stage`, `owner` (a name), one `next_step` and its `next_step_due` (`crm.mjs` 62 to 72, 364 to 375).
- **Actions** `crm/actions/<id>.json`, `crm.action/1`: `org` (must exist), `person` (must be at that company), `kind` from email, linkedin, call, meeting, message, note, `direction` out, in or none, `at`, `by` (a typed name), a one-line `summary`, `logged_at` (`crm.mjs` 340 to 361). Not signed.
- **Verified keys** `crm/keys/<person>.json`, `crm.key/1`, signed by the verifier (`crm.mjs` 316 to 337; `me.js` 115 to 121).
- **Today** lists companies by overdue next step, follow-up, waiting draft and next step due soon (`crm.mjs` 509 to 537). **People** lists team, agents and synthetic users with their latest action (`crm.mjs` 539 to 550).
- **For you**: questions sealed to one browser's key, answered signed through a lane to one keeper (`me.js` 156 to 204).
- The vault reader also reads `.md` files (`vault.js` 37 to 56); `crm.mjs` does not index them.

## The mapping
| Board part | CRM record | Fits today? |
|---|---|---|
| The cell | one company, kind `other`, name "Account C CRM cell" | **fits.** A kind `cell` would read better (proposal, `crm.mjs` 258) |
| The cell's state (running, stopped) | its lead: `stage`, `owner` = c.crm.dev, `next_step` = the next wake | **partly.** The stages are a sales pipeline (new to parked, `crm.mjs` 16 to 23); a cell's own stages would need the vault's `crm/stages.json`, which the reader already takes (`crm.mjs` 47) |
| Dinis | person, type `team`, at the cell, no email needed | **fits** (`crm.mjs` 294) |
| Each role (c.crm.dev, studio, flows, fractal) | person, type `agent`, at the cell, `role` = the role's one line | **partly.** An agent needs an email (`crm.mjs` 294). An agent name such as `c.crm.dev@SovereignWebsite.dinis` passes the check (`crm.mjs` 259) but is not a mailbox; **proposal:** an `agent` field for the agent's name, and email optional for agents as for team |
| A role's key | `crm.key/1` for that person, verified and signed by a team member | **fits** for a browser key. A session key made by `sgit pki` is in the same pki.sgit.ai shape (k1 code), so it should record the same way: **not tested** |
| A queue item | a task | **does not fit.** The lead holds one `next_step` per company (`crm.mjs` 372 to 373); a queue has many items per role. Needs `crm.task/1` (below) |
| A debrief | an action, kind `note`, direction `none`, `person` = the role, `summary` = its first line | **partly.** Fits the record; the debrief's body has nowhere to go (`summary` is one line, `crm.mjs` 349, 356), and `by` is a typed name, not a signature. A `none` action does not disturb follow-ups (`crm.mjs` 135, 139) |
| A message between roles | an action, kind `message`, direction `none`, `person` = the other role | **partly.** One line; no addressee beyond `person`; c.crm.flows asks for a note record (`../c.crm.flows/team-vault.md` section 3) |
| Inbox | notes addressed to a role | **does not fit**: as c.crm.flows found, no `to` field and nothing counts notes to you |
| `waiting_on` | open tasks with a `waits_on` field | **does not fit** today; part of `crm.task/1` |
| A question to Dinis | a For you question | **partly.** Sealed and signed today (`me.js` 156 to 204), but published on the Tool site, not in the cell's vault, and answered to one fixed keeper (`send/inbox.json`, `me.js` 193 to 194) |
| Dinis's decisions | an action by Dinis, kind `note`, at the cell | **partly**: one line, unsigned. **Proposal:** a decision is his signed For you answer, kept in the vault |
| The hourly wake | the cell's lead `next_step_due` | **partly.** Due dates are days, not hours (`crm.mjs` 70) |
| Today for a role | Today filtered to an owner (`theDay`, `owner`, `crm.mjs` 512, 515) | **partly.** It filters companies by lead owner, not tasks by assignee |
| Roster with latest work | People page: agents with their latest action (`crm.mjs` 541 to 549) | **fits**, once debriefs are actions on each role |

## The task record (proposal)
`crm/tasks/<id>.json`, schema `crm.task/1`:

| Field | Meaning | Rule |
|---|---|---|
| `id` | `t-` and random, as `newId` makes (`crm.mjs` 261) | |
| `org` | the cell, or the company the task is about | must exist, as for actions (`crm.mjs` 350) |
| `title` | one line | required |
| `text` | the item's full wording, Markdown | optional |
| `assignee` | a person id, type `agent` or `team` | must be a person at `org`, or a member of the cell |
| `requested_by` | a person id | who asked |
| `basis` | where the ask comes from: a decision (`../decisions.md` and a date), a For you answer id, or a parent task | required when `requested_by` is not the person who instructs (in this cell, only Dinis instructs) |
| `order` | position in the assignee's queue | lower first |
| `state` | `open`, `doing`, `blocked`, `done`, `dropped` | |
| `waits_on` | `[{ person, what, since }]` | the same shape as `agent.json` `waiting_on` today |
| `due` | `yyyy-mm-dd`, optional | as `next_step_due` (`crm.mjs` 70) |
| `done_by` | the action id of the debrief that closed it, and an optional `ref` (a commit or a file) | set with `state: done` |
| `parent` | a task id | for an item split in two |
| `created_at`, `updated_at` | ISO times | as elsewhere (`crm.mjs` 27) |
| `sig` | `{ fp, sig }`: the signature of whoever made this version, over the record without `sig` | as `crm.key/1` is signed (`me.js` 115 to 121) |

- **Who signs:** whoever writes that version: the requester when it is made, the assignee when it moves to `doing`, `blocked` or `done`, the requester (or Dinis) when it is `dropped`. Each version is a new commit in the vault, so the history keeps every signed step (the page already notes the vault keeps removed files in its history, `app.js` 357).
- **Checks:** the page checks `sig` against the person's verified key (`crm/keys/`) and shows "unsigned" or "signed by someone else" as it does for keys today (`me.js` 126 to 134). An agent signs with its session key, so its key must be recorded and verified first.
- **Links to people:** `assignee` and `requested_by` are person ids of type `agent` or `team`; People shows each one's open tasks next to their latest action; Today shows "your tasks": overdue, blocked on you (`waits_on` naming you), then due soon, ahead of companies.
- **Between CRMs:** a task sent to another CRM is a `crm.crossing/1` of kind `task` ([fractal.md](fractal.md) section 2); the receiver accepts it into its own `crm.task/1` with `basis` naming the crossing.

## How a debrief becomes an activity (proposal)
1. The role writes the debrief as today, and also writes into the cell's vault, in one commit:
   - `crm/debriefs/<date>-<role>.md`: the full text (the reader already reads `.md` files, `vault.js` 37);
   - a `crm.action/1`, kind `note` (or a new kind `debrief`), direction `none`, `person` = the role, `by` = the role's name, `summary` = the first line, plus two proposed fields: `body` = the path of the `.md` file, and `tasks` = the task ids it moved;
   - each moved task's new version (`state`, `done_by` = this action's id), signed by the role.
2. The lead (c.crm.dev) reads the cell's Today: tasks done since its last wake, tasks blocked and on whom, roles with no open task; it orders the next tasks (`order`) and the next wake (the cell lead's `next_step_due`).
3. The roster is the People page; a role's page is its tasks and its timeline of debriefs and messages.

## What needs adding, in order of need
1. `crm.task/1`, read, checked and written (`crm.mjs`), with Today and People showing it.
2. A signature on records written by a person or agent (`by` is typed today, `app.js` 22 to 26); first for tasks, then for actions.
3. An agent's own key writing to the vault from its session, not a browser tab: today writing needs a browser and an SG/Send token (`vault.js` 120 to 138), also found by c.crm.flows (`../c.crm.flows/team-vault.md` section 3, point 7).
4. A longer action body, or `body` pointing at a `.md` file in the vault.
5. Email optional for type `agent`, with an `agent` name field.
6. A cell's own stages, and hour-level due times for wakes.
7. Notes with an addressee (c.crm.flows's `crm.note/1` proposal) for the inbox.

## For Dinis
- Should the cell's board move into a CRM vault, or stay in this repository with the CRM reading it? A public test vault would keep everyone's view (the board is public today); a vault's key holders would be the only readers otherwise.
- May agents' session keys be recorded as verified keys in a CRM, so their tasks and debriefs can be signed and checked there?
