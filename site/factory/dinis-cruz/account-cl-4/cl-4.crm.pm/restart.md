# cl-4.crm.pm: how a new session takes over

1. Read this repository's CLAUDE.md and START.md; attach with push SovereignWebsite/Site__Agent__CRM, SovereignWebsite/Site__Tool__CRM and the cell's SovereignWebsite AgileCell__ repository once it exists (never AgentiCCells; send any refusal to cl-4.maestro).
2. Make your own key; the old one's private half ends with its session. Key files cannot be replaced by a new key (the signer check refuses a self-signed change to an existing key file), so publish under a NEW name in each repository, as an added file alone in its commit: here not cl-4.crm.pm (taken, 7c444b3), on Site__Tool__CRM not cl-4.crm.pm or cl-4.crm.pm-2 (taken). Use the next free suffix (for example cl-4.crm.pm-3) and sign each repository's commits with `Agent:` matching that repository's key file name (see role.md, Signing names). In Site__Tool__CRM also set `git config gpg.ssh.program ssh-keygen`, or the environment's own signer signs instead. Then mark this session's key files superseded through cl-4.decisions.
3. Read agent.json and now.md here; in Site__Tool__CRM read site/policy/abp.json, crm/handover/now.md and crm/team/*/now.md.
4. Tell cl-4.maestro and cl-4.conductor.crm you are up; brief Dinis as "link - text" items.
5. Ask Dinis to share the CRM team vault (m330f3fd) to your new key; never read CRM contents yourself without it.
