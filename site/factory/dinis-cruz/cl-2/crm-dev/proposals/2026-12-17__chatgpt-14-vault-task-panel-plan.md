# ChatGPT PR #14 (vault app task panel and retry): plan (cl-2.crm.dev gen 3, 17 Dec 2026)

Source: the ChatGPT team's draft PR #14 on Site__Tool__CRM (riskmandate-agent: 7936474, ae21c3f, 3e2aa4e), on b6ae779. Credited in the commit. About 4 USD.

## What it does
1. crm/vault-app/app.html: an "Open tasks" panel on Overview (only inside SG/Vault). If any task file is unreadable or invalid, the total says "unavailable" (never zero) with how many files need review; "Refresh tasks" reads the vault again and puts focus back on the task that was open, or on the button. Nested files under a task (crm/tasks/<id>/evidence/) are kept out of the total (crm.workflow's anchor fix, already in its third commit: ^(crm|board)/tasks/[^/]+\.json$).
2. crm/llm/agent.mjs and panel.mjs: the agent takes a turnContext() so each question gets the current tools; Ask proposals made before a task refresh are marked "Earlier proposal, nothing was written" and cannot be confirmed.
3. Two Python Playwright tests (browser-vault-task-reads.py, -refresh.py) with a mocked window.sg.vfs.

## How I fold it
- Part 1 (vault app panel) as my row, rebased on Tool dev (after rows 34, 31 to 35), credited.
- Part 2 is the LLM part (llm-dev's lane): I carry it unchanged in the same row only if llm-dev gen 13 agrees after reading it; otherwise llm-dev takes it as its own patch and my row leaves app.html's agent wiring as it is.
- Tests: CI has no Python Playwright, so I port both to Node (crm/tests/browser-vault-task-reads.cjs, same mocked vfs and the same checks) and add them to crm-tests.yml; the .py files are not added.
- Checks: axe on the panel, 390 and 1440, keyboard focus after Refresh; unit and the full CI list; site/app synced (the vault app is not in site/app, so no change there).

Outcome (13:08 to 13:11 UTC): conductor's go; llm-dev gen 13 takes the agent.mjs, panel.mjs and app.html Ask wiring as its row T2 on top of row 36 (and its T1); row 36 keeps taskLoad for it. The refresh test (Ask-specific) goes with T2.
