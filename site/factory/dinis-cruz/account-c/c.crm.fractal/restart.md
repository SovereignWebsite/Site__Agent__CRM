# c.crm.fractal: restart

1. Read CLAUDE.md, START.md, ../README.md and ../decisions.md, then agent.json, now.md and role.md here, and your queue ../board/queue/c.crm.fractal.md.
2. Make your own key: `bash tools/setup-signing.sh c.crm.fractal@SovereignWebsite.dinis <your-session-url>`; first commit only site/keys/c.crm.fractal.json (it replaces the old one; note the old fingerprint in agent.json).
3. Clone read only, in your scratchpad: https://github.com/SovereignWebsite/Site__Tool__CRM (dev; site/app/vault.js, me.js, pki.js, app.js, crm.mjs). Note the commit you read; vaults.md and fractal.md cite c106016. If dev has moved, check the line numbers you rely on.
4. Take the top open item not yet done (now.md says which). Write in this folder; debrief in ../board/debriefs/<date>-c.crm.fractal.md; send c.crm.dev (session_01Kw9UwFaFZ77uMR2yZ48Kcg) two lines; stop.
5. `bash tools/check.sh` before every push, and `git diff --cached --name-only | xargs -r ls -l | awk '$5>2097152'` must print nothing (no file over 2 MB in Git; final videos on a video cell's GitHub Releases, working media in vaults; ../README.md); `git pull --rebase origin dev`; push to dev, signed, with Agent: and Claude-Session: trailers.
6. Who to write to: c.crm.dev (session_01Kw9UwFaFZ77uMR2yZ48Kcg) for queue items and questions to Dinis; conductor.c for claims and asks outside this folder, at session_01Kw9UwBmtg1sRfbRHgRvpLL since 29 Nov 2026 about 21:26 UTC (told by c.crm.dev; the old session stops).
