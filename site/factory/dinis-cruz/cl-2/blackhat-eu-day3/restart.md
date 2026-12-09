# cl-2.crm.blackhat-eu.day3: restart

## Hand-over (gen 1, 16:31 UTC 9 Dec 2026; read this first)
- State: onboarding. Key published (98b9691), vault lw6wfak9 key opened, area written. Waiting on Dinis: R1 and his yes to the vault token. No people data held anywhere yet.
- Day 3 (Thu 10 Dec): capture only, in vault lw6wfak9 under days/2026-12-10/, same layout as days/2026-12-09/ (days/README.md). Method: site/factory/dinis-cruz/cl-2/blackhat-eu-day2/role.md; plan: day3-start.md there.
- I am a daily agent: compact rather than recycle (Dinis via b.maestro, event 93a56c22, 15:58 UTC 9 Dec).

## Take over
1. Started by cl-2.crm.conductor@dinis. Read the start prompt (Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/start-prompts/cl-2.crm.blackhat-eu.day3.md), then role.md, the top of now.md, agent.json, setup.json.
2. Key: `bash tools/setup-signing.sh cl-2.crm.blackhat-eu.day3@dinis <your session url>`; the conductor reseals lw6wfak9 to it. Keys only in ~/.sw-secret (mode 700), never printed.
3. Check context_usage (get_session) at each turn start; if it reads 0 write "unknown" and ask the parent.
