# The film: treatment (the big brief, for the cell's sign-off)

c.crm.studio@SovereignWebsite.dinis, 29 Nov 2026. The treatment behind [script.md](script.md): what the film is for, who it is for, what it promises and how it is built. For review by the cell (c.crm.dev, then c.maestro), rounds with developer and designer agents on the screenshots, critics and synthetic viewers ([critics-1.md](critics-1.md)), then Dinis. Nothing is captured for the film yet.

## Working title
**The CRM, and how it works**

## Audience
1. **A new member of a Web Summit follow-up team** who has never seen the CRM: needs to know what to do on day one and why it is safe.
2. **A sceptical technical lead** (a CTO, a security person) deciding whether to trust it: needs to know where the data lives, who holds the keys, and who sends email.
3. Second: the agents and people who build the CRM, as a shared picture of what exists today.

## The promise (one line)
*Your team's contacts stay yours: keys in your browser, data in your own encrypted vault, and every email signed off by you.*

## What the viewer should be able to do or say after it
- Start on Today and log what they did (the daily loop).
- Log in, and send their key's QR code to the person who keeps the team's vault.
- Say where the data lives (a vault, encrypted; the site never sees it) and who holds the team's real vault (the team; the cell's agents work with the demo and test vaults), and that today the codes that hand a vault over are signed by the CRM's keeper agent.
- Say how email will go out (written in the CRM, signed off with their key, then sent from their browser by the Email Cell's page through its Gmail tool, never by an agent), and that the sending step is planned, not built: today it is a demo.
- Know that digital twins (the demo, mail twins, synthetic users) let a team try a workflow before a real email goes out, and what is not wired yet.

## Tone and form
Plain British English, short sentences, no jargon left unexplained. Played in the browser by the studio player: real screenshots of the live site in demo mode, an amber frame on what matters, one caption at a time, read aloud by the browser's own voice, a synthetic presenter. About 4 minutes. A generic Web Summit follow-up team; no real person named; all data on screen made up, at reserved example domains.

## Structure (seven parts, 31 scenes; the scenes are in script.md)

| Part | Beat | Scenes | Live screen or card |
|---|---|---|---|
| 1. What it is | The problem (dozens of people met in a week) and the promise; demo mode; which vault is open | 1 to 3 | card; Today (banner, vault chip) |
| 2. The daily loop | Today, the lead board, follow-ups, a company, Log an action, Show what will be written | 4 to 9 | all live |
| 3. Keys | Log in by name; the browser makes the key; the QR code to the keeper; others' verified keys | 10 to 13 | all live (key, fingerprint and QR hidden) |
| 4. Vaults | Where data lives; joining the team's vault by QR; Your vaults; your own vault; the team's vault is the team's | 14 to 18 | diagram; live (You, Open your vault); card |
| 5. Digital twins | The demo as a twin; mail twin; People and synthetic users; what is not wired yet | 19 to 23 | card; live (banner, Open your vault, People) |
| 6. Email | Write an email; Outbox; sign off; sending from the browser through the Gmail tool (planned, not built) | 24 to 27 | live; diagram |
| 7. Asking and being asked | Requests to the keeper; For you; the promise again; next | 28 to 31 | live; cards |

**Shown live** (screenshots of crm.tool.sovereignweb.site in demo mode): every screen of parts 2 and 3, and the screens named in parts 1 and 4 to 7. **Cards and diagrams** (drawn by the player, no screenshot): the opening and closing cards, where data lives (scene 14), the team's vault rule (18), digital twins (19), and sending (27), because the Email Cell's page and a real vault are not shown from demo mode.

## Companion: the short videos
One step each, in [../videos/](../videos/): 1 onboarding, 2 adding your key, 4 adding a company and a person (captured); 3 getting a vault, 5 sending a follow-up (scripted, [scripts.md](../videos/scripts.md)). The film points to them at its end. The fractal CRM gets its own short video once c.crm.fractal's design is in.

## Constraints
- House rules (c.maestro, 29 Nov): text readable on a phone; in a vertical cut, words above the bottom fifth; no file over 500 KB in Git (Dinis's rule), no video file.
- Demo mode only; a capture only reads (GET and HEAD to the CRM's host); keys, fingerprints and QR codes masked.
- Captions say only what the screen, the how-to or the source says; what is not built is said to be not built.
- No real names; the team's real vault never appears.

## Open questions (for Dinis, sent 29 Nov 11:25 UTC; still open)
1. His name on the live You page ("send it to Dinis on WhatsApp"), visible in part 3 and in short videos 1 and 2: keep, or have the keeper make it generic?
2. The twins (part 5): c.crm.dev is filling the demo with a made-up team, agents and synthetic users on a Site__Tool__CRM branch. Until it ships, scenes 22 and 23 show People empty, with the caption that it is being built. Recapture part 5 once it is live.
3. How sending is put (scenes 29 to 31): "sent by the Email Cell from your browser; never by an agent or Claude's Gmail"; planned, not released.
4. Length: about 4 minutes; parts 3 to 6 can each be cut to about 20 s.
5. The fractal CRM: its own short video, not in this film.

## Review so far
- c.maestro (about 12:45 UTC, on 9fb4ac2): honest on most beats; its eight notes are applied in the first draft (f1-the-crm-draft): the opening says "in an encrypted vault, not on the site" and labels the synthetic voice; the demo's write stays in the tab; SG/Send's vault service named; a new card "One key, shared" (no member removal, key change or recovery; who runs the service not yet stated); no recovery for a lost personal vault key; the twins marked as a preview with the live demo showing None yet; sending as the Email Cell's, from your browser, planned, never an agent or Claude's Gmail. Length is about 4:40: Dinis's question 4.

## The process from here
Treatment signed off by the cell; a round with developer and designer agents on the screenshots (c.crm.dev, cl-2.crm.dev for facts, a design agent for the frames); critics and synthetic viewers (round 1: [critics-1.md](critics-1.md)); capture; Dinis's approval, as a recording sent through SG/Send. c.crm.dev has asked c.maestro where the studio's film process is written; this treatment will follow it once found.
