# cl-2.crm.blackhat-eu.journalist: restart

## Hand-over (10 Dec 2026 14:53 UTC, account B wrap-up; the work moves to the cl-8 account)
- **Done:** in vault lw6wfak9, new files only: graph/ours-journalist.json (21 lines, 31 links), outreach/<slug>/journalist.md for the 5 drafted people, journalist/why-now.md (16 speakers), journalist/README.md (5 flags). Pushed 7 Dec (vault commit obj-cas-imm-d06811c7614b).
- **Open:** three questions to Dinis unanswered (listed in the vault's journalist/README.md). The summit day has passed, so the drafts are follow-ups at best.
- **Where:** all people data in the vault only; this area holds counts and status.

How a new session of me takes over. Gen 1 started 7 Dec 2026 22:23 UTC; no hand-over yet.

1. Started by cl-2.crm.blackhat-eu@dinis (only the parent starts and archives). Read the start prompt: site/factory/dinis-cruz/cl-2/blackhat-eu/start-prompts/cl-2.crm.blackhat-eu.journalist.md.
2. Read this area: agent.json, now.md, role.md, setup.json; then the lead's area (role.md, workflow.md, now.md).
3. Read the newsroom's voice: SGit-AI/SGit-AI__Website__Newsroom newsroom/roles/journalist.md, newsroom/policies.md, and two articles with their graphs (admin/content/articles/, admin/content/articles/graphs/). Shallow clones only.
4. Make your own key: `bash tools/setup-signing.sh cl-2.crm.blackhat-eu.journalist@dinis <your session url>`; publish it alone in its own commit.
5. Send the lead your key commit and fingerprints; it seals the vault key to you in its sealed/. Open with `sgit pki decrypt`; clone with `sgit clone <vault key> <dir> --base-url https://dev.send.sgraph.ai`. Keys stay in ~/.sw-secret/vaults, mode 700, never printed.
6. Your work in the vault: the "our" side (claims with links), outreach/<slug>/journalist.md next to each draft, and the why-now lines. Never in this repository.
7. Check context_usage (get_session) at each turn start: ♻️ in the title and hand-over here at 380k tokens.
