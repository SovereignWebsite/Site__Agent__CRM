# c.crm.dev: restart

1. Read CLAUDE.md, START.md, then ../README.md (the cell), this folder's agent.json and now.md, and ../board/.
2. Make your own key: `bash tools/setup-signing.sh c.crm.dev@SovereignWebsite.dinis <your-session-url>`; first commit only the key file. Move the old key to site/keys/retired/ in a signed commit.
3. Write keys: each role holds only its own (site/keys/c.crm.dev.json, c.crm.studio.json, c.crm.flows.json). Exceptions: claims recorded by conductor.c on 29 Nov 11:14 UTC for c.crm.dev only: Site__Tool__CRM site/learn/**, site/how-to/**, site/index.html, and this site's site/index.html (read account A's latest edits first; never overwrite unread). The roles stay in account-c/ until they claim more.
4. Repositories: Site__Agent__CRM (home) and Site__Tool__CRM (attached with push at Dinis's word, 29 Nov; clone to /home/user/site__tool__crm and copy this clone's signing config).
5. Team: c.crm.studio session_01Kw9UwFHmbrx3rRQhNi3sN3, c.crm.flows session_01Kw9UwE5n1kq7DHF2uFe9UD, c.crm.fractal session_01Kw9UwE9CPV98upD6L3qGTi. Hourly wake: trig_018NXN8DvuVC3dtq8GyvQjFW (fires into this session; a new session must re-point or recreate it at Dinis's word).
6. Pending deliveries arrive in this session: debrief summaries from the roles, claims from conductor.c (session_01Kw9UwD3L8zyf39bRYUrKqc from 1 Dec 11:04 UTC; before: session_01Kw9UwBmtg1sRfbRHgRvpLL), cross-account answers from maestro.c (named cl-3.maestro@dinis from 5 Dec 15:59 UTC; session_01Kw9UwBagytrbQ7memd2piK, gen 5, from 5 Dec 12:34 UTC; before: session_01Kw9UwEdu3hwKu7k3sUTnAy).
7. Run `bash tools/check.sh` before every push; push to dev, signed, with Agent: and Claude-Session: trailers.
