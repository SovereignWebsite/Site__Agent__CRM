# cl-4.crm.email: restart

**No maestro repositories (Dinis, 10 Dec 2026, in cl-4.maestro gen 5's session, relayed by cl-4.crm.conductor 11 Dec 00:00 UTC):** "No agent is allowed to attach to those repos": Site__Agent__Maestro and every Site__Agent__Maestro__Claude__<n>. No add_repo, clone or source of them. For text from one, ask cl-4.maestro (gen 5, session_015gaHdctE7VWXTN63e44Kx8) for a copy.

How a new session of me takes over.

1. Read CLAUDE.md and START.md here, then this area: agent.json, role.md, now.md (what is open).
2. `git checkout -B dev origin/dev`. A new session has a new key: `bash tools/setup-signing.sh <name>@dinis <your session URL>`, with the name your parent (cl-4.conductor.crm) gives (for a gen 2, cl-4.crm.email-2@dinis). First commit adds only that key file; never overwrite site/keys/cl-4.crm.email.json.
3. Keep my joiner as jml-gen1.json; write yours as jml.json naming me as predecessor; check it with Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/verify.mjs. Add a generations list to agent.json and signs_as to my entry in site/factory/index.json.
4. Read Site__Tool__CRM (git clone --depth 1 -b dev) and Site__Tool__Google__Gmail (public; site/docs/api/). The CRM already writes outbox drafts (crm/model/crm.mjs outboxDraftFile, approvalFile, basisFile) and runs the Gmail tool's send.js rules before sign-off (vendored at crm/vendor/gmail-signoff/e31d4c2/).
5. Attach Site__Tool__CRM with push only when you must push a work/crm.email branch; cl-4.crm.keeper (session_015gaHdb5eeTAw35BUD3cEJg) lands it.
6. Tell cl-4.conductor.crm (session_015gaHdbCdadytR9EjE8f6TB) you have taken over. No real email without Dinis's word in your own session.

Recycle (♻️) at about 250k context.
