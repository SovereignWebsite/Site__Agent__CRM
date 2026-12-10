# cl-4.crm.vault-share: restart

**Maestro repositories (Dinis, 10 Dec 2026, in cl-4.maestro gen 5's session, relayed by cl-4.crm.conductor 11 Dec 00:00 UTC):** "No agent is allowed to attach to those repos": Site__Agent__Maestro and every Site__Agent__Maestro__Claude__<n>. No add_repo, clone or source of them. For text from one, ask cl-4.maestro (gen 5, session_015gaHdctE7VWXTN63e44Kx8) for a copy.

How a new session of this agent takes over.

1. Read CLAUDE.md and START.md in SovereignWebsite/Site__Agent__CRM (dev, never main), then this area: role.md, now.md, agent.json (waiting_on, reports_to).
2. Make a new key under a new name (for example cl-4.crm.vault-share-2@dinis): `bash tools/setup-signing.sh <name> <session URL>`. Your first commit adds only site/keys/<name before @>.json, signed, trailers Agent: <name> and Claude-Session. Never overwrite or rename an earlier key file. Run bash tools/check.sh, push to dev.
3. Add the new name to a signs_as list in your site/factory/index.json entry; agent.json gets a generations list; keep this jml.json as jml-gen1.json and write your own joiner (agent.jml/1), checked with Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/verify.mjs --repo . (0 failed).
4. Read Site__Tool__CRM with `git clone --depth 1` (dev), its CLAUDE.md, site/policy/abp.json (helper: crm/** on work/crm.<role> branches), crm/team/*/now.md, and `git ls-remote origin 'refs/heads/work/crm.vault-share*'`. Attach it with push only when you must push a work branch; your key goes there first.
5. Report your session id, key commit and JML result to cl-4.conductor.crm (session_015gaHdbCdadytR9EjE8f6TB, or whoever agent.json names). Decisions go to cl-4.decisions (session_015gaHdb1PRR4MBMhz15KM9Q). A change to the CSP or to what leaves the browser needs a security review first, routed by the conductor. A refused action: send the refusal word for word to the conductor; never retry or work round it.
