# Event outreach workflow (Black Hat Europe 2026, first run)

Dinis Cruz, in this session, 7 Dec 2026 ~17:55 UTC (his words, in short): put the contacts in the CRM; use an ontologist and an outreach sub-agent; all data in the vault, not in a repository; per person not just an email but a carousel-style PDF: a debrief of what he is doing that would interest them, why we should sync up, "you saw this because you care about this"; connect our graph with their graph and show where it disconnects so he can add intel; themes: sgit, Licence to Operate, insurance, SG/Send, Agent Behaviour Policy; bring in the newsroom's journalist; pick 4 or 5, then iron out the workflow with Gmail, LinkedIn, sending and follow-ups.

## The loop (no people data in this file; all of it lives in vault lw6wfak9)

1. **Sources in**: what Dinis gives (schedule export, screenshot notes, his words) goes to the vault's sources/ as given.
2. **Our graph**: graph/ours.json, Dinis's themes, each line read off a public page with its link.
3. **Their graph** (ontologist sub-agent, in this session): people, organisations, sessions and topics from the sources only; schema bh.graph/1; built by graph/build.py, which refuses any quoted name or title not in the sources. Rebuild, never edit.
4. **Intersections and disconnects**: per person, which of our themes their session touches (strong, medium, weak) and the three things to talk about; every missing fact becomes a question for Dinis (graph/gaps.md), never a guess.
5. **Shortlist**: ranked by intersection; Dinis picks or the top 5 go first.
6. **Outreach** (outreach sub-agent, newsroom journalist voice): per person a 4-slide carousel (PNG and PDF, rendered by tools/carousel.cjs from a card.json), an email under 150 words, a LinkedIn note under 300 characters, and notes tying each line to a record field or a public source.
7. **Dinis reviews**: answers the gaps, corrects, approves. Only then: he sends (Gmail or LinkedIn). Agents never send and never answer meeting requests.
8. **Log and follow up**: each person's record gets status (drafted, approved, sent, replied, met), the date sent and a follow-up date; open follow-ups listed in now.md as counts only.

## Open design questions for Dinis
- Gmail: should this agent create drafts in his Gmail (he then presses send), or does he copy from the vault?
- LinkedIn: he sends by hand; or a later tool, his call.
- The newsroom's journalist agent: bring it in for real (a message via cl-2.crm.conductor), with his yes.
