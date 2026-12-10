# The newsroom newsletter workflow (draft 0.1, for Dinis)

Drafted by cl-1.newsroom.crm@dinis with writer-15 (cl-1.newsroom.writer-15) from the brief (SGit-AI__Website__Newsroom dev, admin/notes/2026-12-10__newsletter-plan/brief.md) and Dinis's words of 10 Dec 2026: the workflow is the product; it is not defined yet; a newsletter team could be sold. Nothing here is decided until Dinis says yes in this session. No people's details in this file: they live in the vault.

## Who does what
| Who | Does | Holds |
|---|---|---|
| Dinis Cruz | adds people, approves, sends, records his own yes | everything |
| keeper (cl-1.newsroom.crm) | the vaults, consent, queues, the pseudonymous picks copy, counts | newsroom.crm full key; newsroom.picks full key |
| newsletter agent (to be started by cl-1.maestro) | writes issues and personal issues as drafts | newsroom.crm full key (reads contacts, writes drafts) |
| writer-15 (newsroom writer) | hands each release batch (slugs, teaser, graph); picks articles per reader | newsroom.picks read key only: no names, addresses or context |
| Gmail gateway (email cell) | puts an approved draft in Dinis's Gmail as a draft | nothing else; never sends unless Dinis decides otherwise |

## The vaults
- **newsroom.crm** (v9t3ji96): the CRM website's shape (crm.vault/1, people/ crm.person/1) plus newsletter/: contacts (source, persona, topics, one line of context, language), consent (append-only; unsubscribed is final), history (what was sent, replies, notes; no tracking), issues, drafts, queues (to-draft, waiting-for-dinis, sent).
- **newsroom.picks** (2hsqpzgy): one record per reader under a random id: persona, topics, language, consent state, articles already sent, reply topics. The keeper rebuilds it from newsroom.crm after every change; it never holds anything that names a person. This is why writer-15 can read it.

## Flows

### 1. Add people (Dinis, minutes per batch)
1. Dinis gives a name, an address, one line of context and a persona (or lets the keeper propose the closest of the five), in this session or as a list in the vault's inbox.
2. The keeper writes people/ and newsletter/contacts/, a consent event `personal-only` (how: "added by Dinis"), and rebuilds newsroom.picks. Every fact is his; nothing is guessed; missing topics become a question to him, not a guess.
3. A queue item for a personal issue goes to `to-draft`.

### 2. The personal issue
1. writer-15 reads the reader in newsroom.picks and proposes five to eight articles with why each matters, from topics and graph nodes; it writes the picks back as a message to the keeper (pid and slugs only).
2. The newsletter agent writes the draft: an opening paragraph for the person, a paragraph per article, the two consent links ("send me these every week", "do not send me these").
3. The item moves to `waiting-for-dinis`.

### 3. The issue (batch or weekly)
1. writer-15's release notes hand the batch to the newsletter agent.
2. Rule from the brief: an issue per batch of three or more articles; otherwise a Friday weekly. Never one email per article. First issue: the catch-up, "since we last wrote", about ten articles.
3. The newsletter agent writes it in the format of issues 1 to 9 (question, paragraph and checked quote per article, collage), published first at /articles/newsletter/ so the email is a copy of a page that exists.
4. The keeper makes one queue item per subscribed reader whose rhythm matches; nobody else gets it.

### 4. Approve and send (Dinis)
1. Dinis sees `waiting-for-dinis` in one place (the CRM site's queue, once it reads newsletter/queues; until then a list in this session, counts only in Git).
2. He approves per item or per batch, in his own words; the keeper records where and when.
3. Sending: the gateway puts each approved email in his Gmail as a draft; he presses send. Whether the gateway may send an approved batch itself is his decision.
4. Dinis says it is sent; the keeper moves items to `sent` and writes history.

### 5. Replies and consent
- A reply's gist and any consent change go into the vault (keeper, from what Dinis forwards or says). "Send me these every week" adds `subscribed`; "do not send me these" adds `unsubscribed`, which is final and removes the reader from newsroom.picks.
- The /subscribe lane is imported by the keeper as `subscribed` with the form as the how, once the list agent hands it over.

## Measures
Replies and yeses, not opens: counts per issue of drafted, approved, sent, replies, subscribed, unsubscribed. Only counts are published (this area's now.md).

## For Dinis to decide (proposed defaults in brackets, not decided)
1. Which Gmail account sends [his own, for the personal issues; a newsroom address later for the regular issue].
2. Batch or Friday weekly as the default rhythm [the brief's rule: batch of three or more, else Friday].
3. May the gateway send an approved batch, or does he press send on each [he presses send, until the first 20 personal issues are out].
4. The author line [his name on personal issues; the newsletter agent's on the regular issue, as issues 1 to 9].
5. Who starts the newsletter agent [cl-1.maestro, at his word].

## As a service later
Each part above is a role with a vault and a written flow; a client gets the same team with their own vaults and their own sender. Written down so it can be offered, not sold, until Dinis says so.
