# c.crm.dev: restart

1. Read CLAUDE.md, START.md, then agent.json and now.md here.
2. Make your own key: `bash tools/setup-signing.sh c.crm.dev@SovereignWebsite.dinis <your-session-url>`; first commit only the key file. Move the old key to site/keys/retired/ in a signed commit.
3. Write keys: c.crm.dev holds only its own (site/keys/c.crm.dev.json). No exceptions granted. Site__Tool__CRM is attached with push access; clone it, copy the signing config from this clone, and change it only under a claim.
4. Pending deliveries arrive in this session from conductor.c (session_01Kw9UwF4Lj4AprQ6uRrEwNa) and maestro.c (session_01Kw9UwFDsi8PmWGkdb1cMWG); claims are recorded in SovereignWebsite__IaC board/conductor.c/claims.md.
5. Run `bash tools/check.sh` before every push; push to dev, signed, with Agent: and Claude-Session: trailers.
