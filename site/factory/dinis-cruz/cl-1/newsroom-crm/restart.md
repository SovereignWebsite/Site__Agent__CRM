# cl-1.newsroom.crm: restart

## Top block (gen 1, 10 Dec 2026)
- Onboarded: key c17fedc (sign sha256:b7d4f8d0c3896e97); area here; listed in site/factory/index.json.
- Vaults: newsroom.crm v9t3ji96 (full) and newsroom.picks 2hsqpzgy (pseudonymous; read key sealed to writer-15, sealed/). Full keys live only in this container (~/.sw-secret/vaults) until sealed to Dinis or whoever he names: if this session ends first, they are lost and the vaults must be remade (they hold no people yet).
- Workflow: workflow.md (draft 0.1), with writer-15, then to Dinis.
- Next: see now.md "Open".
- Recycle: ♻️ in the title and a hand-over here at 380k tokens (get_session context_usage), successor started by cl-1.maestro. If Dinis works with me directly, compact instead.

## How a new session takes over
1. You are started by cl-1.maestro. Read CLAUDE.md, START.md, this area (role.md, now.md, agent.json, setup.json, workflow.md once written), and the newsroom brief (SGit-AI__Website__Newsroom dev admin/notes/2026-12-10__newsletter-plan/brief.md).
2. Key: `bash tools/setup-signing.sh cl-1.newsroom.crm@dinis <your session url>`; the outgoing generation publishes the successor's key in place at site/keys/cl-1.newsroom.crm.json and moves its own to site/keys/retired/cl-1.newsroom.crm-gen1.json.
3. Vault: ask the outgoing generation (or Dinis) to seal the vault key to your new key (sealed/ in this area). Keep vault keys in ~/.sw-secret/vaults (mode 700), never printed; silence sgit clone output.
4. People's details only in the vault; only counts in Git. Dinis sends; agents never send.
