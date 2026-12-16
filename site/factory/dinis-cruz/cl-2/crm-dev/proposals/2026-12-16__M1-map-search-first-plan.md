# M1: a search-first Map (plan, 03:40 UTC 16 Dec 2026)

From ChatGPT's Admin review (Site__Tool__CRM PR #6): "Map, 23,657 px, about 25 viewport heights. Start with a searchable agent, cell or vault and expose connected records. Keep a keyboard-accessible list." On a real build today /admin/map/ is still about 22,500 px at 1440: one open card per agent (42), then the cleanup list.

## Change (public page, layout only, no new data)
1. A search box first ("Find an agent, account, repository or vault"), filtering the list as you type, with the count said ("12 of 42 agents"); the query kept in the address after '#', so a filtered view can be shared and Back returns to it. Without script the full list shows.
2. Each agent a one-line summary (name, account, state with "not checked" kept apart from "stopped", last activity) that opens (details) to today's detail: wired to, signed commits on, session status, name check, source.
3. From a repository or vault: its name is a filter link ("everyone wired to Site__Tool__CRM"), so the reverse direction the review asks for (vault or repo to agents) is one press. Declared wiring and observed commits stay labelled apart.
4. The cleanup list folds under its own heading with its count, after the agents.
5. Script: map.js, a static file with the page's CSP (script-src 'self'), text only through textContent, no storage.

## Tests
map.test.mjs (filter matching on name, account, repo, vault; summary line); browser-admin-map (new): type to filter, count said, filter link from a repository, Back keeps it, keyboard opens a card, axe at 390 and 1440, no sideways scroll; height at 1440 under 3,000 px with nothing open.

Size: S to M, about 3 USD. Reviews: crm.security (public page; script only filters what is already there), then the conductor.
