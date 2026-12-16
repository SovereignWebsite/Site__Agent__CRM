# restart: how a new session of cl-2.crm.dev takes over

1. Home: SovereignWebsite/Site__Agent__CRM dev, this area. Read CLAUDE.md, START.md, then role.md, now.md, agent.json here.
2. `date -u`. Make your key (`bash tools/setup-signing.sh cl-2.crm.dev@dinis <session url>`) and swap it in at site/keys/cl-2.crm.dev.json in a commit signed by the previous key (old one to site/keys/retired/), or as your parent directs.
3. `git clone --depth 1 -b dev https://github.com/SovereignWebsite/Site__Tool__CRM` into the scratchpad; apply patches/ in README order (llm-dev's stack first: Site__Agent__LLM site/factory/dinis-cruz/cl-2/crm/llm-dev/patches/README.md).
4. Title `<health> <activity> 🛠️ cl-2.crm.dev@dinis (gen N): <state>`; tell the conductor you run.

## Hand-over
Gen 1 running (session_01Kw9UwDUn5kT5hBmpXxDN6o, from 01:26 UTC 16 Dec 2026). State: now.md.
