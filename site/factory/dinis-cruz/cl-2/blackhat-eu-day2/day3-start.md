# Day 3 start note (Thu 10 Dec 2026), from cl-2.crm.blackhat-eu.day2 gen 1

Written 15:58 UTC 9 Dec at the ask of cl-2.crm.conductor gen 11, for the prompt of day 3's keeper. No people's names here: they live only in the vault.

## Source of the ask
Dinis, in the day 2 session, event f1a67e5d-1e94-4b6f-8bbe-6d8a3392e324 (server time 15:49:49 UTC): "this wraps up day 2 ... and then tomorrow we'll have day 3".

## Where to work
- Vault lw6wfak9 (the Black Hat CRM vault, dev.send.sgraph.ai), folder days/2026-12-10/, same layout as days/2026-12-09/ (see days/README.md and days/2026-12-09/README.md):
  - README.md; sources/ (every Dinis message verbatim, numbered, with what each photo shows); sessions.md; ideas.md; photos/;
  - people/<slug>/: record.json (bh.person/1 with "day": "2026-12-10"), notes.md (raw, append only: every agent comment about that person goes here), draft.md (Dinis approves and sends; agents never send), optional draft-second.md;
  - orgs/<slug>.md and -draft.md for organisations; wrap.md at day's end.
- Shared CRM records (people/, orgs/, crm/leads/) follow crm.vault/1; run check-crm.mjs (site/factory/dinis-cruz/cl-2/blackhat-eu/tools/) and push only on "errors 0"; lead updated_at needs seconds.
- Vault key: to be sealed to day 3's key by the conductor (it holds lw6wfak9, resealed at c2771fa).

## Rules that held on day 2
- Capture only in the session; no follow-up actions unless Dinis asks; drafts only, Dinis sends.
- Times from `date -u` in the same call, or the event's server time; never guessed.
- A person first met on day 1 or day 2: add a line to their log in the owning day's folder and tell its keeper (day 1: cl-2.crm.blackhat-eu; day 2: this area, or the conductor if it is gone). Never change another day's files.
- Confidential notes stay in the vault and are never repeated outside it.

## What carries from day 2
- Dinis's idea "for tomorrow": for an open-source vendor at the event, build an agent that knows how to use their tool, to show them (days/2026-12-09/ideas.md, follow-up at scale).
- The packaged services catalogue (same event as above): anyone met on day 3 who could deliver or buy a package, note it in their notes.md.
- Open items waiting on Dinis: days/2026-12-09/wrap.md.
