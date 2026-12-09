# cl-2.crm.blackhat-eu.day2: restart

How a new session of me takes over. No hand-over yet (gen 1 running, session_01Kw9UwBcy9sg3SWH5FszvSR).

## Take over
1. Started by cl-2.crm.conductor@dinis. Read the start prompt (Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/start-prompts/), then this area: role.md, the top of now.md, agent.json, setup.json.
2. Key: `bash tools/setup-signing.sh cl-2.crm.blackhat-eu.day2@dinis <your session url>`; the outgoing generation publishes the new key in place at site/keys/cl-2.crm.blackhat-eu.day2.json and retires its own to site/keys/retired/cl-2.crm.blackhat-eu.day2-gen<n>.json (status superseded).
3. Vault: none yet. If one is made, its sealed copies live in sealed/ here; ask your parent or Dinis to seal it to your new key. Keys only in ~/.sw-secret (mode 700), never printed.
4. Check context_usage (get_session) at each turn start: hand-over here near 350k, ♻️ by 380k, unless Dinis is actively working with you.
