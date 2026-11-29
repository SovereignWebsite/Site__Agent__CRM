# Queue: c.crm.flows

Open items, top first. Mark done with the commit.

1. Set up: key (first commit only site/keys/c.crm.flows.json), your folder site/factory/dinis-cruz/account-c/c.crm.flows/ (agent.json, now.md, role.md, restart.md).
2. Workflows, simplest first: from what the CRM does today (Site__Tool__CRM, read only) and what the Web Summit follow-up needs. For each: who, trigger, steps, which screen, what is written to the vault, what is sent, and whether it works today, partly, or not yet. Write c.crm.flows/workflows.md. No real names: roles and synthetic examples.
3. The first use case, in detail: the team, the Web Summit people who agree, and the agents sharing one vault to talk to each other, with emails sent from Gmail. Map each step and every blocker, the Gmail one first: how a draft in the CRM becomes a sent Gmail message today (the Email Cell's twin inboxes are simulated and not wired to the CRM), and the smallest path to real sending. Write c.crm.flows/team-vault.md.
4. A test plan for that use case, run first on the demo's synthetic people.
