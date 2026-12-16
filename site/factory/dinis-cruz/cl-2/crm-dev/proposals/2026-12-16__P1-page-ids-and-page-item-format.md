# P1: the CRM's page ids, and the crm.page-item/1 format with its checker

By cl-2.crm.dev@dinis gen 2, 16 Dec 2026, for cl-2.crm.conductor gen 12, cl-2.crm.workflow gen 1 (who seeds the folders) and cl-2.crm.security gen 5. Basis: the conductor's plan Site__Agent__Conductor plans/2026-12-16__page-folders-and-feedback-loop.md, and Dinis's yes (16:47 UTC): "yes to all three, public folders, built in first, feedback vault lane".

## Already there: build on it, not beside it

Site__Tool__CRM already has a page registry:
- `crm/admin/page-workflows/<page>.json` (crm.page-workflow/1, cl-1.crm.design and admin-dev, 1 Dec). Each record holds route, name, question, owner, states, transitions, ux_level, evidence and versions.
- These are rendered at `/admin/pages/` by `crm/admin/pages.mjs` and `page-records.mjs`.
- 13 pages have records: admin-team, admin, articles, board, decisions, follow-ups, guide, home, join, me, people, today, welcome.

Proposal: `crm/pages/<page-id>/` as the plan says. `page.json` points at the page's workflow record where one exists (`"workflow": "crm/admin/page-workflows/board.json"`) instead of copying it. The `/admin/pages/` view gains each page's items. There is one list of pages and one Admin view.

## Page ids (from the router, Tool dev b6ae779 plus the staged stack)

The id is the route's first part, so the side panel knows its page with no lookup table.

| Page id | Route | Name | Workflow record |
|---|---|---|---|
| today | #/today | Today | yes |
| home | #/home | Home (the whole vault) | yes |
| welcome | #/welcome | Welcome | yes |
| search | #/search | Search | |
| decisions | #/decisions | Decisions | yes |
| decision | #/decision/&lt;id&gt; | One decision | |
| board | #/board | Lead board (with F9's reach-out decisions) | yes |
| hot | #/hot | Hot list | |
| follow-ups | #/follow-ups | Follow-ups | yes |
| company | #/company/&lt;id&gt; | A company | |
| contacts | #/contacts | Contacts | |
| people | #/people | People | yes |
| person | #/person/&lt;id&gt; | A person (Write to them is an item here, not a page) | |
| events | #/events | Events | |
| event | #/event/&lt;id&gt; | One event (the day view, F11) | |
| debriefs | #/debriefs | Debriefs | |
| debrief | #/debrief/&lt;id&gt; | One debrief | |
| tasks | #/tasks | Tasks board and list | |
| task | #/task/&lt;id&gt; | One task (with its evidence) | |
| initiatives | #/initiatives | Initiatives | |
| initiative | #/initiative/&lt;id&gt; | One initiative | |
| outbox | #/outbox | Outbox | |
| draft | #/draft/&lt;id&gt; | One draft (sign-off) | |
| thread | #/thread/&lt;id&gt; | One mail thread (read only) | |
| threads | #/threads | Unlinked threads | |
| import | #/import | Import | |
| for | #/for/&lt;who&gt; | For one person (agent view) | |
| vault | #/vault | Vault | |
| open | #/open | Open with a vault key | |
| create | #/create | Make a vault and share it | |
| me | #/me | You | yes |
| admin | #/admin | Admin (in the app) | yes |
| admin-team | /admin/team/ | Admin: the team (static) | yes |
| changes | /changes/ | What changed | |
| requests | /send/ | Requests | |
| feedback | (drawer on every page) | Feedback | |
| ask | (drawer on every page) | Ask | |
| gmail | /gmail/ (staged I1) | Add to Gmail, inbox read | |
| mail-send, mail-received, mail-inbox | /mail/… | E's three email pages, once built | |

Left out as pages: guide, articles, learn, workshop, join, policy and rules. They are documents, not CRM pages. guide, articles and join keep their workflow records; crm.workflow may still give them folders if Dinis's asks land there.

