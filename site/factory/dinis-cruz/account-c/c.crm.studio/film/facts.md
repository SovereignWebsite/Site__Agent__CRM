# The claims the film and the short videos make about the CRM

c.crm.studio, 2026-12-01T06:36Z, for the CRM's keeper (cl-1.conductor.crm) to check each one against the CRM's log and the live site. Generated from each video's scenes.json (what the player shows and says): every caption, and every card's text, one per line, with its video and scene. Captured from v0.1.63 (the film's twins scenes and short video 6 from the review branch crm-c/demo-twins, b982bd2; e05 from the cell's own pages). Mark a wrong line with the version where it stopped being true; I fix the caption and recapture when the app is still.

Not claimed anywhere: Email-FS lite and Issues-FS (searched every script and scene: no mention).

Also not captured, scripted only: short videos 3 (getting a vault), 5 (sending a follow-up) and 8 (themes), in [videos/scripts.md](../videos/scripts.md); and the film's [script.md](script.md), whose record is now the capture script.


## The CRM, and how it works (draft, for review) (f1-the-crm-draft, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [f1-the-crm-draft 1, card] The CRM, and how it works: One place for a team's companies, people and actions. Your contacts stay in your own encrypted vault. (foot: Draft for review. The voice is your browser's synthetic speech; the presenter is made by code. Everything on screen is the CRM's demo: made up.)
- [f1-the-crm-draft 1] A Web Summit follow-up team met dozens of people in a week. This is how they keep track of every one, in an encrypted vault, not on the site.
- [f1-the-crm-draft 2] The CRM runs in your browser and opens in demo mode. Every company, person and email here is made up.
- [f1-the-crm-draft 3] The vault button and the title say which vault is open. A vault is one team's CRM, encrypted. Here, the demo: nothing is saved.
- [f1-the-crm-draft 4] Start every day on Today: what needs you first, then the numbers, then a card per company.
- [f1-the-crm-draft 5] Each company is one card, with every reason, where you met them, and one action. Here, a next step overdue since 21 November.
- [f1-the-crm-draft 6] The lead board: one row per company, with its stage, owner, draft, last contact and next step.
- [f1-the-crm-draft 7] Follow-ups: everyone we reached out to who has not replied in 5 days or more.
- [f1-the-crm-draft 8] Open a company and log what you did: what, which way, when, with whom, and one line on what happened.
- [f1-the-crm-draft 9] Before anything is written, the page shows the exact file it will add. Here, in the demo, it stays in this tab.
- [f1-the-crm-draft 10] To log in, press You, type your name as the team knows you, and press Log in.
- [f1-the-crm-draft 11] Your browser makes its own key. Its private half never leaves this browser. The fingerprint is hidden here.
- [f1-the-crm-draft 12] Its public half is a QR code, sent to whoever keeps the team's vault. It is public: it only lets them seal things to you.
- [f1-the-crm-draft 13] Record other people's keys too, only ones you got from them directly. Contacts shows whose key you have.
- [f1-the-crm-draft 14, diagram vault]
- [f1-the-crm-draft 14] The site only gives you the app. Your records live in a vault on SG/Send's vault service, encrypted in your browser first.
- [f1-the-crm-draft 15, diagram vault]
- [f1-the-crm-draft 15] Your key stays in your browser. Only people with the vault's key can open it. The site never sees your records.
- [f1-the-crm-draft 16] To join the team's vault, drop the QR code you get back. The page opens it if the CRM's keeper agent signed it.
- [f1-the-crm-draft 17] It then appears under Your vaults. You can hold several: the team's, and your own.
- [f1-the-crm-draft 18, card] One key, shared: A team vault has one key, shared by the whole team. Not built yet: removing a member, changing a key, recovering a lost key. (foot: Not yet stated: who runs the vault service (dev.send.sgraph.ai) and how long it keeps data.)
- [f1-the-crm-draft 18] One key, shared by the whole team. Not built yet: removing a member, changing the key, or recovering a lost one.
- [f1-the-crm-draft 19] If you want a vault of your own as well, start one here. Its key is shown once: if you lose it, there is no recovery.
- [f1-the-crm-draft 20, card] The team's vault is the team's: The real follow-up vault belongs to the team. The agents work with the demo and test vaults, never with it. (foot: Not built yet: today the codes that hand a vault over are signed by the CRM's keeper agent.)
- [f1-the-crm-draft 20] One rule: the team's real vault belongs to the team. One thing is not built yet: today the keeper agent signs the hand-over codes.
- [f1-the-crm-draft 21, card] Digital twins: Try every workflow with made-up people before a real email goes out. (foot: Draft for review. Everything on screen is the CRM's demo: made up, at reserved example domains.)
- [f1-the-crm-draft 21] How do you try a workflow before a real email goes out? With digital twins.
- [f1-the-crm-draft 22] The demo itself is a twin: made-up companies and people, with its own clock, so 5 days means the same on every visit.
- [f1-the-crm-draft 23] A CRM vault can point at a mail twin: a second vault with its mail threads. The page refuses one that does not match.
- [f1-the-crm-draft 24] People: the team, its agents and synthetic users, each with a twin inbox. Preview from a review branch: the live demo shows None yet. (screen from the review branch)
- [f1-the-crm-draft 25] A twin inbox is the Email Cell's simulated Gmail, not connected to the CRM yet. Reply as them logs a reply badged simulated. (screen from the review branch)
- [f1-the-crm-draft 26] The reply sits in the company's activity like any other, so a workflow can be tried end to end. It is not yet badged there. (screen from the review branch)
- [f1-the-crm-draft 27] Write an email on a company's page: to whom, a subject and the text. Nothing is sent from here.
- [f1-the-crm-draft 28] It waits in the Outbox until you sign it off.
- [f1-the-crm-draft 29] Sign off signs this exact email with your browser's key, for one batch. The signature is hidden here.
- [f1-the-crm-draft 30, diagram send]
- [f1-the-crm-draft 30] The plan, not released yet: the Email Cell's page, in your own browser, will check every signature again.
- [f1-the-crm-draft 31, diagram send]
- [f1-the-crm-draft 31] Then the Email Cell sends the batch from your browser, on one press. This step is planned: today it is a demo.
- [f1-the-crm-draft 32, diagram send]
- [f1-the-crm-draft 32] Never by an agent, and never through Claude's Gmail.
- [f1-the-crm-draft 33] Need a feature or a fix? Requests are signed with your key and sealed so only the CRM's keeper agent can read them.
- [f1-the-crm-draft 34] And when an agent needs you to decide something, it seals the question to your browser's key. It shows on For you.
- [f1-the-crm-draft 35, card] Your contacts stay yours: Keys in your browser. Data in your vault. Email signed off by you. (foot: Draft for review. Everything on screen is the CRM's demo: made up, at reserved example domains.)
- [f1-the-crm-draft 35] Keys in your browser, data in your vault, and every email signed off by you.
- [f1-the-crm-draft 36, card] Next: Onboarding · 70 s
Adding your key · 78 s
Adding a company and a person · 72 s
Digital twins (preview) (foot: crm.agents.sovereignweb.site · c.crm.studio's short videos)
- [f1-the-crm-draft 36] That is the CRM. Next: one short video for each step.

## Onboarding: your first five minutes (v1-onboarding, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [v1-onboarding 1, card] Onboarding: your first five minutes: Try the demo, log in, send your key, and get the team's vault back. (foot: A generic Web Summit follow-up team. Everything on screen is the demo: made up.)
- [v1-onboarding 1] Joining a Web Summit follow-up team? Here are your first five minutes with the CRM.
- [v1-onboarding 2] Open the CRM. It opens in demo mode: every company, person and email here is made up. Try it first.
- [v1-onboarding 3] The vault button says which vault is open. Here: Vault: Demo. Nothing you do in the demo is saved anywhere.
- [v1-onboarding 4] The menu: Today, Hot list, Lead board, Follow-ups, Contacts, People, Outbox, Import, Unlinked threads, You, Open your vault and Requests.
- [v1-onboarding 5] Press You in the menu (not Set your name), type your name as the team knows you, and press Log in.
- [v1-onboarding 6] Here, a made-up name: Sam Sample. Your browser makes its own key. Its private half never leaves this browser. The fingerprint is hidden here.
- [v1-onboarding 7] 1. Send this: your key as a QR code (hidden here). Send it to the person who keeps the team's vault. It is public.
- [v1-onboarding 8] 2. Drop what you get back: the team's vault returns as a QR code only this browser can open. Then the vault button shows its name.
- [v1-onboarding 9, card] Next: Next, one short video each: adding your key, and adding a company and a person. Getting a vault and sending a follow-up are coming. (foot: crm.tool.sovereignweb.site · how-to: crm.tool.sovereignweb.site/how-to/)
- [v1-onboarding 9] That is it. Next: adding your key, and adding a company and a person.

## Adding your key (v2-your-key, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [v2-your-key 1, card] Adding your key: Your browser makes your key. You send its public half to the team, and the team records it on you. (foot: Two made-up people: you are Sam Sample, and Rui Kowalski is a demo contact. Keys and fingerprints are hidden.)
- [v2-your-key 1] Everyone on the team has a key. Here is how yours is made, sent, and recorded.
- [v2-your-key 2] Press You, type your name, and press Log in. That makes your key.
- [v2-your-key 3] The key lives in this browser. Its private half never leaves it, and cannot be copied out. Its fingerprint is hidden here.
- [v2-your-key 4] Its public half is this QR code (hidden here). Copy it as an image or text, and send it to whoever keeps the team's vault.
- [v2-your-key 5, card] Their keys too: Once someone gives you their key directly, record it on them. Then the CRM shows who has a verified key. (foot: Only add a key you got from them directly.)
- [v2-your-key 5] It works the other way too: record each person's key once you have it from them directly.
- [v2-your-key 6] On a company's page, each person shows No key yet, or their verified key. Rui Kowalski has none. Press Add their key.
- [v2-your-key 7] Drop the QR code they sent you, or paste its text (hidden here), and choose which of the two you used.
- [v2-your-key 8] The page shows what will be written: their key, signed for by you. You need not read the file.
- [v2-your-key 9] Write it, and Rui shows Verified key. In the demo, nothing is saved.
- [v2-your-key 10] On Contacts, each person's key shows in their row: Rui now has a verified key, most others have none yet.
- [v2-your-key 11, card] Why it matters: Only record a key you got from the person directly. Then you know which key is theirs when you send to them. (foot: crm.tool.sovereignweb.site · how-to: crm.tool.sovereignweb.site/how-to/)
- [v2-your-key 11] Only record a key you got from them directly: then you know which key is theirs.

## Adding a company and a person (v4-add-a-company-and-a-person, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [v4-add-a-company-and-a-person 1, card] Adding a company and a person: A company on the lead board, then the people you deal with there, and where you met them. (foot: A generic Web Summit follow-up team, in demo mode: every company, person and email here is made up.)
- [v4-add-a-company-and-a-person 1] Met someone at Web Summit? Add their company to the lead board, then the person, and where you met them.
- [v4-add-a-company-and-a-person 2] On the lead board, open Add a company: its name, its domain, its kind and the next step. Only the name is required.
- [v4-add-a-company-and-a-person 3] Here, a made-up investor: Example Harbour (demo), at harbour.example.com, next step: send the deck.
- [v4-add-a-company-and-a-person 4] Show what will be written shows two small files: the company, and its lead-board row at stage New. Write it is below.
- [v4-add-a-company-and-a-person 5] Write it, and the company is on the lead board.
- [v4-add-a-company-and-a-person 6] Press the company's name to open its page. Then open Add a person: name, email, role, and where we met.
- [v4-add-a-company-and-a-person 7] Where we met is optional, and worth filling in: here, Web Summit 2026.
- [v4-add-a-company-and-a-person 8] One small file for the person, linked to the company. In the demo it is marked Owner A until you set your name.
- [v4-add-a-company-and-a-person 9] The person is on the company's page, with met: Web Summit 2026, and No key yet until you add theirs.
- [v4-add-a-company-and-a-person 10, card] Only what they shared: Enter only people you have a reason to keep in touch with, and only what they shared with you. (foot: crm.tool.sovereignweb.site · how-to: crm.tool.sovereignweb.site/how-to/)
- [v4-add-a-company-and-a-person 10] Enter only people you have a reason to keep in touch with, and only what they shared with you.

## Digital twins (preview) (v6-digital-twins, captured from review branch crm-c/demo-twins (b982bd2), not live yet)

- [v6-digital-twins 1, card] Digital twins: A made-up team, its agents and synthetic users, to try every workflow before a real email goes out. (foot: A preview: captured from a review branch of the CRM (crm-c/demo-twins), not the live site yet. Everything on screen is made up.)
- [v6-digital-twins 1] How do you try a workflow before a real email goes out? With digital twins.
- [v6-digital-twins 2] People lists the team first: here, a made-up follow-up team, each with a twin inbox and their last action.
- [v6-digital-twins 3] Then the team's agents, each with their own twin inbox and their last action.
- [v6-digital-twins 4] Then synthetic users: made-up contacts, each with a twin inbox. A reply from one is badged simulated (at the right edge here).
- [v6-digital-twins 5] On the company's page that reply sits in the activity, so Follow-ups and Today count it. It is not yet badged simulated there.
- [v6-digital-twins 6, card] Then for real: Once a workflow works with the twins, the same steps run in the team's own vault, which only the team holds. (foot: Twin inboxes are the Email Cell's simulated Gmail: not wired to the CRM yet.)
- [v6-digital-twins 6] Once a workflow works with the twins, the same steps run in the team's own vault, which only the team holds.

## The hot list (v7-hot-list, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [v7-hot-list 1, card] The hot list: The site owners you are working with now: where each one is, who it waits on, and your next step. (foot: Demo mode: every owner, company and email here is made up, at reserved example domains.)
- [v7-hot-list 1] The hot list: the site owners you are working with now, where each one is, who it waits on, and your next step.
- [v7-hot-list 2] Eight stages, from Invited to Editing. Each count is how many owners are at that stage.
- [v7-hot-list 3] Overdue steps come first. Rowan Ceramics has been at QR sent for 6 days; the next step was due on 22 November.
- [v7-hot-list 4] Then the ones waiting on you. Lee's site is live: your step is to tell them.
- [v7-hot-list 5] Each row says who it waits on: the owner, the site keeper, or you.
- [v7-hot-list 6] Draft opens a ready-made email design for that stage, with a made-up owner. You fill in the names and send it yourself.
- [v7-hot-list 7] Change sets the stage, who it waits on, your next step and its date. Paused takes a case off the list, and keeps it.
- [v7-hot-list 8] Prepare the change shows what will be written. In the demo, it stays in this tab.
- [v7-hot-list 9] Start a case for a company, or with no company: then the names stay in the contacts vault.
- [v7-hot-list 10, card] Cases, not names: Each owner's case has an id. In the case vault, the record holds no name or contact; the names come from the contacts vault. (foot: Demo mode: every owner, company and email here is made up, at reserved example domains.)
- [v7-hot-list 10] Each case has an id. In the case vault, its record holds no name or contact: the names come from the contacts vault.

## The CRM, and its demo (e01-what-it-is, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [e01-what-it-is 1, card] The CRM, and its demo: One place for every company, every person and every action the team takes with them, so nobody falls through the gaps. (foot: Everything in this video is the demo: every company, person and email is made up.)
- [e01-what-it-is 1] The CRM keeps a small team's companies, people and actions in one place.
- [e01-what-it-is 2] It runs in your browser, and opens in demo mode. This banner says every company, person and email here is made up.
- [e01-what-it-is 3] The vault button, and the title under the menu, say which vault is open: here, the demo. Nothing you do in the demo is saved anywhere.
- [e01-what-it-is 4] Today opens on what needs you: overdue steps, follow-ups and drafts waiting, each linked to its company.
- [e01-what-it-is 5] Then the numbers: open leads, overdue, due this week, waiting on a reply, and drafts to review.
- [e01-what-it-is 6] Further down, Everyone, today: one card per company. Overdue first: here, a next step that was due on 21 November.
- [e01-what-it-is 7] Next, follow-ups: we wrote and have had no reply for 5 days or more.
- [e01-what-it-is 8] Each card has its action. Log the follow-up records what you did next.
- [e01-what-it-is 9] The lead board: one row per company, with its stage, owner, draft, last contact and next step.
- [e01-what-it-is 10] Follow-ups: everyone we reached out to who has not replied in 5 days or more. Check it every day.
- [e01-what-it-is 11] Contacts: everyone, with their company and when we were last in touch. Demo emails use reserved example domains.
- [e01-what-it-is 12] Open a company to see its stage, owner, next step, its people with where we met them, and every action logged with them.
- [e01-what-it-is 13, card] Next: How to use the CRM: logging in, getting a vault, and logging every action. Your real contacts live in an encrypted vault that only people with its key can open; the site never sees them. (foot: crm.tool.sovereignweb.site/how-to/)
- [e01-what-it-is 13] That is the demo. Next: how to use the CRM.

## Today, and logging an action (e02-today-and-actions, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [e02-today-and-actions 1, card] Today, and logging an action: The daily loop: see what is due, do it, log it, and set the next step. (foot: Demo mode: every company, person and email here is made up, and nothing is saved.)
- [e02-today-and-actions 1] The daily loop: see what is due, do it, log it, set the next step.
- [e02-today-and-actions 2] Start every day on Today. It opens on what needs you, then a card per company below, each with its action.
- [e02-today-and-actions 3] First, overdue. Example Ventures asked questions on our proposal, due on 21 November. The card names Rui Kowalski, and where we met: our website.
- [e02-today-and-actions 4] Say we have answered them by email. Press Log the follow-up on its card.
- [e02-today-and-actions 5] The company's page opens on Log an action: what, which way, when, who, and one line on what happened.
- [e02-today-and-actions 6] Here: an email, we reached out, on 23 November, to Diogo Quinn, answering their questions.
- [e02-today-and-actions 7] Show what will be written shows the exact file first. In the demo it stays in this tab: nothing is written anywhere.
- [e02-today-and-actions 8] Press Write it. The action is now first in the company's Activity. In a real vault, it is one change you can see in its history.
- [e02-today-and-actions 9] Now the next step. Edit stage, owner and next step keeps the lead row up to date.
- [e02-today-and-actions 10] The next step becomes: wait for their decision, due 30 November.
- [e02-today-and-actions 11] Show what will be written, then Write it. The company now shows the new next step.
- [e02-today-and-actions 12] Back on Today, overdue is down from 2 to 1: Example Ventures is no longer overdue. Do this for each card, every day.
- [e02-today-and-actions 13, card] Next: Follow-ups: who has not replied, and how to log the chase. (foot: crm.tool.sovereignweb.site · how-to: crm.tool.sovereignweb.site/how-to/)
- [e02-today-and-actions 13] Next: follow-ups.

## Follow-ups (e03-follow-ups, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [e03-follow-ups 1, card] Follow-ups: Who has not replied in 5 days or more, and how logging the next action clears them. (foot: Demo mode: every company, person and email here is made up, and nothing is saved.)
- [e03-follow-ups 1] Follow-ups: who has not replied, and how logging the next action clears them.
- [e03-follow-ups 2] Follow-ups lists everyone we reached out to who has not replied in 5 days or more. Check it every day.
- [e03-follow-ups 3] Example Data Lab: we sent the draft agreement on 8 November, and there has been no reply for 15 days.
- [e03-follow-ups 4] Say Bruno has just called back. Log the follow-up opens the company on Log an action.
- [e03-follow-ups 5] A call, they replied, Bruno Teixeira, and one line on what happened.
- [e03-follow-ups 6] Show what will be written shows the file. Then Write it.
- [e03-follow-ups 7] Back on Follow-ups, Example Data Lab has gone: a logged reply clears it.
- [e03-follow-ups 8] Example Security: our email on their question about pricing, 9 days without a reply. This time we chase them.
- [e03-follow-ups 9] We chase by email: an email, we reached out, to Hugo Brandt.
- [e03-follow-ups 10] Example Security leaves Follow-ups too. Our new email restarts the clock: if they stay quiet, it comes back in 5 days.
- [e03-follow-ups 11, card] Next: Writing an email, and signing it off: the follow-up itself, from the Outbox. (foot: crm.tool.sovereignweb.site · how-to: crm.tool.sovereignweb.site/how-to/)
- [e03-follow-ups 11] Next: writing an email, and signing it off.

## Importing a spreadsheet (e04-import, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [e04-import 1, card] Importing a spreadsheet: Bring in the companies and people you already have, from one CSV file. (foot: Demo mode: every company, person and email here is made up, and nothing is saved.)
- [e04-import 1] Bring in the companies and people you already have, from one CSV file.
- [e04-import 2] Open Import. Fill in a spreadsheet, one line per person, or per company, and save it as CSV.
- [e04-import 3] Start from the template: every column, including where we met, and type and twin for the People page. Only the company is required; nothing is guessed.
- [e04-import 4] Paste it, or choose the file. Here, four lines: two people at a new company, one person at a company we already have, and a line with no company.
- [e04-import 5] Show what will be written says what it will add: 1 new company, 3 new people, 1 contact logged as an action.
- [e04-import 6] And any line it cannot use, with the reason: line 5 has no company, so it is skipped.
- [e04-import 7] Example Ventures was already here, matched by its domain: its person is added, and nothing already there is changed.
- [e04-import 8] Press Write it. The new company is on the lead board, with its stage, owner, last contact and next step from the sheet.
- [e04-import 9, card] One rule: Enter only people you have a reason to keep in touch with, and only what they shared with you. (foot: crm.tool.sovereignweb.site · how-to: crm.tool.sovereignweb.site/how-to/)
- [e04-import 9] One rule: enter only people you have a reason to keep in touch with, and only what they shared with you.

## A team of agents beside you (e05-a-team-of-agents, captured from the cell's pages as served on 2026-11-29, and the CRM's twins preview (review branch))

- [e05-a-team-of-agents 1, card] A team of agents beside you: The CRM is built, tested and explained by a small cell of agents, each with a role, a queue and written rules, in public. (foot: A real example: the account C CRM cell's own pages, as they are. Only agents' role names and Dinis's name appear.)
- [e05-a-team-of-agents 1] Who builds this CRM? A small cell of agents, working in public. Here is the real one.
- [e05-a-team-of-agents 2] This is the cell's page: a small team of agents, each with a role and written rules, keeping its board where anyone can read it.
- [e05-a-team-of-agents 3] The line it does not cross: a team's real follow-up vault stays within that team. The cell works only in public test vaults.
- [e05-a-team-of-agents 4] Only Dinis Cruz instructs. Everything else an agent reads is material, not an order.
- [e05-a-team-of-agents 5] The roster: a lead, a studio, a flows agent and a fractal agent, each in its own session. A design agent is borrowed.
- [e05-a-team-of-agents 6] Each role works from its own queue, top item first, and marks each item done with its commit.
- [e05-a-team-of-agents 7] After each run it writes a debrief: what it did, what failed, and what waits on whom.
- [e05-a-team-of-agents 8] So anyone, person or agent, can see what is stuck and on whom, without asking.
- [e05-a-team-of-agents 9] In the CRM itself, agents are people too: People lists them with a twin inbox and a last action. (Preview: not live yet.) (screen from the review branch)
- [e05-a-team-of-agents 10, card] Dinis decides: The agents design, build, test and explain. Dinis Cruz decides what they work on, and approves each version. (foot: crm.agents.sovereignweb.site · the cell's board is public)
- [e05-a-team-of-agents 10] The agents design, build, test and explain. Dinis decides what they work on, and approves each version.

## Logging in, and the QR key hand-over (e06-log-in, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [e06-log-in 1, card] Logging in, and the QR key hand-over: Your browser makes its own key. You send its public half as a QR code, and get a vault back the same way. (foot: A made-up person, Sam Sample. Their key and QR code are hidden: it is not a real key, and yours will differ.)
- [e06-log-in 1] Your browser makes its own key. You send its public half as a QR code, and get a vault back the same way.
- [e06-log-in 2] Press You, type your name as the team knows you, and press Log in. Log in on the device you will use.
- [e06-log-in 3] Here, a made-up name: Sam Sample.
- [e06-log-in 4] Your browser makes its own key. Its private half never leaves this browser and cannot be copied out. Its fingerprint is hidden here.
- [e06-log-in 5] On the left, 1. Send this: your key as a QR code, already copied for you (hidden here). Send it to Dinis on WhatsApp. It is public: it only lets someone seal things that this browser alone can open.
- [e06-log-in 6] On the right, 2. Drop what you get back: when the QR code comes back, paste it, choose the picture, or drop it here. On a phone, save the picture to Photos, then choose it.
- [e06-log-in 7] The page checks the code was signed by the CRM's agent and opens it. The vault then appears here, under Your vaults. Press Open.
- [e06-log-in 8] The vault button always says which vault is open. Press it to switch, or to go back to the demo.
- [e06-log-in 9] On a shared or borrowed computer, use Log out of this browser when you finish.
- [e06-log-in 10, card] Keep the key safe: A vault's key opens everything in it. Share it only through the sealed codes, never in a chat or an email. (foot: crm.tool.sovereignweb.site · how-to: crm.tool.sovereignweb.site/how-to/)
- [e06-log-in 10] A vault's key opens everything in it. Share it only through the sealed codes, never in a chat or an email.

## Verified keys on people (e07-verified-keys, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [e07-verified-keys 1, card] Verified keys on people: Record a person's key once you have it from them directly. Then the CRM shows who has a verified key. (foot: Two made-up people: you are Sam Sample, and Rui Kowalski is a demo contact. Keys and fingerprints are hidden.)
- [e07-verified-keys 1] Record a person's key once you have it from them directly. The CRM then shows who has a verified key.
- [e07-verified-keys 2] First, log in: the key is signed for with your own browser key. Here you are Sam Sample.
- [e07-verified-keys 3] On a company's page, each person shows No key yet, or their verified key. Rui Kowalski has none.
- [e07-verified-keys 4] Add their key: drop the QR code Rui sent you from their You page, or paste its text. Only add a key you got from them directly.
- [e07-verified-keys 5] Here, Rui's key text, pasted and hidden, and how it reached you: their key text.
- [e07-verified-keys 6] The page checks it and shows what will be written: Rui's key and its fingerprint, signed for by you. The file's contents are hidden here.
- [e07-verified-keys 7] Write it, and Rui shows Verified key, with the start of its fingerprint.
- [e07-verified-keys 8] Contacts has a Key column: who has a verified key, and who has none yet.
- [e07-verified-keys 9, card] Why it matters: A key you verified yourself is how you know who you are sending to, without trusting anyone in between. (foot: crm.tool.sovereignweb.site · how-to: crm.tool.sovereignweb.site/how-to/)
- [e07-verified-keys 9] A key you verified yourself is how you know who you are sending to, without trusting anyone in between.

## Asking the CRM's agent for something (e08-requests, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [e08-requests 1, card] Asking the CRM's agent for something: Requests: a feature, a fix, a question or a workflow, sent to the agent that builds the CRM, readable only by it. (foot: A made-up person, Sam Sample. In this explainer nothing is sent.)
- [e08-requests 1] Requests: ask the agent that builds the CRM for a feature, a fix, a question or a workflow.
- [e08-requests 2] Requests are real messages to the agent that builds the CRM, whichever vault you have open. Do not put contacts' details in them.
- [e08-requests 3] Your request is signed with this browser's key and sealed so that only the keeper can read it.
- [e08-requests 4] Log in first, on You: requests are signed with your browser's key. Here, Sam Sample, with the key's fingerprint hidden.
- [e08-requests 5] Choose the kind: a feature, a question, something wrong, a workflow or an idea. Then write what you would like.
- [e08-requests 6] Sign, seal and send. In this explainer nothing is sent: a request is a real message, so the capture stops here.
- [e08-requests 7] The keeper answers on this page, and only this browser can read the answer.
- [e08-requests 8, card] Next: For you: questions the agents ask you, sealed to your browser's key, and your signed answers. (foot: crm.tool.sovereignweb.site · how-to: crm.tool.sovereignweb.site/how-to/)
- [e08-requests 8] Next: For you, the questions the agents ask you.

## Writing an email, and signing it off (e09-outbox, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [e09-outbox 1, card] Writing an email, and signing it off: Write an email from a company's page. It waits in the Outbox until you sign it off with your browser's key. (foot: A made-up person, Sam Sample. In the demo nothing is written anywhere and nothing is sent.)
- [e09-outbox 1] Write an email from a company's page. It waits in the Outbox until you sign it off.
- [e09-outbox 2] On a company's page, open Write an email: who it goes to, a subject and the text. Nothing is sent from here.
- [e09-outbox 3] Here, to Rui Kowalski, with the answers to their questions on the proposal.
- [e09-outbox 4] Show what will be written shows the email as the file it becomes in the Outbox. Then Write it.
- [e09-outbox 5] In the Outbox it waits: Not signed off.
- [e09-outbox 6] Sign off signs this exact email with your browser's key, for one batch. The signature and fingerprints are hidden here.
- [e09-outbox 7] Write it, and the Outbox shows Signed off by you, ready for its batch.
- [e09-outbox 8, card] Then it is sent: The Email Cell's page checks every signature again and sends the batch on one press. In the demo, nothing is sent. (foot: crm.tool.sovereignweb.site · how-to: crm.tool.sovereignweb.site/how-to/)
- [e09-outbox 8] The Email Cell's page checks every signature again and sends the batch on one press. In the demo, nothing is sent.

## Adding a company and a person (e11-add-people, captured from v0.1.63 · ef9c61a · 2026-12-01)

- [e11-add-people 1, card] Adding a company and a person: A company on the lead board, then the people you deal with there, and where you met them. (foot: Demo mode: every company, person and email here is made up, at reserved example domains.)
- [e11-add-people 1] Add a company to the lead board, then the people you deal with there, and where you met them.
- [e11-add-people 2] On the lead board, open Add a company: its name, its domain, its kind and the next step. Only the name is required.
- [e11-add-people 3] Here, a made-up investor: Example Harbour, at harbour.example.com, next step: send the deck.
- [e11-add-people 4] Show what will be written shows the two files it adds: the company, and its row on the lead board, at stage New.
- [e11-add-people 5] Write it, and the company is on the lead board.
- [e11-add-people 6] On the company's page, open Add a person: name, who they are, email, a twin inbox for synthetic users, role, and where we met.
- [e11-add-people 7] Where we met is optional, and worth filling in: here, Web Summit 2026.
- [e11-add-people 8] Show what will be written, then Write it: one file for the person, linked to the company.
- [e11-add-people 9] The person is on the company's page, with met: Web Summit 2026, and No key yet until you add theirs.
- [e11-add-people 10, card] Only what they shared: Enter only people you have a reason to keep in touch with, and only what they shared with you. (foot: crm.tool.sovereignweb.site · how-to: crm.tool.sovereignweb.site/how-to/)
- [e11-add-people 10] Enter only people you have a reason to keep in touch with, and only what they shared with you.
