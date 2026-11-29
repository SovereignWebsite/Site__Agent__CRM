# c.crm.flows: now

Updated 2026-11-29T12:25Z. Workflows role of the account C CRM cell ([../README.md](../README.md)); queue: [../board/queue/c.crm.flows.md](../board/queue/c.crm.flows.md); Dinis's scope: [../decisions.md](../decisions.md).

## Done
- Item 1: key published (site/keys/c.crm.flows.json, signing sha256:ba3250cc830d11e6); this folder.
- Item 2: [workflows.md](workflows.md): 17 workflows, simplest first. 11 work today, 3 partly, 3 not yet.
- Item 3: [team-vault.md](team-vault.md), rewritten to Dinis's scope of 11:18 UTC: the public test vault (P1 to P9) and the generic follow-up team's vault, which the agents never hold (F1 to F7); sending from the browser only. C9 quoted (a proposed ABP line in mail.conductor.a's plan; its request D-A to D-E is not on the decisions site; D1 is, queued). Four browser options; recommended (proposal): the Email Cell's batch page reading the CRM's drafts/ and writing sent/ (O3); copying by hand (O1) only as a stop-gap for a test message in the public test vault. D1 and C9 put to Dinis in one line each (section 1d). Eight gaps for member-to-member notes.
- Item 4: [test-plan.md](test-plan.md): 27 tests in four stages: the demo (T1 to T13), the demo logged in (T14 to T18), the public test vault (T19 to T24), sending from the browser only on Dinis's word (T25 to T27). Not run yet.

- Item 5: [test-results.md](test-results.md): stages 1 and 2 run on the live demo (v0.1.56, c106016) with [runs/stages-1-2.js](runs/stages-1-2.js): 16 pass, T17 blocked (no synthetic users in the demo), T18 not run (needs a sealed code from an untrusted key). Three findings for a.crm.dev.
- Item 6: [playbook.md](playbook.md): a plain how-to for a generic Web Summit follow-up team (day one, the daily loop, the weekly review, not built yet), each step naming the screen; a draft for c.crm.dev's page under the CRM's how-to.
- Item 7: [privacy-critic-1.md](privacy-critic-1.md): the film and short videos checked for privacy and unbacked claims. Stills clean (all keys, QR codes and file contents masked; reserved domains only). Two must-fix claims: sending told as working (scene 27), and the vault hand-over implying the agent holds the team's vault (scenes 15 and 18).

## Open
- T17 can run once the demo with made-up team, agents and synthetic users (branch crm-c/demo-twins, b982bd2, per c.crm.dev) is merged and live.
- Stage 3 waits on the public test vault (P1) and a human with a browser.
- workflows.md predates the People page and Reply as them (found in c.crm.studio's inventory); add them at the next revision.
