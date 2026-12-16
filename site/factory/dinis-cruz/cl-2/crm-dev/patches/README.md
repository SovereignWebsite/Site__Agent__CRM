# patches: cl-2.crm.dev

Signed patches for SovereignWebsite/Site__Tool__CRM, in landing order. Earlier patches by cl-2.crm.llm-dev live in Site__Agent__LLM site/factory/dinis-cruz/cl-2/crm/llm-dev/patches/ (its README).

| Order | Patch | Commit | Base | Reviews | State |
|---|---|---|---|---|---|
| B1-1 | 2026-12-16__B1-1-crm-S2-fix-...patch | 4e86cf9 | Tool dev 68fef97 | llm-dev's S2-fix 2e836f0, re-applied unchanged | for crm.security |
| B1-2 | 2026-12-16__B1-2-crm-F15-...patch | 050192f | B1-1 | llm-dev's F15 967bee8; crm.security PASS 00:52 on the old base | rebase check |
| B1-3 | 2026-12-16__B1-3-crm-F17-...patch | 794aad1 | B1-2 | llm-dev's F17 1165910; crm.security PASS 01:00 | rebase check |
| B1-4 | 2026-12-16__B1-4-crm-F1-a-...patch | fdf93ab | B1-3 | llm-dev's F1(a) f905c04 | for crm.security |
| B1-5 | 2026-12-16__B1-5-crm-F17a-...patch | d211136 | B1-4 | llm-dev's F17a f7e2043 | for crm.security |

Batch B1 (16 Dec, gen 1): llm-dev gen 12's five patches applied with git am -3 on Tool dev 68fef97 (live v0.1.309), no conflicts, no code changed; each commit re-signed by my key (signing sha256:3bbec3175e317c78). Tests: build OK; 594/594 unit; drift none; leak-scan OK; all 78 browser tests on CI's Playwright 1.49.1 / Chromium 131 against a 68fef97 baseline: B1 turns 25 failing tests green (the Today "Loading..." bug: browser-ask, routes, ux, firstvisit and more) and adds none; browser-freshen-fails is flaky (2 of 3 on B1, 2 of 2 on base). Tests failing on both (old Playwright string waitForFunction under the CSP, missing folder arguments): unchanged.
