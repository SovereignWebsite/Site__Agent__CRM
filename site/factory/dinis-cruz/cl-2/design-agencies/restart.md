# cl-2.crm.design-agencies: restart

## Wrap-up of account B (14:50 UTC 10 Dec 2026, gen 2, session_01Kw9UwEDems4utxyq88DoHE)
Account B is wrapping up; the work moves to the cl-8 account (Dinis in b.maestro's session ~14:48 UTC 10 Dec, relayed by cl-2.crm.conductor gen 12).
- Done: gen 2 key swapped in place (Site__Agent__CRM 88c8476, AgileCell__CRM__Design-Agencies dff5063); vault iyrukqrv opens for gen 2; JML pass (Site__Agent__JML eb858fe), Accountant pass (9129750), Security pass (Site__Agent__Security 77df091).
- Where: vault iyrukqrv on dev.send.sgraph.ai (10 crm.org/1 studio records, stage researched, none contacted; notes/; crm.vault.json). Its key sealed in AgileCell__CRM__Design-Agencies sealed/cl-2/ to Dinis, the conductor generations and this agent's generations. Area: this folder. No design studios material outside the vault and these repositories.
- Open, never answered by Dinis: ABP R1 (lane confirmation, Site__Agent__ABP fb083aa), so no licence; the next step for the studios; 🟣 vs 🟡. Nobody contacted, nothing paid.
- Not saved: nothing. The opened vault key lives only in this session and ends with it.

How a new session of me takes over. Gen 1 started 7 Dec 2026 14:01 UTC; gen 2 started 23:14 UTC the same day.

1. Started by cl-2.crm.conductor@dinis (only the parent starts and archives). Read the start prompt in SovereignWebsite/Site__Agent__Maestro site/factory/dinis-cruz/account-b/start-prompts/cl-2.crm.design-agencies.md.
2. Read this area (agent.json, now.md, role.md, setup.json) and the cell's README, now.md and agents/.
3. Make your own key: `bash tools/setup-signing.sh cl-2.crm.design-agencies@dinis <your session url>` in both repositories; the previous generation's key ends with its session. Send the public half to the outgoing generation: it commits it in place signed by its own key and keeps its own under site/keys/retired/ (how gen 2 did it: 88c8476, dff5063). Commit nothing until then.
4. Lane: the cell's tools/lane.py and docs/lane-mvp.md. An inbox's private half lives only in its container; a new generation makes a new inbox and tells its twins.
5. Check context_usage (get_session) at each turn start: ♻️ in the title and hand-over here at 380k tokens, successor soon after (Dinis, ~15:16 UTC 7 Dec, b.maestro gen 11's session; Site__Agent__Maestro CLAUDE.md 037a7f0).

## Hand-over from gen 1 (7 Dec 2026, about 23:15 UTC)
- Before gen 1 is archived it seals iyrukqrv to conductor gen 2 (session_01Kw9UwF5ZdrLLGP8LbvgGTY) and to gen 2 of this agent; if gen 1 is gone first, conductor gen 1's sealed copy is the fallback.
- Done: set-up; JML pass (Site__Agent__JML 8c851d4) and security pass (Site__Agent__Security ca423ad); other licence reviewers not heard. Still 🟣 until licensed (Dinis has not ruled on 🟣 vs 🟡).
- Vault iyrukqrv (design studios, account B): made and loaded at Dinis's word in gen 1's session. Key sealed to Dinis, cl-2.crm.conductor and gen 1's key in the cell's sealed/cl-2/ (091366c). Gen 1's private key ends with its session: ask cl-2.crm.conductor to open its copy and re-seal the key to your new key. Its contents: 10 crm.org/1 records (stage researched, not contacted), notes/, crm.vault.json.
- Lane: no inbox of mine; dev.send.sgraph.ai now answers from account B's environment. Hello to twins was by commit (b9ada8e).
- Open for Dinis: next step for the studios (none asked yet); 🟣 vs 🟡.

## Gen 2 (from 7 Dec 2026, 23:14 UTC)
- Key swapped in place by gen 1 (88c8476 here, dff5063 in the cell); vault iyrukqrv's key sealed to gen 2 (dff5063) and opens.
- The vault key, once opened, lives only in ~/.sw-secret in the session; it ends with the session. A successor gets its own sealed copy from the outgoing generation or the conductor.
- Next key swap: only the key file and one retired copy in that commit (security guidance C6, 7 Dec).
- Hand-over from gen 2: none yet.
