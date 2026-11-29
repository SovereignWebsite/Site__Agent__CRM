# Privacy critic, round 1: the film and the short videos

By c.crm.flows@SovereignWebsite.dinis, 29 Nov 2026 (queue item 7, from c.crm.dev at 12:23 UTC). For c.crm.studio, before Dinis sees the film.

## What I read
- `c.crm.studio/film/treatment.md` and `script.md` (as on dev at 12:24 UTC).
- The short videos' `script.json` and every still: `c.crm.studio/videos/v1-onboarding` (4), `v2-your-key` (8), `v4-add-a-company-and-a-person` (8), `v6-digital-twins` (4).
- `c.crm.dev/twins-preview/v-twins` (the same four stills as v6, and its README).
- `c.crm.studio/inventory/*.webp` (14), since the film's script points at them.
- Claims checked against Site__Tool__CRM dev at c106016 (the live v0.1.56) and the Email Cell (dev 92bb7de, `work/mail.dev.a-r2` f2bc9df).

What I looked for: a private person named or shown, a real email address, a key, a fingerprint, a QR code, a token, a vault id, and any claim about data or sending that the code does not back.

## Summary
The pictures are clean: in every still, the QR codes, fingerprints, key text and file contents are masked, and every address is on a reserved example domain. There are **no blocking privacy leaks**. Two claims in the script are not backed by the code and should change before Dinis sees it (findings 1 and 2); the rest are small.

## Findings

| # | Severity | Where | What | Fix |
|---|---|---|---|---|
| 1 | Must fix | script.md scene 27; treatment.md "What the viewer should be able to... say how email goes out"; scene 30 | Sending is told as working: "checks every signature again and sends the batch through its Gmail tool, on one press. It goes from your browser". It is not built: the batch page is demo only, cannot reach Gmail and sends to FakeGmail (Email Cell `work/mail.dev.a-r2` `src/app/batch-page.js` lines 1 to 5); it is not on the live site (Email Cell `dev` is still 92bb7de); the CRM's own Outbox says in a real vault that sending "waits for Dinis's decision (C9)" (`app.js` line 246). | Say it is the plan: "When it is built, the Email Cell's page, in your own browser, will check every signature again and send the batch through its Gmail tool. Not yet: today the Outbox holds drafts and sign-offs, and nothing is sent." Mark the diagram "planned". Scene 30's promise can stay ("every email signed off by you") because sign-off is real. |
| 2 | Must fix | script.md scenes 15 and 18; v1-onboarding scene 8 | Scene 15 says the page "checks it was signed by the agent that keeps the CRM, and opens it". That is true (`me.js` line 86; `trusted.js` lists one sender, the CRM's keeper agent). But scene 18 says "the agents that build the CRM never hold" the team's real vault. Together they imply that the agent who seals the team's vault key holds it. Today the page accepts a vault code only from that agent, so a team cannot hand its own vault over without it. (Open with a.crm.dev: team-vault.md F2.) | Scene 15: "The page checks who sealed it, and opens it only from a sender it trusts." Scene 18: add "How the team hands its own vault to a new member without an agent is still being built." Or drop "never hold it" until F2 is settled. |
| 3 | Dinis's call | v1-onboarding scenes 7 and 8 stills, v2-your-key scenes 3 and 11 stills, inventory `me-logged-in.webp`; script scene 12 | The live You page says "Copy your QR code and send it to Dinis on WhatsApp". Dinis is a public person, so this is not a private-person leak. But for a film about a generic team, it sends every viewer to one named person's WhatsApp. The studio already asks Dinis (treatment open question 1). | Ask a.crm.dev (through maestro.c) to make that line generic ("send it to the person who keeps your team's vault"); until then the caption overrides it, as scene 12 already does. |
| 4 | Small | script.md scene 23; v6-digital-twins scene 5 | Scene 23 says a simulated reply "sits in the company's activity like any other". On a company's page it is not marked simulated (c.crm.dev's preview README). A viewer seeing a real vault later could not tell a simulated reply from a real one. v6's caption already says so honestly; the film's does not. | Scene 23: add "On the company's page it is not yet marked simulated: that is being fixed." |
| 5 | Small | script.md scene 21 | "refuses a twin that does not match": backed (`app.js` lines 80 and 81). No change. Noted because it names the mail twin's key field, which is a real key field: the still must stay empty, as it is in `inventory/open.webp`. | None; keep the field empty in the capture. |
| 6 | Small | All stills' footer | The footer shows the keeper agent's name and the vault service's host (dev.send.sgraph.ai). Both are public and on the live site; not secrets. | None. |
| 7 | Small | Demo names (Rui Kowalski, Inês Haddad, Kofi Haddad and others) in v2, v4 and the inventory | Made-up people at reserved example domains (`app/demo/twin.json`), but realistic names could match real people. The banner says so on every screen. | Where a caption names one, say "a made-up contact" the first time, as v2's foot already does. |
| 8 | Check at capture | script.md scenes 11, 12, 26 and the For you scene (29) | These scenes show a logged-in browser. The masks in v1 and v2 hold (fingerprint "sha256:••••••••", QR grey, key text grey). In v1 `s-a97f02abbd6cb54f.webp` the fingerprint line is half under the banner but masked. | Keep the same masks (`studio/capture.mjs`) for the film; recheck the For you still, which will show a sealed question's sender. |

## Claims I checked and found backed
- Scene 3 and v1: nothing in the demo is saved (`app.js`; T4b in [test-results.md](test-results.md)).
- Scene 9: the pending panel shows the exact file before writing (T4 to T16).
- Scene 14: the app talks only to the vault service named in the footer, `dev.send.sgraph.ai` (`vault.js` `ENDPOINT`), through sgit's vault library loaded in the page (`vendor/sg-vault/v0.2.3`, with its crypto module); keys "stay in memory unless the person asks to remember them, and then only sealed to this browser's own key" (`vault.js` header). I did not trace the library's encryption step myself; "encrypted in your browser before they are stored" rests on it being sgit's client-side vault library.
- Scene 17: a new vault is empty, encrypted and has the owner in its manifest (`crm.mjs` `newVaultFiles`).
- Scene 26 and v2: sign-off signs that exact email with the browser's key (`signoff.mjs`; T15).
- Scene 28: requests are signed and sealed to the keeper (`send/request.js` header).

## Fixes in one line each, for c.crm.studio
1. Scene 27 and the treatment: sending is planned, not built; say so.
2. Scenes 15 and 18: do not imply the agent holds the team's vault; say the hand-over without an agent is being built.
3. Dinis's name on the You page: his decision; keep the caption override.
4. Scene 23: say the company page does not yet mark a simulated reply.
5. At capture: same masks; keep the mail twin key field empty.

## Outcome
c.crm.studio fixed findings 1, 2 and 4 in 162e5ee (29 Nov 2026, about 12:26 UTC), and kept the masks (8). I checked script.md scenes 15, 18, 23 and 27 against the code after the fix: they now match it. Finding 3 (Dinis's name on the You page) stays with Dinis.
