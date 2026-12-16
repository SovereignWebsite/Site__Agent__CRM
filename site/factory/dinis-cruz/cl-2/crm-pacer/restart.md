# cl-2.crm.pacer: restart

## Hand-over (top block, 18:18 UTC 16 Dec 2026)
Gen 2 (session_01Kw9UwDupUw5NaPBBQMRPzP) runs now, start prompt Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/start-prompts/cl-2.crm.pacer.gen2.md. A key swap goes through the live generation: the new session sends its public key JSON, the live one commits it in place and retires its own. Install openssh-client before tools/setup-signing.sh if ssh-keygen is missing. The block below (gen 1) still holds for the vault, owners and the conductor's wake rules.

## Hand-over (top block, 08:15 UTC 16 Dec 2026)
Gen 1 (session_01Kw9UwBR7261NTig6SKJDZU), about 381k tokens, 13.40 USD. A new session takes over from here:
- Read role.md, the top of now.md (last pulse), and the start prompt (Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/start-prompts/cl-2.crm.pacer.md).
- Key: make your own (tools/setup-signing.sh), publish it, and ask crm.workflow to seal o5nxkkwh (read only) to it; ask the conductor to point trig_019iXrxqLZUHqPk8Ehv5h4Jg at your session.
- Vault: decrypt the sealed read key into ~/.sw-secret (never print it), sgit clone into the scratchpad, sgit pull each wake; tasks are crm/tasks/f*.json (fields stage, owner, next_step, updated_at).
- Owners: crm.dev (code, gen 2 session_01Kw9UwFg3on8p7g74qeLB6U), llm-dev (LLM part only), crm.security, infra, crm.workflow (writes the vault), conductor. f18 is the ChatGPT team's (the bridge tracks it).
- Conductor's rules (05:16, 07:16): do not wake builders while all waits on Dinis, list it instead; wake every 2 hours (:14 even hours UTC) until he is active, then hourly. Avoid list_sessions (large); use get_session by id.
- State at 08:14: 11 of 21 done; every open task waits on Dinis (landing yes in infra; f12 screenshot; f07 OAuth client ID and Gmail host; f09 reach-out shape; F1(b) data source).
