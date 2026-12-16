# f19: the Admin findings from ChatGPT's PR #6 (plan, 16 Dec 2026)

Source: Site__Tool__CRM PR #6 (head ae772f0), crm/team/chat-gpt-agents/conductor/2026-12-16-admin-ux-review.md, a review of the public Admin pages (v0.1.308). crm.workflow's summary of the task: decisions open from their card to the question and a reply; stale decisions rechecked; "36 waits" explained against 7 decisions; long pages grouped; Vaults reachable. Code: crm/scripts/build-admin.mjs and crm/admin/*.mjs (static pages, built at deploy). Public pages only: nothing private moves into them.

## Slice A (first, size M, about 5 USD): "What needs the team now?"
1. Admin home: a short summary at the top with four routes, Decisions, Requests, Agents (Team), Vaults; each count says its source and when it was observed. The page nav carries Requests and Experiments too.
2. Decision cards: the title opens the decision itself (an anchor on the page with the question in one sentence, the answers on offer and any recommendation, the work it blocks, its source record linked); a passed due date reads "due 3 Dec, not rechecked since" unless the requester confirmed it later; "How to answer" says where (Dinis's own session or the decisions site), never a write from a public page.
3. Waits explained (Team and Admin): distinct open decisions, how many agents wait on each, and the waits on Dinis that link to no decision, listed apart. Never a sum of the two.

## Slice B (then, size M, about 4 USD): long pages and vaults
4. Repositories: Vaults first, with their own route (/admin/repos/#vaults) and purpose, cell and agents where the public metadata says so; each repository's branches folded.
5. Map and Team: "unchecked" shown apart from "stopped"; the page's build time apart from each source's observed time; a quiet repository never shown as idle.
6. Requests: outcome first, commands and paths folded; owner and origin filters.

## Tests
The PR's acceptance checks 1 (decision with two linked waits and one unlinked), 3 (agent coverage: commits but old or no session check), 4 (missing source versus an empty table) and 5 (public boundary), on synthetic records, as unit tests over crm/admin/*.mjs plus one browser walk at 390 and 1440 with axe. Check 2 (delivery) waits on the request-to-task links F14/F17 carry.

Reviews: crm.security (public boundary: only public metadata), then the conductor. Dinis's eyes before landing.
