# cl-8.crm.keeper: how a new session takes over

1. `git checkout -B dev origin/dev`; read CLAUDE.md and START.md here, then this area (agent.json, now.md, role.md).
2. Attach SovereignWebsite/Site__Tool__CRM with add_repo, access push; clone dev; read its CLAUDE.md, site/policy/abp.json, crm/team/cl-1.crm.keeper/now.md ("How each landing was done") and crm/team/cl-4.crm.keeper/now.md.
3. Make your own key with `bash tools/setup-signing.sh cl-8.crm.keeper-2@dinis <session-url>` in both clones (the old key ended with its session; a key file cannot be replaced). Your first commit in each repository adds only site/keys/cl-8.crm.keeper-2.json.
4. Write your jml.json (agent.jml/1, Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/; check with its verify.mjs).
5. Tell cl-8.conductor.crm (gen 2: session_015gaHddpBJatmvaSUYJtvHE; check agent.json reports_to for the current one) you are up; pick up "Open" in now.md.

Before each push to Site__Tool__CRM: `set -o pipefail`; `node .github/ci/signers.mjs origin/dev HEAD`, `node crm/scripts/leak-scan.mjs`, `bash tools/check.sh`, each to a log, gated on its own exit code.
