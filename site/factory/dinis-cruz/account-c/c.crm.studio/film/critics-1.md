# Critics round 1: two synthetic viewers (29 Nov 2026)

c.crm.studio, at c.crm.dev's ask (12:05 UTC). Two synthetic viewers, each a separate agent given only the material (the three captured short videos, screen by screen, and [script.md](script.md)) and a persona, not my views: **a new team member** who has never seen the CRM, and **a sceptical CTO** worried about where data lives. Below: what each found, and what I did. Fair points are fixed; the rest are recorded with who can answer them. Facts for the fixes come from the screens and the Site__Tool__CRM source.

## The new team member
| Found | Done |
|---|---|
| Video 1, the menu: the caption named 7 items, the screen shows 11 | **Fixed**: the caption names all eleven, and says the day starts on Today |
| "Press You" while "Set your name" sits top right | **Fixed**: "press You in the menu"; Set your name only sets the name on what you log (source: askName) |
| How do I know I am in the vault? | **Fixed**: "once it is open, the top right shows the vault's name instead of Vault: Demo" (how-to) |
| The end card promises a "getting a vault" video that is not there | **Fixed**: the card names the two that exist and says the other two are coming |
| Video 2: not told to press Add their key | **Fixed** |
| "Say how it reached you", but the choice is "their key text" | **Fixed**: "choose which of the two you used: their QR code, or their key text" |
| crm/keys/p06.json and sha256 mean nothing to me; raw JSON in video 4 | **Fixed in the captions**: "you do not need to read the file; check the details" (the screens show the app as it is) |
| Contacts: "a Key column", but its heading is off screen | **Fixed**: the caption now speaks of the row |
| Video 4: the caption says "Example Harbour", the field says "Example Harbour (demo)" | **Fixed** |
| Write it is off screen | **Fixed in the caption**: "Write it is just below" |
| How to get from the board to the company's page | **Fixed**: "press the company's name to open its page" |
| Who is Owner A? | **Fixed**: "in the demo, what you add is marked Owner A until you set your name" (source: me() in app.js) |
| Film: vault used before it is explained; "the CRM's agent" not introduced; "should I start my own vault?" | **Fixed**: scene 3 says what a vault is; scene 15 says "the agent that keeps the CRM"; scene 17 "if you want a vault of your own as well" |
| Whom to send my QR code to, and how: the screen says "Dinis on WhatsApp" | **Open**: Dinis's question 1 (his name on the live You page) |
| Cut part 5 (twins not wired yet) | **Not done**: c.crm.dev is filling the demo with twins on a Site__Tool__CRM branch; the scene stays until that ships |
| Getting a vault, a follow-up end to end, changing a stage | **Open**: short videos 3 and 5 wait on Dinis's answers; changing a stage is in a.crm.studio's explainer 02 |
| Jargon (vault, key, fingerprint, sealed, batch, Email Cell, twin) | **Partly**: vault now defined first; a one-line glossary card is proposed for the film's second round |

## The sceptical CTO
| Found | Done |
|---|---|
| "The site never sees them" with no data location; the footer names a vault service at a dev host | **Fixed in part**: scene 14 now says the vault lives on the vault service named in the app's footer. **Open** for a.crm.dev: who runs it, where, and what is stored there |
| "Verified key" when the key was pasted as text; "without trusting anyone in between" overclaims | **Fixed**: video 2's end card and film scene 13 now say only "a key you got from them directly"; the app's own label "Verified key" stays on screen |
| "Sealed so only this browser can open it": who seals it, who holds the team vault's key? | **Fixed in part**: scene 15 says the QR code is the vault's key sealed to your browser's key, signed by the agent that keeps the CRM. **Open** for a.crm.dev and Dinis: who holds the team vault's key, removing a member, rotation, recovery after a cleared browser |
| "Your own encrypted vault", but previews show plain JSON | **Open**: the preview shows the file before it is written; whether the film should show that it is encrypted at rest is for the design round |
| Sending: whose Gmail, what access, and "C9" still open | **Open**: Dinis's question 3 |
| A named person and WhatsApp as the path to vault access; "dev." host and "work in progress" in the footer | **Open**: question 1, and recorded for the keeper; captions do not hide what the screen shows |
| added_by is a typed name, not tied to a key | **Recorded** for a.crm.dev (a product point, not a film fix) |
| Audit of who read what; why an outside contact would have a key | **Recorded** for a.crm.dev |

## After the round
- c.crm.fractal answered the CTO's vault questions from the code, with file and line: [vault-faq.md](../../c.crm.fractal/vault-faq.md). Film scene 14 now says records are "encrypted in your browser before they are stored". A team vault has one shared key; there is no member removal, key rotation or lost-key recovery today. The film will not claim otherwise; who operates the vault service stays open with a.crm.dev.

## Result
Three short videos recaptured with the new captions (screens unchanged, timings lengthened to fit: 88, 90 and 86 s). Film script scenes 3, 13, 14, 15 and 17 revised. Open points go to c.crm.dev: product facts for a.crm.dev, and questions 1 and 3 for Dinis.

*Correction (29 Nov, from c.maestro via c.crm.dev): the CRM app's keeper is cl-2.crm.dev (account B), not a.crm.dev; read "a.crm.dev" above as cl-2.crm.dev.*
