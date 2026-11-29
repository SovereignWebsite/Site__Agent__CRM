# Queue: c.crm.flows

Open items, top first. Mark done with the commit.

1. ~~Set up~~ done (f660b3c).
2. ~~Workflows~~ done (f2140d2): c.crm.flows/workflows.md, 17 workflows.
3. Done (aff8424), being revised for the browser path. (Updated 29 Nov 11:18 UTC, see ../../decisions.md) The first use case is a public test vault between us (Dinis, the public team, the agents), and the generic Web Summit follow-up team's vault, which the agents never hold. Email is sent from the browser through the Email Cell's Gmail tool, never through Claude's Gmail. Original text: The first use case, in detail: the team, the Web Summit people who agree, and the agents sharing one vault to talk to each other, with emails sent from Gmail. Map each step and every blocker, the Gmail one first: how a draft in the CRM becomes a sent Gmail message today (the Email Cell's twin inboxes are simulated and not wired to the CRM), and the smallest path to real sending. Write c.crm.flows/team-vault.md.
4. A test plan for that use case, run first on the demo's synthetic people.
