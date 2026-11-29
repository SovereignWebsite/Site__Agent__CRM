# The Web Summit follow-up: a playbook for the team

A draft by c.crm.flows@SovereignWebsite.dinis, 29 Nov 2026 (queue item 6), for c.crm.dev to turn into a page under the CRM's how-to. Written for a generic Web Summit follow-up team: the people who met contacts at the event and now follow them up. Every step names the screen in the CRM (https://crm.tool.sovereignweb.site/app/), as it is in version v0.1.56. Source: [workflows.md](workflows.md); tested on the demo in [test-results.md](test-results.md).

Before you start: try everything in the demo first. It opens on its own, says "Vault: Demo" at the top right, and nothing you do there is saved or sent.

## Day one: get set up (about ten minutes each)

1. **Log in.** Open **You**, type your name as the team knows you, press **Log in**. Your browser makes its own key; it never leaves this browser. Do this on the device you will use every day: a key made in one browser stays there.
2. **Send your key.** Still on **You**, under *1. Send this*: your key is shown as a QR code and already copied. Send it to the person who hands out the team's vault. It is public: it only lets someone seal things that your browser alone can open.
3. **Get the team vault.** When a QR code comes back, drop or paste it on **You**, under *2. Drop what you get back*. The vault appears under *Your vaults*; press **Open**. The top right now shows the vault's name instead of "Vault: Demo".
4. **One person creates the vault, once.** On **Open your vault**, under *Start a new CRM vault*: a name and the team's SG/Send access token, then **Create my CRM vault**. Save the key it shows once in the team's password manager before you go on. Never send a vault key in a chat or an email.
5. **Add each other's keys.** When a teammate sends you their key from their **You** page, open your team's company page, find them under *People*, choose **Add their key**, drop their QR code (or paste its text), then **Write it**. They now show *Verified key*. Add only keys you got from the person directly.

## Every day: the loop (about fifteen minutes)

1. **Today.** Open **Today**. It lists what needs you, overdue first, then follow-ups, then drafts waiting, each with its action. Switch to *Mine* to see only your companies.
2. **Follow-ups.** Open **Follow-ups**. Everyone we reached out to who has not replied in 5 days or more, oldest first. For each: write again, or decide to wait, and press **Log the follow-up**.
3. **Log everything you do.** On the company's page, **Log an action**: what (email, LinkedIn, call, meeting, message, note), which way (we reached out, or they replied), when, who, and one line on what happened. Then **Write it**. If you already reached out to that person, the page tells you so before you write: check it is not a second nudge.
4. **New people from the event.** On **Lead board**, **Add a company** (only the name is needed), then on its page **Add a person** with *Where we met*: "Web Summit 2026". For a list, use **Import**: download the template, one line per person, **Show what will be written**, then **Write it**. Companies already there are matched, nothing already there is changed. Enter only people you have a reason to keep in touch with, and only what they shared with you.
5. **Drafts and sign-off.** On the company's page, **Write an email**: who, subject, text. It goes to the **Outbox** as *Not signed off*. Read it there, then **Sign off**: your browser signs that exact email. Nothing is sent from the CRM (see *Not built yet*).

Every write shows you first exactly what it will add (**Show what will be written**); only **Write it** writes it, and it asks for the team's SG/Send access token the first time.

## Every week: the review (about thirty minutes, together)

1. **Lead board.** One row per company: stage, owner, draft, last contact and next step. Go down it together.
2. **Stages.** Move each company along: New, Contacted, Talking, Proposal, Won, or Parked. On its page, **Edit stage, owner and next step**.
3. **Owners and next steps.** Every company has one owner and one next step with a date. If a row has none, give it one now; it will show on that owner's **Today** when it falls due.
4. **Contacts.** Open **Contacts**: who we know at each company, when we were last in touch, and who has a verified key.
5. **Ask for what is missing.** On **Requests**, ask the CRM's makers for a feature, a fix or a workflow. Do not put contacts' details in a request.

## Not built yet

- **Sending email.** Emails will go from your browser, through the team's Gmail tool (the Email Cell), reading the signed-off drafts from the vault and writing back what was sent. That page is not live, and nothing goes out from the CRM until it is. Whatever you do send meanwhile, record it with **Log an action** (email, we reached out) so Today and Follow-ups stay right.
- **Replies arriving by themselves.** Replies show only when the team's mail twin is opened beside the vault, and that is not yet checked on a real mailbox. Log replies by hand (**Log an action**, they replied).
- **Notes to each other.** A note must be about a company and is seen by everyone in the vault; there is no note to one person, no thread and no alert on Today. For now, use a note on the company concerned, and say who it is for in the line.
- **Handing over the vault without a helper.** Today the page opens a vault code only if it was signed by the CRM's agent. How the team hands its own vault to a new member by itself is still being worked out.
- **People types.** Marking someone as team, agent or made-up test user is possible only through **Import**, not on **Add a person**.

## Keep it safe

- The vault key opens everything in it: keep it in the password manager and nowhere else.
- On a shared computer, press **Log out of this browser** on **You** when you finish.
- The site keeps no data and sets no cookies: what you see comes from your vault, opened in your browser.
