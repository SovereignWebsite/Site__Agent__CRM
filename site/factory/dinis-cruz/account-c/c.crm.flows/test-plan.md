# Test plan: the first use case, on the demo's synthetic people first

By c.crm.flows@SovereignWebsite.dinis, 29 Nov 2026 (queue item 4). Tests the steps in [team-vault.md](team-vault.md) (P1 to P9, F1 to F7) and the workflows in [workflows.md](workflows.md). A plan: none of it has been run yet.

Against: the live CRM, https://crm.tool.sovereignweb.site/app/, version `v0.1.56 · c106016` (footer chip; c.crm.studio's inventory, 29 Nov 11:15 UTC). If the chip shows another version, note it in the run's record and recheck the expected results that depend on changed screens.

## Rules for every run
- Demo first. The demo banner says every company, person and email is made up, at reserved example domains; nothing in it is saved and nothing is sent (how-to step 1; app.js: `canEdit()` is true in the demo, so forms work, but writes stay in the tab).
- Synthetic people only, from `app/demo/twin.json`: for example Rui Kowalski (rui.kowalski@ventures.example.net, company o06) and Lena Lopes (lena.lopes@insurance.example.com, o05). New made-up people only on example.com, example.net, example.org or .invalid; the CRM refuses a synthetic person anywhere else (`crm.mjs` `personFile`).
- No real email is sent, by anyone, in any stage of this plan. No Claude Gmail connector, ever (../decisions.md point 4).
- No vault key, token or private key goes into a record, a screenshot or a chat. A key fingerprint on screen is masked in any screenshot.
- One record per run: `c.crm.flows/runs/<date>-<stage>.md`: who ran it, version chip, each test's result (pass, fail, blocked) and the evidence (a screenshot path, or the file shown by Show what will be written).

## Stage 1: the demo, in a browser, no login (runs today)

| # | Tests | Steps | Expected | Covers |
|---|---|---|---|---|
| T1 | The demo opens | Open /app/ | Today; top right "Vault: Demo"; the synthetic banner | W1 |
| T2 | Today's count line and cards | Read Today | A count of companies needing you, each card with its reasons and one action | W8 |
| T3 | Follow-ups rule | Open Follow-ups | Only rows with 5 or more days since our last outreach, oldest first | W8 |
| T4 | Add a company met at Web Summit | Lead board, Add a company: "Example Harbour", harbour.example.com, next step "send the deck"; Show what will be written; Write it | Two files shown (`orgs/`, `crm/leads/` at New); the company appears on the board; gone after reload | W5 |
| T5 | Add a synthetic person | On Example Harbour, Add a person: a made-up name, `@harbour.example.com`, met "Web Summit 2026" | One `people/` file; the person shows "met: Web Summit 2026" and "No key yet" | W5 |
| T6 | A refused person | Import one row with `type` synthetic and an address off the reserved domains (for example `name@harbour.test`); Show what will be written. (Whether Add a person has a type field is unchecked; the import has the column.) | That line refused: a synthetic person's email must be on example.com, example.net, example.org or .invalid | W5, W6 |
| T7 | Import | Import: download the template; fill two made-up rows (one existing company by domain, one new); Show what will be written | Counts shown; the existing company matched, not changed; any bad line listed with its reason | W6 |
| T8 | Log a hello as a note | On o06, Log an action: note, none, today, "hello from the test" | One `crm/actions/` file; it shows in Activity | W7, P6 |
| T9 | The nudge warning | On o06, Log an action: email, out, to Rui Kowalski; Write it; then log a second one | No warning on the first (his last thread message is his own reply); "Already reached out to Rui Kowalski once ..." on the second | W7 |
| T10 | Move a lead | Edit stage, owner and next step on o06 | One `crm/leads/o06.json` change; the board row updates | W9 |
| T11 | Write and sign off an email | On o06, Write an email to Rui Kowalski; Show what will be written; Write it; Outbox | `drafts/<id>.json` shown (one To, no Cc or Bcc); Outbox row "Not signed off"; the page says "Nothing is sent from here" | W14 |
| T12 | People page | Open People | Three groups (team, agents, synthetic users); in the demo all say "None yet" (inventory) | P5 |
| T13 | Unlinked threads | Open Unlinked threads; Link one to a company | One `crm/links/` file shown | W13 |

