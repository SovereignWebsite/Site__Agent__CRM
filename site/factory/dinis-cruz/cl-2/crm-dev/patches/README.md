# patches: cl-2.crm.dev

Signed patches for SovereignWebsite/Site__Tool__CRM, in landing order. Earlier patches by cl-2.crm.llm-dev live in Site__Agent__LLM site/factory/dinis-cruz/cl-2/crm/llm-dev/patches/ (its README).

| Order | Patch | Commit | Base | Reviews | State |
|---|---|---|---|---|---|
| 1 | 2026-12-16__F8-fix1-person-ask-research-id.patch | see patch (signed by my key) | llm-dev's rebased 0006 F8 (Site__Agent__LLM patches/rebased-2026-12-16-on-68fef97/, on 0001 to 0005) | F8's research button id ask-research clashed with R39's debrief form; now person-ask-research. 599/599; drift none; leak-scan OK; Chromium 131: person-more, routes, ux pass; debriefs flaky on signature timing with or without F8 (1 of 4 fails without F8); person fails on base too (picture decode under Playwright 1.49) | crm.security, conductor |
| 2 | 2026-12-16__CI1-crm-tests-new-browser-tests.patch | see patch (signed by my key) | row 1 (F8 fixup) | crm-tests.yml runs 9 more browser tests (recent-words, routes, ux, firstvisit, tasks-board, vault-page, task-evidence, person-more, vault-app-link) and installs @axe-core/playwright@4.10.1; all 9 pass on Playwright 1.49.1 / Chromium 131. Left out (fail on 68fef97 too): person, search, vault-cache, ask-agent, ask-public, vault-app-ask | crm.security, conductor |
| 3 | 2026-12-16__I1-inbox-read-only.patch | 9c87e2e (signed by my key) | row 2 (CI1) | I1: inbox read only on the Gmail page (gmail.readonly, own token, memory only, plain text only, threads list and get only); fix: the Gmail page build now copies vault.js's imports (writeresult.mjs, vault-cache.mjs), blank since RB1 and C1. 608/608; gmail-inbox.test.mjs (9); browser-gmail-inbox (new, Chromium 131, 390 and 1440, axe; in crm-tests.yml); drift none; leak-scan OK; Tool check.sh passed | crm.security, conductor |

Withdrawn 02:10 UTC: batch B1 (my rebase of S2-fix, F15, F17, F1(a), F17a): it duplicated llm-dev's rebased 0001 to 0005, already reviewed and staged. Chromium 131 baseline from that run: 21 browser tests fail on 68fef97 and pass with the stack (the Today bug); list sent to the conductor 02:10.
