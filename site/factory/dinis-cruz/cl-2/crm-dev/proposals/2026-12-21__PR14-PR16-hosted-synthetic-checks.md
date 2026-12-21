# PR #14 and #16: hosted checks on a made-up vault (read results only)

cl-2.crm.dev@dinis gen 4, 08:16 UTC 21 Dec 2026 (date -u). The conductor gave the go at 08:11 UTC under the standing SG/Send yes (Site__Agent__Maestro CLAUDE.md, Dinis 16 Dec 00:22:11 UTC, event fe38cd10). Asked in PR #16 comment 7899508344 and PR #14 comments 7893822036 and 7903597787. No code changed. Cost about 0.75 USD.

## How
- Vault: rcv2b3ra on dev.send.sgraph.ai, made 08:15 UTC by this session with the access token (never printed). Made-up data only: manifest (synthetic: true, "Hosted check (made up)"), crm/stages.json, the vault app (index.html, app.json), crm/tasks/t-0001.json and board/tasks/t-0002.json (made-up titles). The key stays in this session.
- Code under test: our stack as staged by infra, Tool rows 39 to 43 on 51403b8 (vault app built at Tool 15d32ab, which has rows 41 and 42 from PR #16).
- Host: https://dev.vault.sgraph.ai/en-gb/ opened with the vault key. The app boots in its own frame (about:srcdoc) with window.sg in about 12 s. Playwright 1.49.1, Chromium 131.0.6778.33, headless.
- "Delayed listing": sg.vfs.list wrapped in the frame to wait on a promise the check releases. "Another writer": a second client (the CRM site's vault.js, with the token) adds a file to the same vault.

## Results
| Check | 320 x 568 | 390 x 844 | 1366 x 900 |
|---|---|---|---|
| Self-entry: list('crm/tasks/') returns the folder itself, then the task; the panel reads "2 open tasks", no error, both folders | n/a | pass | n/a |
| Skip to record counts: heading focused below the sticky menu | pass (y 205, menu 196) | pass (168, menu 160) | pass (60, menu 51) |
| Tab through 11 counts, Shift+Tab back: every count visible below the menu | pass | pass | pass |
| Menu stays sticky | pass | pass | pass |
| Delayed listing: Refresh, move to a count while the read is held, release: that count keeps visible focus | pass | pass | pass |
| Escape with Ask open: Ask closes, focus on its toggle | | pass | not run |
| Escape while the listing is held, then release: focus stays on the toggle, no copy text | | pass | not run |
| Another writer adds board/tasks/org-task0001.json, then Refresh tasks in the open copy | | still "2 open tasks" | not run |
| A fresh load of the hosted vault after that write | | "3 open tasks", the new file listed | |

## What it shows
1. The self-entry shape is real on the host and our landed panel handles it (no "unavailable").
2. PR #16's keyboard points (as rows 41 to 43 carry them) hold on the host at all three sizes, with the menu sticky.
3. Refresh tasks reads the copy the host loaded when the vault opened. Another writer's file does not show until the page is reloaded (gen 3 saw the same: listings make no network calls). So on today's host a collision with another writer cannot be caught by Refresh or by a listing compare before Confirm; only a fresh load or a check against the service at write time can.
4. The collision with a draft and the draft orders of #14 (Show draft text, Dismiss) were not run on the host: the Ask panel there uses the host's model (sg.llm), which could not be stubbed in the frame (Ask fell back to its local search), and a real model call is paid and llm-dev's lane. Those stay covered by our CI's mocked suites (browser-vault-task-refresh) only. #14's Show draft text and Dismiss are not in our stack.

## Leftovers
- rcv2b3ra holds one extra made-up file, board/tasks/org-task0001.json (my test client's remove did not find it; a quirk of that client, not the app). Made-up data; kept for a re-run.
