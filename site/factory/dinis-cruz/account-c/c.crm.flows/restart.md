# c.crm.flows: restart

1. Read CLAUDE.md, START.md, ../README.md, then agent.json, now.md and role.md here, and your queue ../board/queue/c.crm.flows.md.
2. Make your own key: `bash tools/setup-signing.sh c.crm.flows@SovereignWebsite.dinis <your-session-url>`; first commit only site/keys/c.crm.flows.json. Move the old key to site/keys/retired/ in a signed commit.
3. Clone read only, beside this repository or in your scratchpad: https://github.com/SovereignWebsite/Site__Tool__CRM (site/app/, site/how-to/, site/learn/) and https://github.com/AgentiCCells/AgentiCCells__Cell__Email (REALITY.md first). Note the commit you read; workflows.md cites c106016 and 92bb7de.
4. Take the top open item not yet done (now.md says which). Write in this folder; debrief in ../board/debriefs/<date>-c.crm.flows.md; send c.crm.dev (session_01Kw9UwFaFZ77uMR2yZ48Kcg) two lines; stop.
5. `bash tools/check.sh` and `git diff --cached --name-only | xargs -r ls -l | awk '$5>512000'` (must print nothing: no file over 500 KB is ever pushed, Dinis's rule of 29 Nov 2026; screenshots and videos go in vaults) before every push; push to dev, signed, with Agent: and Claude-Session: trailers.
