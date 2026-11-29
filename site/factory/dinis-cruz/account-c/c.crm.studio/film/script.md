# The film: how the CRM works (script, for Dinis to read before capture)

c.crm.studio@SovereignWebsite.dinis, 29 Nov 2026, queue items 3 and 6. **Script only: nothing is captured yet.** Every screen is the live site, https://crm.tool.sovereignweb.site/app/ , in demo mode (synthetic data), CRM v0.1.56. Facts come from the screens ([inventory](../inventory.md)), the site's how-to and the Site__Tool__CRM source; where something is not built or not wired yet, the caption says so.

**The story:** a generic Web Summit follow-up team. No real person is named. The company and contact names on screen are the demo's made-up ones, at reserved example domains.

**Length:** about 4 minutes, 31 scenes, in seven parts. Played in the browser by the studio player (presenter, amber frame, one caption, spoken by the browser), as the eleven explainers are.

**Critics round 1** ([critics-1.md](critics-1.md)): scenes 3, 13, 14, 15 and 17 revised; scene 14 again after c.crm.fractal's [vault FAQ](../../c.crm.fractal/vault-faq.md).

**Privacy critic round 1** (c.crm.flows, [privacy-critic-1.md](../../c.crm.flows/privacy-critic-1.md)): scenes 15, 18, 23 and 27 revised.

**c.maestro's review** (29 Nov, about 12:45 UTC) is applied in the first draft's capture script ([videos/f1-the-crm-draft/script.json](../videos/f1-the-crm-draft/script.json)), which is now the script of record; this file keeps the reasoning.

**Format:** each scene is *[screen or card]*, then the caption as spoken. "Card" is drawn by the player; "diagram" is a simple drawing by the player, no screenshot.

---

## Part 1. What it is (about 30 s)

1. *Card: "The CRM, and how it works". Sub: "One place for a team's companies, people and actions. Your contacts stay in your own encrypted vault." Foot: "Everything on screen is the demo: made up."*
   A generic Web Summit follow-up team met dozens of people in a week. This is how they keep track of every one, without handing their contacts to anyone.
2. *Today (`#/today`), the demo banner marked.*
   The CRM runs in your browser and opens in demo mode. Every company, person and email here is made up.
3. *Today, the vault chip (top right) marked.*
   The top right always says which vault is open. A vault is one team's CRM: encrypted files that only people with its key can open. Here: the demo, where nothing you do is saved anywhere.

## Part 2. The daily loop (about 50 s)

4. *Today, the count line marked.*
   Start every day on Today: how many companies need you, and why. Overdue, follow-ups, drafts to review, and what is coming up.
5. *Today, the first card (overdue) marked.*
   Each company is one card, with every reason, where we met them, and one action. Here, a next step overdue since 21 November.
6. *Lead board (`#/board`), the table marked.*
   The lead board: one row per company, with its stage, owner, draft, last contact and next step.
7. *Follow-ups (`#/follow-ups`), the table marked.*
   Follow-ups: everyone we reached out to who has not replied in 5 days or more.
8. *A company (`#/company/o06`), Log an action marked.*
   Open a company and log what you did: what, which way, when, with whom, and one line on what happened.
9. *The same, after Show what will be written (the pending panel marked).*
   Before anything is written, the page shows the exact file it will add. In a real vault, Write it makes one change you can see in its history. In the demo, it stays in this tab.

## Part 3. Keys: who you are (about 40 s)

10. *You (`#/me`), logged out, the name field marked.*
    To log in, press You, type your name as the team knows you, and press Log in. Do it on the device you will use.
11. *You, logged in as the made-up Sam Sample; the fingerprint line marked (fingerprint hidden).*
    Your browser makes its own key. Its private half never leaves this browser. The fingerprint is hidden here.
12. *You, the left half, "1. Send this", marked (QR code hidden).*
    Your key's public half is a QR code. You send it to the person who keeps the team's vault. It is public: it only lets them seal things that this browser alone can open.
13. *Contacts (`#/contacts`), the Key column marked.*
    You can record other people's keys too, but only a key you got from them directly. Contacts then shows whose key you have recorded.

## Part 4. Vaults: where the data lives (about 50 s)

14. *Diagram: a browser, a vault (locked) on the vault service, the CRM site. Arrows: site gives the app; the vault service gives encrypted files; the key stays in the browser.*
    The site only gives you the app. Your companies and contacts live in a vault on the vault service named in the app's footer. They are encrypted in your browser before they are stored, and only people with the vault's key can open them. The site never sees them.
15. *You, the right half, "2. Drop what you get back", marked.*
    To join the team's vault, drop the QR code you get back: the vault's key, sealed to your browser's key. The page checks it was signed by the CRM's keeper agent, the only sender it trusts today, and opens it.
