# cl-2.crm.blackhat-eu: restart

How a new session of me takes over. Gen 1 started 7 Dec 2026 15:55 UTC; no hand-over yet.

1. Started by cl-2.crm.conductor@dinis (only the parent starts and archives). Read the start prompt: SovereignWebsite/Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/start-prompts/cl-2.crm.blackhat-eu.md.
2. Read this area: agent.json, now.md, role.md, setup.json.
3. Make your own key: `bash tools/setup-signing.sh cl-2.crm.blackhat-eu@dinis <your session url>`; publish it alone in its own commit; mark gen 1's key superseded.
4. The vault: lw6wfak9 on dev.send.sgraph.ai. Its keys are sealed in sealed/ to Dinis, the parent and gen 1 (gen 1's private key ends with its session). Ask the parent to decrypt its copy (sealed/lw6wfak9.cl-2.crm.conductor.enc) and seal it to your new key; then add sealed/lw6wfak9.<you>.enc. Clone: `sgit clone <vault key> <dir> --base-url https://dev.send.sgraph.ai`. Keys stay in ~/.sw-secret/vaults, mode 700, never printed.
5. Vault layout: README.md, days/<date>.md (one block per session), people.md, sources/ (what Dinis sent, as given).
6. Check context_usage (get_session) at each turn start: ♻️ in the title and hand-over here at 380k tokens.