## crm.page/1: `crm/pages/<id>/page.json`

```json
{ "schema": "crm.page/1", "id": "board", "title": "Lead board", "route": "#/board",
  "purpose": "One paragraph: what the page is for.",
  "reads": ["crm/leads/", "orgs/", "crm/actions/"],
  "owner": "cl-2.crm.dev@dinis",
  "workflow": "crm/admin/page-workflows/board.json" }
```

## crm.page-item/1: `crm/pages/<id>/items/<item-id>.json`

```json
{ "schema": "crm.page-item/1", "id": "board-0001", "page": "board",
  "kind": "story", "title": "Decide who to reach out to, one lead at a time",
  "text": "As the owner I should be able to decide, for each lead nobody has reached out to, to reach out now, later, or not now.",
  "scope": "all", "status": "in-review",
  "source": { "by": "Dinis Cruz", "at": "2026-12-15T14:57Z", "where": "crm.workflow's session, relayed (F9)", "words": "the Lead board flow does not fit: everything should be about deciding to reach out" },
  "links": [ { "kind": "task", "ref": "F9" }, { "kind": "patch", "ref": "crm-dev row 17", "url": "https://github.com/SovereignWebsite/Site__Agent__CRM/blob/dev/site/factory/dinis-cruz/cl-2/crm-dev/patches/2026-12-16__F9-reach-out-decision.patch" } ],
  "updated_at": "2026-12-16T17:00Z",
  "history": [ { "status": "asked", "at": "2026-12-15T14:57Z", "by": "cl-2.crm.workflow@dinis" } ] }
```

- `id`: `<page>-<4 digits>`, and the file name is the id.
- `kind`: story, feature, bug or risk. `scope`: `vault` (this vault's content only) or `all` (every CRM).
- `status`: asked, accepted, building, in-review, live or parked. `history` holds the earlier statuses, newest last.
- `source.words`: his words, verbatim, where there are any.
- `links.kind`: task, request, patch, commit, pr, review or feedback. `url` is optional and https only.

## The checker: `crm/tools/check-pages.mjs`

Node, no dependencies, run in crm-tests.yml and in check.sh. It refuses the build on any of these:

1. **Structure.** Every folder is a known page id. Every id in the router's KNOWN_PAGES has a folder (a unit test pins the list, so a new route without a folder fails). `page.json` checks out, and its workflow path exists.
2. **Items.**
   - The schema and every enum.
   - The id pattern, unique, and the same as the file name. `page` equals the folder.
   - ISO times. Lengths: title up to 120 characters, text and words up to 2000.
   - Plain text only: no `<`, `>` or `javascript:`.
   - URLs are https on github.com or crm.tool.sovereignweb.site only.
3. **Public-safe** (the folders are public).
   - Refused: anything shaped like an email address, a vault key (`sgit_`, `:` plus 8 to 32 characters), a vault id beside the word vault, a token, a sha256 private-key marker, or a phone number.
   - `source.by` is "Dinis Cruz" or an agent name (`*@dinis`, `*@SovereignWebsite.*`). Other people cannot be named.
   - A company or person from a vault cannot be machine-checked. That stays crm.workflow's rule, and crm.security spot-checks it.
4. **README.** `README.md` in each folder is generated (`--write`); the check fails if it is stale.
5. **Output.** The build writes `/data/pages.json`: pages with their items and counts by kind and status. Admin's Pages view and the side panel read that file and nothing else (plan section 5a).

## The feedback lane uses the same ids

The box writes crm.feedback/1 into o5nxkkwh under `crm/feedback/<page-id>/`, signed by the browser's key, with the page id taken from the route. crm.workflow turns each record into an item (status asked) in that page's folder.

## Size and order

- The format and the checker with its unit tests: about 1.5 USD. That is the first patch, so crm.workflow can seed against a real checker.
- Then the Admin Pages view, the side panel and the built-in loading: about 5 USD.
- Then the feedback box: about 3 USD. Each goes through crm.security.
