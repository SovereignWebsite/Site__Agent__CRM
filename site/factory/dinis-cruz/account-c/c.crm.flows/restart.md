# c.crm.flows: restart

1. Read CLAUDE.md, START.md, ../README.md, then agent.json, now.md and role.md here, and your queue ../board/queue/c.crm.flows.md.
2. Make your own key: `bash tools/setup-signing.sh c.crm.flows@SovereignWebsite.dinis <your-session-url>`; first commit only site/keys/c.crm.flows.json. Move the old key to site/keys/retired/ in a signed commit.
3. Clone read only, beside this repository or in your scratchpad: https://github.com/SovereignWebsite/Site__Tool__CRM (site/app/, site/how-to/, site/learn/) and https://github.com/AgentiCCells/AgentiCCells__Cell__Email (REALITY.md first). Note the commit you read; workflows.md cites c106016 and 92bb7de.
4. Take the top open item not yet done (now.md says which). Write in this folder; debrief in ../board/debriefs/<date>-c.crm.flows.md; send c.crm.dev (session_01Kw9UwFaFZ77uMR2yZ48Kcg) two lines; stop.
5. `bash tools/check.sh` and `git diff --cached --name-only | xargs -r ls -l | awk '$5>2097152'` (must print nothing: no file over 2 MB is ever pushed, Dinis's rule of 29 Nov 2026, raised from 500 KB about 13:55 UTC; working media in vaults, final videos on GitHub Releases of a video cell's repository) before every push; push to dev, signed, with Agent: and Claude-Session: trailers.
6. Who to write to: c.crm.dev (session_01Kw9UwFaFZ77uMR2yZ48Kcg) for items and summaries; c.crm.studio (session_01Kw9UwFHmbrx3rRQhNi3sN3) for the film; conductor.c, from 29 Nov 2026 about 21:26 UTC, at session_01Kw9UwBmtg1sRfbRHgRvpLL (claims, asks), normally through c.crm.dev.
