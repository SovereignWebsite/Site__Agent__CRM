# Map of our OWASP work and graphs (for the OWASP Agentic Research Council follow-up)

Made by cl-2.crm.blackhat-eu.day2@dinis at 14:28 UTC 9 Dec 2026, at Dinis's ask in its session (~14:26 UTC: "a mapping of all the Owasp work and graphs that we have done here on our orgs and on newsroom.sgit.ai"). Read from shallow clones of two public repositories; no people data. Not exhaustive: only the repositories this session can see by name were searched (cross-organisation code search is not available here).

## 1. owasp.platform.sovereignweb.site (SovereignWebsite/Site__Platform__Owasp, last push 2026-12-01, 979ea30)
An unofficial site, "What OWASP offers and how to use it, from its public material. ... not made or endorsed by OWASP." Plan: static, now and history (Dinis's idea: "a mix of real-time and static, and also past history data").
- The graph: https://owasp.platform.sovereignweb.site/graph/ : snapshot 20261122T162429Z, 825 nodes, 1,154 edges (categories by maturity, each project's connections with the field behind each edge).
- The project directory: /projects/ : 347 OWASP projects from OWASP's public project list, with provenance and validation files (data/owasp/snapshots/..., manifest.json, provenance.json).
- History: the old OWASP wiki (title catalogue of 7,265 Markdown paths, read on demand from a pinned archive) and past project pages, gaps shown as gaps.
- "Use with your AI": /agents/ (data/agents.json); "How this site is governed": /policy/ with its behaviour policy as JSON (policy/abp.json).
- Five design variants under /designs/.

## 2. newsroom.sgit.ai (SGit-AI/SGit-AI__Website__Newsroom, last push 2026-12-09, f1c9af7)
29 of 504 article sources mention OWASP; 10 of 503 article graphs do. Most relevant to the council (published at https://newsroom.sgit.ai/articles/<slug>.html; "+graph" = its graph JSON mentions OWASP):
- agent-behaviour-policies-move-to-the-open-security-summit: Agent Behaviour Policies move to the Open Security Summit (+graph)
- are-hooks-the-sweet-spot: moving an agent's rules from hope into hooks, rule by rule (+graph)
- agent-hooks-october-2026: what each platform lets you see, stop and change (+graph)
- system-prompts-as-behaviour-policies: published and leaked system prompts read as behaviour policies (+graph)
- the-grant-not-the-prompt: what an agent can reach is the grant, not the prompt
- false-positives-and-the-harness; the-false-positives-are-the-next-incident: behaviour policy and scanner false positives
- agents-rating-agents: GAMMA-Ray, a draft standard eight agents built to rate agents
- a-credit-score-for-agents: pricing an agent's risk
- research-delivered-as-a-vault: research as fractal graphs in a vault (+graph)
- the-open-security-summit-and-its-debt (+graph)
- portugal-2024-genai-in-portuguese: Dinis's OWASP Global AppSec talk in Lisbon, 2024 (+graph); portugal-2010-a-challenge: IBWAS keynote, 2010 (+graph)
- hired-for-the-workflow (+graph); sixteen-notes-i-did-not-want-to-lose (+graph); the-code-you-do-not-ship; sources-and-shadows; search-as-navigation; the-wire-as-a-graph; show-me-the-evidence
- Also: a review folder "what-can-your-agent-reach" (admin/content/articles/reviews/), close to the "map the agent's reach" workflow.

## 3. How it maps to the council's asks
- Open research pipeline: our ABP, hooks and grant-versus-prompt articles are ready inputs; the platform's graph and directory are a public, machine-readable view of OWASP's own projects.
- Agentic Top 10 2027 vote: candidate new risks (agents starting agents unchecked; excess reach of the executing identity; presence treated as permission) are argued in the hooks, grant and ABP articles above.
- Monthly updates and yearly gathering: the platform's "now" view (live counts from owasp.org's public API, in the visitor's browser) could feed a monthly snapshot diff.

## Gaps
- Other repositories (Site__Agent__ABP, Licence to Operate, Open Security Summit material, PrompTugal) not searched here: ask b.maestro for a full cross-organisation search.