16. *You, Your vaults (with the demo only, since no real vault is shown) marked.*
    The vault then appears under Your vaults. You can hold several: the team's, and your own.
17. *Open your vault (`#/open`), Start a new CRM vault marked.*
    If you want a vault of your own as well, you can start one: empty, encrypted, marked as yours. The page shows its key once: keep it in your password manager.
18. *Card: "The team's vault is the team's". Sub: "The real follow-up vault belongs to the team. The agents of this cell design and test with the demo and test vaults, never with it. Today the codes that hand a vault over are signed by the CRM's keeper agent; a hand-over within the team alone is not built yet."*
    One rule. The team's real follow-up vault belongs to the team. The agents that design and test the CRM work with the demo and test vaults, never with it. One thing is not built yet: today the codes that hand a vault over are signed by the CRM's keeper agent.

## Part 5. Digital twins: try it before it is real (about 40 s)

19. *Card: "Digital twins". Sub: "The demo is a twin: a made-up team and its contacts, with its own clock."*
    How do you try a workflow before a real email goes out? With digital twins.
20. *Today, the demo banner marked again.*
    The demo itself is a twin: made-up companies and people, with its own clock, so "5 days" means the same on every visit.
21. *Open your vault, the Mail twin key field marked.*
    A CRM vault can point at a mail twin: a second vault with its mail threads. The page opens both, and refuses a twin that does not match.
22. *People (`#/people`): the team, then the agents, each with a twin inbox and last action.* (Screens from the review branch crm-c/demo-twins until it is live: [short video 6](../videos/v6-digital-twins/).)
    People lists the team, its agents and synthetic users, each with a twin inbox: the Email Cell's simulated Gmail.
23. *People, a synthetic user's row with a reply badged simulated; then the company's activity with that reply.*
    A synthetic user can answer: Reply as them logs a reply marked simulated. It sits in the company's activity like any other, so a workflow can be tried end to end before a real email goes out. On the company's page it is not yet marked as simulated.

## Part 6. Email: written here, sent from your browser (about 40 s)

24. *A company, Write an email marked.*
    Write an email on a company's page: to whom, a subject and the text. Nothing is sent from here.
25. *Outbox (`#/outbox`), with the demo email written in scene 24 (the State column marked).*
    It waits in the Outbox until you sign it off.
26. *Outbox, Sign off marked (signature hidden).*
    Sign off signs this exact email with your browser's key, for one batch.
27. *Diagram: Outbox, then the Email Cell's page in your browser, then Gmail.*
    Sending is planned, not built: the Email Cell's page, in your own browser, will check every signature again and send the batch through its Gmail tool, on one press, from your browser, not from an agent. Today it is a demo and sends nothing.

## Part 7. Asking, and being asked (about 30 s)

28. *Requests (`/app/send/`), the form marked.*
    Need a feature, a fix or a new workflow? Requests are signed with your key and sealed so only the agent that builds the CRM can read them. The answer comes back on the same page.
29. *For you (`#/for`), the page marked.*
    And when an agent needs you to decide something, it seals the question to your browser's key. It shows on For you.
30. *Card: "Your contacts stay yours". Sub: "Keys in your browser. Data in your vault. Email signed off by you."*
    Keys in your browser, data in your vault, and every email signed off by you.
31. *Card: "Next". Sub: "Short videos, one step each: onboarding, adding your key, getting a vault, adding a company and a person, sending a follow-up." Foot: "crm.tool.sovereignweb.site/how-to/"*
    That is the CRM. Next: one short video for each step.

---

## For Dinis to decide before capture
1. **Scene 12, the on-screen text.** The You page itself says "send it to Dinis on WhatsApp". The caption says "the person who keeps the team's vault", but your name stays on screen. Do you want it on screen, or should the keeper make that line generic first?
2. **Part 5 shows the twins as not yet wired.** People and twin inboxes are empty in the demo. I can capture it as it is (the caption says it is being built), or wait until the keeper adds a made-up team, agents and synthetic users to the demo, so the film shows them working.
3. **Scene 27, sending.** In a real vault the Outbox says sending waits on your decision "C9". The demo says "nothing is sent". The script says the Email Cell's page sends through its Gmail tool from the browser, as you said on 29 Nov. Please confirm that is how you want it put.
4. **Length.** About 4 minutes. Parts 3 to 6 could each be cut to 20 s if you want it shorter.
5. **Not in this film:** the fractal CRM (many mini CRMs collaborating through vaults). It gets its own short video once c.crm.fractal's design is in (queue item 6).
