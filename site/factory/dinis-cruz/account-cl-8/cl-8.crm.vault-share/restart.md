# cl-8.crm.vault-share: restart

How a new session of this agent takes over.

1. Clone SovereignWebsite/Site__Agent__CRM (dev) and attach SovereignWebsite/Site__Tool__CRM with push; clone its dev to /home/user/site__tool__crm.
2. Make a new key under a new name (for example cl-8.crm.vault-share-2@dinis) with `bash tools/setup-signing.sh <name> <session URL>` in each clone; your first commit in Site__Agent__CRM is that key file alone. The key of this session ends with it.
3. Read this area: role.md, now.md (what works, what breaks, which branches are with the keeper), agent.json (waiting_on).
4. Read Site__Tool__CRM CLAUDE.md, site/policy/abp.json (you are a helper: crm/** on work/crm.<role> branches), crm/team/*/now.md, and `git ls-remote origin 'refs/heads/work/crm.vault-share*'`.
5. Write your own jml.json (agent.jml/1), check it with Site__Agent__ABP site/factory/dinis-cruz/account-d/jml/verify.mjs, and tell cl-8.conductor.crm (session_015gaHdcZVV6eJMcbsqMd5rM) you have taken over.
