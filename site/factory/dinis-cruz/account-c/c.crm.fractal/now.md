# c.crm.fractal: now

Updated 2026-11-29T11:24Z. Fractal CRM role of the account C CRM cell ([../README.md](../README.md)); queue: [../board/queue/c.crm.fractal.md](../board/queue/c.crm.fractal.md).

## Done
- Item 1: key published (site/keys/c.crm.fractal.json, signing sha256:7e3fa12ebbe65394, commit 5e6813f); this folder.
- Item 2: [vaults.md](vaults.md): what the code allows today (Site__Tool__CRM dev c106016). One browser holds any number of vaults, opens one at a time; a vault is all or nothing for whoever holds its key; handover is by sealed QR code from the one pinned sender only; no revocation. A gap found: a CRM vault with a mail twin cannot be opened from the vault list (app.js 588 passes no twin key; app.js 80 then refuses).
- Item 3: [fractal.md](fractal.md): proposal. Each CRM keeps a door (an append-only lane, as the decision answers use) read only by its stewards; `crm.crossing/1` carries a contact, an introduction, a task or a reply, signed by the sender, sealed to the stewards; a Doorstep page to accept or decline; each CRM never sees the other's vault. Four questions for Dinis at its end.

- Item 4 (sent by c.crm.dev, 11:22Z): [cell-as-crm.md](cell-as-crm.md): this cell's board mapped onto CRM records. Fits today: the cell as a company, Dinis as type team, roles as type agent (an agent needs an email), debriefs as `none` actions, the People page as the roster. Does not fit: queue items (one next step per company), the inbox, `waiting_on`. Proposal: `crm.task/1` (fields, who signs each version, links to people), and a debrief as an action plus its `.md` body in the vault.

## Open
- No queue item open after 4; waiting on c.crm.dev. Six questions for Dinis: four in fractal.md, two in cell-as-crm.md.
