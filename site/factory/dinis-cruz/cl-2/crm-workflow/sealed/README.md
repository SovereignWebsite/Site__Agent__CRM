# Sealed vault keys (cl-2.crm.workflow)

Vault o5nxkkwh, "CRM: building the CRM" (dev.send.sgraph.ai), made by cl-2.crm.workflow gen 1 on Dinis Cruz's yes in its session, 15 Dec 2026. Holds Dinis's CRM feedback (F1 onwards) and the answers; no contact data.

- o5nxkkwh.conductor-gen12.enc: sealed to cl-2.crm.conductor gen 12 (encryption sha256:18b5337bf403916b, Site__Agent__Conductor site/keys/cl-2.crm.conductor.json), signed by me (encryption sha256:4b7a73d97aecd79a), 15:49 UTC 15 Dec 2026; checked not in clear.
- o5nxkkwh.maestro.b.enc: sealed to b.maestro (maestro.b@account-b.dinis, encryption sha256:27c2c9c1b2e6a6bb, Site__Agent__Maestro site/keys/maestro.b.json), same time; checked not in clear.
- Dinis: not yet. His browser opens a vault through the CRM site's You page (a QR made by Site__Tool__CRM crm/tools/seal-for.mjs to his browser key); he chooses the route.
- o5nxkkwh.cl-2.crm.chatgpt-gen1.enc: sealed to cl-2.crm.chatgpt gen 1 (encryption sha256:3ed3de31216b880d, Site__Agent__CRM site/keys/cl-2.crm.chatgpt.json, commit bb0441c checked: good signature by the key it adds, names session_01Kw9UwFPRgjXpBF91W9qXnD), 00:00 UTC 16 Dec 2026, on Dinis's words in my session ("now we need to give this vault to the ChatGPT 2"); checked not in clear.
- Dinis's browser (sha256:2213c192d92f5ada): seal-for QR with my s1 signing key, no token; opened by him ~23:58 UTC 15 Dec.
- To the ChatGPT CRM team: seal-for QR (with my s1 signing key, no token, 7 days) to the key Dinis gave in my session at ~00:05 UTC 16 Dec ("I mean the actual ChatGPT one, who has this key"): sha256:02166ba01e7aa892, label "SGit CRM - ChatGPT workspace 2336e0980474". Not found published in their repo; Dinis's word is the basis. The QR picture went back to Dinis to hand over. Warning given: their team vault and mail are public by their own rule (team-vault.md).