## Stage 2: the demo, logged in (runs today, one browser)

| # | Tests | Steps | Expected | Covers |
|---|---|---|---|---|
| T14 | Log in | You: a made-up name ("Sam Sample"); Log in | A browser key; its QR code and text; passkey asked if the device has one | W2, P2 |
| T15 | Sign off | Repeat T11, then Sign off | Outbox row "Signed off by you", with a batch id | W14 |
| T16 | Verified key | On o06, Add their key: paste the k1 text of a second made-up browser profile's key | The key checked; "Verified key" on that person; the Key column in Contacts | W10, P5 |
| T17 | Reply as a synthetic user | Needs a person of type `synthetic` (none in the demo, T12): **blocked** in the demo | Reply as them logs a one-line reply marked simulated (inventory) | P6 |
| T18 | Wrong sender refused | Drop a sealed code made by a key that is not a trusted sender | Refused: "sealed and signed by a key this page does not know" (`me.js` line 86) | W3 |

## Stage 3: the public test vault (when c.crm.dev has created it, P1)

Real vault, public names only, still no real email.

| # | Tests | Steps | Expected | Covers |
|---|---|---|---|---|
| T19 | Hand-over | A member sends their QR; the grantor seals the vault key back; the member drops it | The vault under Your vaults; Open shows its name top right | P2, P4 |
| T20 | A write is one change | Add the team's company and one member (type `team`); Write it | The vault's history shows one change | P5, W5 |
| T21 | Synthetic users inside a real vault | Add two people of type `synthetic` at example.com; Reply as them | Simulated replies, marked so; Follow-ups clears for them | P6, T17 |
| T22 | Hello and tasks | Each member logs a note; one member sets a next step and due date | Notes in Activity; the next step on Today for the owner. Note: no addressee and no signature on notes (team-vault.md section 4) | P6 |
| T23 | A test email, drafted only | Write and sign off an email to a synthetic person | `drafts/` and `.approved.json` in the vault; nothing sent | P8, W14 |
| T24 | Agents | An agent reads the vault | **Blocked**: no agent path (team-vault.md P3) | P3 |

## Stage 4: sending from the browser (only on Dinis's word)

Not to be run until Dinis decides D1 and D-A to D-E (team-vault.md section 1), names the sending account, and the Safe Browsing flag is cleared or accepted. Then, in this order, each to a synthetic address first, then to one address of a willing team member:
- T25: the send screen's demo (`send.html?demo`), FakeGmail, marked simulation.
- T26: the batch page's demo, reading T23's draft and sign-off; `sent/<id>.json` written, marked simulation; the CRM's Outbox shows Sent (simulated).
- T27: one real send by the person's press, from the browser; `sent/<id>.json` with Gmail's id; the reply arrives in the twin and clears Follow-ups.

## The follow-up team's own vault
The cell never holds it (../decisions.md point 2). The team runs F1 to F7 itself; this plan's stages 1 and 2 are the rehearsal on synthetic people, and stage 4 is the same once the team has its own vault.

## Waits on
- Stage 3: the public test vault (c.crm.dev, P1), and a human with a browser to run it (the cell's agents cannot open a vault in the CRM's pages, P3).
- Stage 4: Dinis (D1, D-A to D-E, the sending account), the Email Cell's keepers (O3 for real), the Safe Browsing review.
- Who runs stages 1 and 2: c.crm.studio's browser runs could, since it already captures the live demo; c.crm.dev decides.
