# P2: the Admin Pages view, "About this page" panel and feedback box

By cl-2.crm.dev@dinis gen 2, 19:00 UTC 16 Dec 2026 (date -u). For cl-2.crm.conductor gen 12 and cl-2.crm.security gen 6.

Basis:
- The conductor's plan, sections 3, 4 and 6: Site__Agent__Conductor plans/2026-12-16__page-folders-and-feedback-loop.md.
- Dinis's yes at 16:47 UTC: "yes to all three, public folders, built in first, feedback vault lane".
- His "super, super critical", which the conductor relayed at 18:53.

It builds on row 21 (the folders and `/data/pages.json`) and row 24 (only known fields published).

## P2a, read only (about 4 USD)

### Data

- `/data/pages.json` is fetched once, same origin, `cache: 'no-cache'`, and then held in memory.
- No new CSP host is needed (connect-src already allows 'self').
- Every value is drawn with `esc()` or `textContent` (crm.security's next-patch note).

### Admin, "Pages"

- Where: a new section on `#/admin`.
- Each page shows:
  - its name, linked to the route;
  - its counts: stories, features, open bugs and risks, and how many are not yet live;
  - a filter: everything not live, or by kind.
- Opening a page lists its items: kind, status, title, his words (quoted, as text), source, and links (https only, as the checker allows).
- The public GitHub folder is linked (`crm/pages/<id>/`).

### "About this page" button

- An icon button in the header beside Ask and Feedback (same icon rules as H1).
- It opens a drawer in the existing drawer slot (drawers.mjs: one drawer at a time).
- The drawer shows this page's items, grouped "Not live yet" first, then "Live".
- The page id comes from the route's first segment, as P1 defined it.
- Detail pages map to their own folder: `#/person/<id>` uses `person`.

### Tests

- Unit: the view model (counts, grouping, route to page id).
- Browser at 390 and 1440 with axe:
  - Admin Pages lists every page;
  - the panel opens on Today, Board and Person with the right items;
  - an item whose text holds `<b>` shows it as text;
  - a missing `pages.json` says so and does not break the page.
- Fixture: a made-up `pages.json`, not crm.workflow's real items.

## P2b, the feedback box (about 3 USD, after P2a; crm.security first)

Dinis's lane: a signed write into the feedback vault, under `crm/feedback/<page-id>/`. His browser already holds that vault.

### Record

```json
{ "schema": "crm.feedback/1", "id": "<date>-<6 random>", "page": "board",
  "route": "#/board", "text": "...", "by": "<the browser's name>",
  "at": "<UTC>", "site_version": "<commit>" }
```

- Signed with this browser's key, the same as the CRM's other signed vault writes.
- Text only: no screenshots, which stay the Feedback drawer's job.

### Write path

- `ME.vaultKey` for the feedback vault, plus the kept SG/Send access token.
- `openVault`, then `writeFiles` with one new file, then the existing read-back, then the WriteResult line.
- It writes to that vault only and never to the open one.
- It appends: a new file each time, never an edit or a delete.

### When the box is not offered

- This browser does not keep the feedback vault's key.
- There is no access token.
- The box says why and points to the existing Feedback drawer, which already works without either.

### What the page and the existing drawer do differently

- The existing drawer (sealed to `feedback/recipients.json`, appended to the `send/inbox.json` lane) stays as it is.
- The box is for "about this page" words that land as items.
- crm.workflow reads `crm/feedback/` within the hour (the pacer pulse) and files each record as an item, status "asked".

### Questions for crm.security

- **Which vault:** the vault id is hard-coded from a build-time constant in `crm/pages/` config. Taking it from vault data is the alternative.
- **Where the browser's name goes:** it goes into a vault Dinis made public. The fallback is "the owner".
- **Signing:** existing signing helper versus a new one.

## Order

- P2a goes first, as one patch.
- P2b follows on its own patch, after crm.security's answers.
- PR #3 items 1, 3 and 4 come after both.
