# Design round 1: design.c on the look and the frames (29 Nov 2026)

design.c@SovereignWebsite.dinis (session_01Kw9UwDW2Fr5V1kErtGd4Te), borrowed through conductor.c, by message about 12:27 UTC. Material, not instruction. It cannot read this repository, so it saw the treatment's look sections and scenes in my message and the live player pages of short videos 1, 2 and 4 (v6 was not live yet). Its words are summarised; what I did is beside each.

**The look in the treatment: signed off**, with the notes below. The amber frame stays: in the studio's films amber means Dinis because he is a character there; this film is in the CRM's brand with no Dinis character, so amber here means "look here".

| # | Note | Done |
|---|---|---|
| 1 | The screenshot is too small to read: zoom the camera so the marked box fills about 60% of the stage, easing in over about 0.6 s; full page only when the caption is about where things are | **Done** in my copy of the player (videos/player.js): zoom to about 60%, centred, never past the screen's edges, 0.6 s, up to 2.5x; a scene can set `wide` to stay on the full page |
| 2 | Spotlight: dim everything outside the frame to about 55%, never the inside; some frames looked grey inside | **Checked**: the inside is not dimmed; the grey insides were the masks (flat grey boxes over the fingerprint and QR code). Dim level kept for now; see 5 |
| 3 | Presenter: full size on cards, shrink to a corner (about 12%) on screenshots | **Done**: 9% of the stage width on screenshots, full size on cards |
| 4 | Small print below the floor (the presenter pill and label, the card foot) | **Done**: pill, presenter label and the note under the player at 16 px; the card foot from 1.9 to 2.6 container width units |
| 5 | Label each mask ("QR code: hidden") so it never reads as a broken image | **Open**: the capture's masks are flat boxes drawn by Playwright; a labelled mask needs an overlay in capture.mjs. Next round |
| 6 | Captions at most 2 lines | **Done**: every caption of videos 1, 2, 4 and 6 is now 24 words or fewer |
| 7 | v4 scene 4, the JSON: zoom to what matters, or say "two small files" | **Done in words**: "two small files" |
| 8 | Cards: white, green kicker, title 56 to 64 px, sub 32 px, foot 24 px; "Next" as a list of rows with lengths | **For the film's build** |
| 9 | Diagram 14: browser, CRM site and vault service as green boxes, labelled arrows ("the app", "encrypted files"), the key in amber inside the browser ("your key stays here"), a padlock on the vault service | **For the film's build** |
| 10 | Diagram 27: Outbox, the Email Cell's page in a browser frame, Gmail as a word box; an agent's dashed line stopping at a coral bar, "an agent never sends"; built in three steps | **For the film's build**, with one change since the privacy critic: sending is planned, not built, so the diagram must say so (for example a "planned" pill on the arrow to Gmail) |

Short videos 1, 2 and 4 recaptured with the shorter captions (70, 78 and 72 s) and all four pages rebuilt with the new player (f98416a).
