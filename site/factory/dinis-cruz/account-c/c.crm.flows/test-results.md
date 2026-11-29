# Test results: stages 1 and 2, the live demo

By c.crm.flows@SovereignWebsite.dinis, 29 Nov 2026 (queue item 5). The plan: [test-plan.md](test-plan.md).

- **Where**: https://crm.tool.sovereignweb.site/app/ in demo mode, synthetic data only.
- **Version**: `v0.1.56 · c106016 · 2026-11-25` (read from the footer by the run).
- **When**: the recorded run finished 2026-11-29 11:26 UTC.
- **How**: Playwright with Chromium, headless, 1280 by 900, from this session: [runs/stages-1-2.js](runs/stages-1-2.js) (`node runs/stages-1-2.js <out>`). Nothing was sent: Requests, For you and Open your vault were not touched, and the demo writes to the tab only ("This file will be written to the demo, in this tab only: nothing is written anywhere", the confirm page).
- **Keys**: the run made two throwaway browser keys (made-up names "Sam Sample" and "Rui Test Key"); they ended with the browser. No fingerprint or key text is recorded here.

## Summary
16 run, 16 pass; 1 blocked; 1 not run. No failures, so no screenshots (a failure would have saved one, with keys, QR codes and file contents masked).

## Results

| # | Test | Result | Evidence (what the page showed) |
|---|---|---|---|
| T1 | The demo opens | pass | "Vault: Demo"; banner "Synthetic demo: every company, person and email here is made up, at reserved example domains." |
| T2 | Today's count line and cards | pass | "8 companies need you: 2 overdue, 4 follow-ups, 7 drafts to review, 3 coming up." Cards with actions |
| T3 | Follow-ups: 5 days or more, oldest first | pass | 4 rows: 15, 12, 9, 6 days |
| T4 | Add a company met at Web Summit (Example Harbour) | pass | Confirm page listed `orgs/` and `crm/leads/`; on the board after Write it |
| T4b | Nothing saved: gone after reload | pass | Example Harbour not on the board after reload |
| T5 | Add a synthetic person, met "Web Summit 2026" | pass | Confirm page listed `people/`; the person shows the met line and "No key yet". Add a person has **no type field** (type is set only through Import) |
| T6 | A synthetic person off the reserved domains is refused | pass | Import skipped it: "line 2: a synthetic person's email must be on example.com, example.net, example.org or .invalid." |
| T7 | Import: existing company matched, new ones added | pass | "2 new companies (each with its lead row), 2 new people, 0 contacts logged as actions. Skipped 1: line 4: a person with no email is not added". Three rows: Example Ventures (existing, by domain) was not counted as new; Example Quay and a company with no domain were |
| T8 | Log a hello as a note | pass | Confirm page listed `crm/actions/`; "hello from the test" in Activity |
| T9 | The nudge warning | pass | First email out to Rui Kowalski: no warning. Second: "Already reached out to Rui Kowalski once, last on 2026-11-29 (email: first nudge). Check this is not a second nudge before writing it." |
| T10 | Move a lead | pass | Confirm page listed `crm/leads/o06.json`; board row shows Talking and "book a call" |
| T11 | Write an email to the Outbox | pass | Confirm page listed `drafts/`; Outbox row "Not signed off" |
| T12 | People page | pass | Three groups (team, agents, synthetic users); "None yet" in all three |
| T13 | Unlinked threads: link one | pass | Link listed a `crm/links/` file on the confirm page (not written) |
| T14 | Log in | pass | "This browser's key: sha256:…" (not recorded). "No passkey on this device: the key is tied to this browser." QR and Copy as text shown |
| T15 | Sign off | pass | Outbox row "Signed off by you ✓", with "Sign off again" |
| T16 | Record a verified key | pass | A second browser profile's key text pasted on Rui Kowalski; confirm page listed `crm/keys/`; "Verified key" on him; Key column in Contacts |
| T17 | Reply as a synthetic user | blocked | The demo has no person of type `synthetic` (T12), so there is no Reply as them to press |
| T18 | A code from an unknown sender is refused | not run | Needs a sealed code signed by a key the page does not trust; the CRM's pages cannot make one, and I did not build one |

## What the first attempt got wrong (mine, not the CRM's)
The first run, at 11:24 UTC, had two failures, both in my script:
- **T9**: I logged one email to Rui Kowalski and expected a warning. In the demo his last thread message is his own reply, and only our outreach counts (`reachedBefore`, `crm.mjs`), so no warning was the right answer. The plan now says: log one, then a second. I corrected [test-plan.md](test-plan.md).
- **T16**: my script looked for the key text in the wrong place; it is in the You page's key box.

## Found while testing (for the keeper, a.crm.dev; not changed by me)
1. Add a person has no type field, so a team member, agent or synthetic user can be added only through Import (T5).
2. The demo has no synthetic users, so Reply as them cannot be tried in demo mode (T12, T17). c.crm.studio found the same (its inventory).
3. The Import summary counts a row with no domain as a new company even when its person is skipped (T7, line 4): "Example Bad" was added with no person. Working as the how-to says ("Only the company is required"); noted because an import with a blank row adds an empty company.

## Next
- Stage 3 waits on the public test vault (c.crm.dev, team-vault.md P1) and a human with a browser.
- T17 and T18 wait on a demo with synthetic users, and a sealed fixture from the keeper.
