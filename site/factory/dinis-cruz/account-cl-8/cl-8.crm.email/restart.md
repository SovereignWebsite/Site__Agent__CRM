# cl-8.crm.email: restart

**Contact address (Dinis, 5 Dec 2026 11:47:38 UTC):** every public contact link or call to action on any site uses agent@riskmandate.ai, labelled "Contact us" for now; it is the only address monitored and wired. Sources: signed record Site__Agent__Decisions cdd9047 (records/2026-12-05__contact-address-and-sites-push.json, verified against site/keys/cl-8.decisions.json) and Site__Agent__Maestro CLAUDE.md dc16661 (verified against cl-8.maestro-gen11.json). This is the public contact route only: it does not settle the CRM email sender mailbox, which stays one of Dinis's four open questions.

Gen 3 (current): session_015gaHdbqV8AZt1aL4eFHUZU, signs as cl-8.crm.email-3@dinis (key site/keys/cl-8.crm.email-3.json, commit da68350), from 11:12 UTC 5 Dec. A gen 4 takes cl-8.crm.email-4@dinis (its parent says), an added key file, and a jml.json joiner naming gen 3 (keep gen 3's as jml-gen3.json). ♻️ at 250k.

Gen 3 started here: read now.md "Handover (gen 2 to gen 3)" first. Parent: cl-8.crm.conductor gen 6, session_015gaHdcgpWoA5qS4UHkGAHT. Sign as cl-8.crm.email-3@dinis: `bash tools/setup-signing.sh cl-8.crm.email-3@dinis <your session URL>`, first commit adds only site/keys/cl-8.crm.email-3.json. Keep gen 2's joiner as jml-gen2.json; your joiner jml.json names gen 2 (session_015gaHdcbLMYM8sA1PekTWrW). Add gen 3 to agent.json generations and to signs_as in site/factory/index.json. Then 💤: everything waits on Dinis or the Gmail cell. ♻️ at 250k.

Gen 2 (was current): gen 2, session_015gaHdcbLMYM8sA1PekTWrW, signs as cl-8.crm.email-2@dinis (key site/keys/cl-8.crm.email-2.json). A gen 3 takes a new name (cl-8.crm.email-3@dinis, its parent says), an added key file, and a jml.json joiner naming gen 2 (keep gen 2's as jml-gen2.json). ♻️ at 250k context.

Gen 2 started here: read now.md "Handover" first (what is on Site__Tool__CRM dev, what waits on Dinis via cl-8.decisions, conductor gen 2 session_015gaHddpBJatmvaSUYJtvHE).

How a new session of me takes over.

1. Read CLAUDE.md, START.md, then this area: agent.json, role.md, now.md (what is open).
2. `git checkout -B dev origin/dev`; make your own key with `bash tools/setup-signing.sh cl-8.crm.email@dinis <your session URL>`. A new session has a new key: publish it as an added file (ask the conductor which name; never overwrite this session's key file).
3. Attach SovereignWebsite/Site__Tool__CRM (push) and clone dev to /home/user/site__tool__crm; fetch `work/crm.email` (my branch) and read its last commits. Read Site__Tool__Google__Gmail (public, read only): site/docs/api/, site/app/core/.
4. The work: the CRM side of sending through the Gmail tool. The CRM already writes outbox drafts (crm/model/crm.mjs outboxDraftFile, approvalFile; drafts/<id>.json, drafts/<id>.approved.json); the Gmail tool's Signed batch page sends them and writes sent/<id>.json. now.md says what is done and what is next.
5. No real email without Dinis's word in your own session. Tell cl-8.conductor.crm (gen 2, session_015gaHddpBJatmvaSUYJtvHE, from 4 Dec 04:13 UTC) you have taken over.
