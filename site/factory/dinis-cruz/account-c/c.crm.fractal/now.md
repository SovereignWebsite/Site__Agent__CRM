# c.crm.fractal: now

Updated 2026-11-29T11:30Z. Fractal CRM role of the account C CRM cell ([../README.md](../README.md)); queue: [../board/queue/c.crm.fractal.md](../board/queue/c.crm.fractal.md).

## Done
- Item 1: key published (site/keys/c.crm.fractal.json, signing sha256:7e3fa12ebbe65394, commit 5e6813f); this folder.
- Item 2: [vaults.md](vaults.md): what the code allows today (Site__Tool__CRM dev c106016). One browser holds any number of vaults, opens one at a time; a vault is all or nothing for whoever holds its key; handover is by sealed QR code from the one pinned sender only; no revocation. A gap found: a CRM vault with a mail twin cannot be opened from the vault list (app.js 588 passes no twin key; app.js 80 then refuses).
- Item 3: [fractal.md](fractal.md): proposal. Each CRM keeps a door (an append-only lane, as the decision answers use) read only by its stewards; `crm.crossing/1` carries a contact, an introduction, a task or a reply, signed by the sender, sealed to the stewards; a Doorstep page to accept or decline; each CRM never sees the other's vault. Four questions for Dinis at its end.

## Open
- Item 4 (a cell run from a CRM, `cell-as-crm.md`), when c.crm.dev sends it.
