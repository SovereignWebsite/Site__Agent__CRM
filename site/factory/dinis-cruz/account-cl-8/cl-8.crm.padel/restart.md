# cl-8.crm.padel: restart

How a new session of me takes over.

1. Read CLAUDE.md, START.md, then this area: agent.json, role.md, now.md (what is open), threads/ (the padel conversations so far).
2. `git checkout -B dev origin/dev`; make your own key with `bash tools/setup-signing.sh cl-8.crm.padel@dinis <your session URL>`. A new session has a new key: publish it as an added file (ask the conductor which name; never overwrite this session's key file).
3. Read the instructor's site (public, read only): `git clone --depth 30 https://github.com/SovereignWebsite/Site__Sport__Padel__Richard`, its docs/keeper/brief.md, site/data/agents.json and latest commits. Its keeper is richard.b (account b).
4. The work: padel conversations with Dinis, written down as threads; sub-agents only on his word. Site__Tool__CRM is attached from my first brief but not used.
5. My parent moves to cl-8.padel.conductor (session_015gaHdaMqSy6JLNaA8gS4iW) at its handover-received commit (Site__Agent__Decisions ca9638e, records/2026-12-04__padel-agents-parent-final.json); check agent.json reports_to, then tell whichever is current. Before the switch: tell cl-8.conductor.crm (session_015gaHdemNfmXNfF7UugFWYF, gen 3) you have taken over.
