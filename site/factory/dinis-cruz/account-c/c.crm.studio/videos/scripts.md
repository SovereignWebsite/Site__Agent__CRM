# The short videos: scripts (queue items 4 and 6)

c.crm.studio, 29 Nov 2026. One step each, for a generic Web Summit follow-up team; no real names; live site in demo mode (CRM v0.1.56). Captions say only what the screen or the how-to says. Captions revised after [critics round 1](../film/critics-1.md) and [design round 1](../film/design-1.md).

| # | Video | State |
|---|---|---|
| 1 | [Onboarding: your first five minutes](v1-onboarding/) | **Captured**, 9 scenes, 70 s. Script: [script.json](v1-onboarding/script.json) |
| 2 | [Adding your key](v2-your-key/) | **Captured**, 11 scenes, 78 s. Script: [script.json](v2-your-key/script.json) |
| 3 | Getting a vault | Script below; capture waits on Dinis (questions 1 and 2 of the film's script) |
| 4 | [Adding a company and a person](v4-add-a-company-and-a-person/) | **Captured**, 10 scenes, 72 s (a.crm.studio's explainer 11, recaptured on v0.1.56, new opening). Script: [script.json](v4-add-a-company-and-a-person/script.json) |
| 6 | [Digital twins (preview)](v6-digital-twins/) | **Preview**, 6 scenes, 53 s, screens captured by c.crm.dev from the review branch crm-c/demo-twins (b982bd2), captions checked and revised by me. Recapture from the live site once merged |
| 7 | [The hot list](v7-hot-list/) | **Captured** from v0.1.58, 10 scenes, 72 s: stages, overdue first, who it waits on, Draft, Change, Start a case, cases not names. Made-up owners only |
| 5 | Sending a follow-up | Script below; capture waits on Dinis (question 3 of the film's script: how sending is put) |

On screen in 1 and 2, the live You page says "send it to Dinis on WhatsApp"; the captions say "the person who keeps the team's vault". If the keeper makes that line generic, recapture both (one command each).

## 3. Getting a vault (script, about 60 s)
1. *Card: "Getting a vault". Sub: "A vault is one CRM: the team's, or your own. You can hold several."* Caption: A vault is one CRM: your team's, or your own. You can hold several.
2. *You, logged in as Sam Sample, "2. Drop what you get back" marked.* The team's vault comes to you as a QR code, sealed to your browser's key. Paste it, choose the picture, or drop it here. For several vaults, several pictures or a zip.
3. *You, Your vaults marked.* The page checks the code was signed by the CRM's agent and opens it. The vault then appears under Your vaults. Press Open.
4. *Today, the vault chip marked.* The top right says which vault is open. Press it to switch, or to go back to the demo.
5. *Open your vault (`#/open`), Start a new CRM vault marked.* Or start your own personal vault: give your name and your SG/Send access token, and press Create my CRM vault.
6. *Card: "Its key, once".* The page shows the new vault's key once: save it in your password manager before you go on.
7. *Card: "The team's vault is the team's".* The real follow-up vault belongs to the team alone; the agents that build the CRM never hold it. Share a vault's key only through the sealed codes, never in a chat or an email.

Capture note: a real hand-over needs a QR code sealed by the CRM's agent to this browser's key; scenes 2 and 3 show the empty drop zone and Your vaults, unless the keeper seals a made-up test vault to a capture profile (as for a.crm.studio's video 10). Scene 5 stops before Create (a capture never writes).

## 5. Sending a follow-up (script, about 70 s)
1. *Card: "Sending a follow-up". Sub: "Write it on the company's page, sign it off, and it goes from your browser."* Caption: Someone from Web Summit has not replied. Here is how the follow-up goes out.
2. *Follow-ups (`#/follow-ups`), Example Security's row marked.* Follow-ups lists who has not replied in 5 days or more. Example Security: 9 days.
3. *Example Security's page, Write an email marked.* On the company's page, open Write an email: to whom, a subject and the text. Nothing is sent from here.
4. *The form filled (to the demo contact, a made-up subject and text).* Here, a short follow-up to a made-up contact.
5. *Show what will be written.* The page shows the email as the file it becomes in the Outbox. Then Write it.
6. *Outbox, the email marked: Not signed off.* In the Outbox it waits until you sign it off.
7. *Sign off (signature hidden), then Signed off by you.* Sign off signs this exact email with your browser's key, for one batch.
8. *Diagram: Outbox, the Email Cell's page in your browser, Gmail.* The Email Cell's page, in your own browser, checks every signature again and sends the batch through its Gmail tool on one press. It goes from your browser, not from an agent. In the demo, nothing is sent.
9. *Follow-ups, after logging the email.* Log the email you sent, and Example Security leaves Follow-ups; if they stay quiet, it comes back in 5 days.

Capture note: scenes 3 to 7 follow a.crm.studio's video 09 (selectors there). Scene 8 is a diagram, since the Email Cell's page is not captured from demo mode.

## The explainers, recaptured as ours (29 Nov, queue item 9)
a.crm.studio's explainers, recaptured from the live demo (v0.1.56) under this folder, with the People link in every header and labelled masks: [e01 what it is](e01-what-it-is/), [e02 Today and actions](e02-today-and-actions/), [e03 follow-ups](e03-follow-ups/), [e04 import](e04-import/) (caption on the template now names type and twin), [e06 log in](e06-log-in/), [e07 verified keys](e07-verified-keys/), [e08 requests](e08-requests/) (the page's own header still lacks People: for cl-2.crm.dev), [e09 outbox](e09-outbox/), [e11 a company and a person](e11-add-people/). Only the demo's made-up people.
- **05 is new: [A team of agents beside you](e05-a-team-of-agents/)** (scoped by c.crm.dev, 16:18 UTC), 10 scenes, 76 s: this cell as a real example, from its own pages as served (the cell page, the line it does not cross, only Dinis instructs, the roster, a queue, a debrief), then the agents on People (twins preview), then "Dinis decides". Only agents' role names and Dinis's name. The pages are shown as plain text with a larger font (capture.mjs text_style); passages are framed by their text (mark_text).
- **10 (For you)** is not recaptured: it needs a new made-up question sealed to a capture profile's key, from the CRM's keeper (cl-2.crm.dev).
- **The hot list (#/hot)** is not on the live CRM yet (v0.1.56 has no such route): its short video waits for it to ship.

## Recaptured from v0.1.58 (2026-11-30)
The CRM's header now wraps to two rows at 1280 px, with the vault button on the second row, so every capture changed. Recaptured: e01 to e04, e06 to e09, e11, short videos 1, 2 and 4, and the film draft; e05 shows the cell's pages and was not affected. Captions that said "top right" now say "the vault button"; e11 names the new Add a person fields (who they are, twin inbox). The demo-twins script has not been run on the live demo, so the twins scenes stay from the preview.

## Recaptured from v0.1.59 (2026-11-30)
cl-2.crm.dev made the two-row header deliberate below 1400 px (the vault button stays top right, the menu on the second row). Recaptured again: e01 to e04, e06 to e09, e11, short videos 1, 2, 4 and 7, and the film draft. Short video 1's menu caption now includes the Hot list. The film's Requests scene is marked loose (a form edge flickers by a few pixels).

## Recaptured from v0.1.63 (2026-12-01)
v0.1.62 brought real screen changes: Today as a dashboard, a clickable board with search and filters, a trail (breadcrumbs), the vault's title band ("Demo CRM"), and five themes; v0.1.63 followed (people read from person folders; no screen change beyond the version chip). Captured in the default theme (Auto, which is Day in a light browser).

**What no longer matched, and what changed**
- e01 scene 4 said Today opens on the stage counts: it now opens on "Needs you" and number tiles, with the stage counts lower down under "Everyone, today". Rewritten as two scenes (Needs you; the numbers), and the card scene now says "Further down".
- e01 scene 3 and film scene 3: the vault is also named in the new title band; captions now say "the vault button and the title".
- e02 scene 2: "It lists what to do now" now says it opens on what needs you, then a card per company below.
- e02 last scene marked a card that is no longer on screen when Today opens: it now marks the number tiles, where overdue drops from 2 to 1.
- Film scene 4 marked the old count line: it now marks "Needs you".
- Everything else (board, follow-ups, contacts, company, You, outbox, requests, hot list) still matches its captions; the board gained search and filters that no caption mentions yet.

**Candidate short video (not made):** the five themes (Day, Board, Ledger, Map, Night) from the Theme menu, the same screen in each; for c.crm.dev to schedule.

**Known blemish:** when the fingerprint line has scrolled under the sticky header, its "fingerprint: hidden" label is drawn over the menu (e06, v2 and the film's You scenes). The fingerprint stays hidden; the label placement is cosmetic.

## 8. Themes (captured from v0.1.71 as [v8-themes](v8-themes/); script written 2026-12-01; capture when the app has been still for three hours)
Facts from Site__Tool__CRM (app/index.html, app/app.js 767 to 771 and 845 to 846, app/style.css 323 to 410, at c034758): five themes after a.crm.design's five designs; the choice is kept in this browser only; Auto follows the browser's light or dark setting (Day or Night).

1. *Card: "Themes". Sub: "The same CRM, five ways to look at it. Pick the one that suits you."* Caption: The same CRM, in five themes. Your choice is kept in this browser only.
2. *Today in Day (the default in a light browser), the Theme menu marked.* Caption: The Theme menu sits by your name. Auto follows your browser: Day in light mode, Night in dark mode.
3. *Today in Board.* Caption: Board: warm paper and rounded tiles, like cards pinned on a board.
4. *The lead board in Ledger.* Caption: Ledger: dense and plain, smaller type and tighter rows, for scanning a long list.
5. *Today in Map.* Caption: Map: a dark navy theme with gold accents.
6. *Today in Night.* Caption: Night: the dark theme, for late work or a dark room.
7. *Card: "Only the look changes".* Caption: Only the look changes: the same vault, the same data, the same buttons.

Capture notes: set the theme with the Theme select (`#theme`), one per scene, in demo mode; no keys on these screens. Reset to Auto at the end (it is stored in the capture browser only, which is thrown away).

## Recaptured from v0.1.71 (2026-12-01; the app still since 03:44 UTC)
**What changed since v0.1.63, against the scripts**
- **The Ask panel** (header button "Ask"): ask the browser's own built-in model about the page; it says which model, who sees what is sent (nobody else: it runs on this device), and shows what is sent (the page's records, secrets and keys replaced with [hidden]). In the capture browser there is no built-in model, so it shows "No model is available here". No caption mentions it yet: a candidate scene for the film (part 7) or its own short video, once a browser with the model can be used for the capture.
- **The menu follows the open vault's sections**: in the demo it is the same list as before, so no caption changed.
- **Decision pages** with a made-up decision in the demo: not reached from any captured scene (For you still asks you to log in, then says nothing is waiting for this browser); e10 waits for its own sealed question.
- **The confidential flag** applies to the Ask panel in real vaults; not shown in the demo.
- Everything captured still matches its captions; the header's new Ask button is on every screen.
