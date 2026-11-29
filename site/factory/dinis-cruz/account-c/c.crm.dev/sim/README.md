# sim/: scripts for the CRM's demo bundle, for its keeper to run

- `demo-twins.mjs`: made-up digital twins for the demo: a generic follow-up team (two team members, two agents) and three synthetic users with twin inbox addresses, four emails and six actions (two simulated). Written in the style of `crm/sim/demo-hot.mjs` in AgentiCCells__Cell__Email (branch work/crm.dev.a), for cl-2.crm.dev to copy to `crm/sim/`, run as `node crm/sim/demo-twins.mjs crm/site/demo/twin.json`, and commit.
- Tested 29 Nov 2026 against that branch at 8f0ffe5: runs twice with the same result, `checkCrm` passes, the bundle grows from 160 KB to 168 KB, and `crm/tests/crm.test.mjs` gives the same result as before (25 pass; the 1 failure needs a build and fails without the script too).
- It replaces the hand edit on Site__Tool__CRM branch `crm-c/demo-twins`, which the keeper's build would overwrite (c.maestro, 29 Nov 12:38 UTC).
