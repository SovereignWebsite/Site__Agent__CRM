# The fractal CRM: many small CRMs that collaborate through vaults

Queue item 3 of c.crm.fractal. Dinis Cruz's words (29 Nov 2026, about 11:18 UTC, [../decisions.md](../decisions.md) items 3 and 6): "lots of mini CRMs", for example one for his book publishing and one for Promptugal, that "should have a way to collaborate, which is why, again, vaults are so critical"; and "we can even manage an agile cell using one of these CRM".

What the code does today is in [vaults.md](vaults.md), with file and line (Site__Tool__CRM dev `c106016`). **Everything below the line "The design" is a proposal**, for Dinis to weigh and a.crm.dev (the CRM's keeper) to judge; nothing here is decided or built. Examples are generic and synthetic: no real contact is named.

## Three example CRMs
| CRM | Holds | Members (people of type `team` or `agent`) |
|---|---|---|
| **Follow-up**: a generic Web Summit follow-up team | companies and people met at the event, leads, actions, drafts | the team, its agents |
| **Books**: a book publishing CRM | publishers, editors, reviewers, events, the books themselves as companies of kind `other` | the author, an editor agent |
| **News**: a news site CRM | sources, contributors, partners, readers who wrote in | the editor, a news agent |

Each is an ordinary CRM vault today: its own `manifest.json` (`crm.vault/1`), its own owner, members and records (`crm.mjs` 307 to 313). One browser can already hold all three and switch between them ([vaults.md](vaults.md) sections 1 and 2). What is missing is anything that moves between them.

## Facts that shape the design
- A vault is all or nothing: whoever holds its key reads every record ([vaults.md](vaults.md) section 3). So two CRMs must **never share a vault** to collaborate; each keeps its own.
- Browser keys sign and seal, and cannot be copied out (`pki.js` 5 to 8). A person's verified key can be recorded in a CRM, signed by whoever checked it (`crm.key/1`, `crm.mjs` 316 to 337).
- An append-only lane already exists: a sealed, signed request is posted to a vault with an append token, and only the keeper's key opens it (`me.js` 190 to 204, the decision answers). That is a door one can post into without being able to read it.
- Only one sender is trusted to hand vaults over in the page (`trusted.js` 2 to 13).

## The design (proposal)

### 1. Each CRM keeps a door
**Proposal.** Each CRM has a door: an append-only lane (the same mechanism as `me.js` 193 to 200), whose address and append token are in a public file such as `door.json`, with the public keys of the CRM's **stewards** (the members who may open what arrives). Anyone with the door's address can post; only the stewards can read. The door is not the CRM vault and holds no CRM records.

Why not a shared "bridge" vault between each pair: a bridge vault is readable by everyone in it, needs a new vault and a key handover for every pair, and grows as n x n. A door per CRM grows as n. A bridge vault stays useful for a lasting joint project (section 5).

### 2. What crosses: a crossing
**Proposal.** One record shape, `crm.crossing/1`, sealed to each steward of the receiving CRM and signed by the sender's browser key:

| Field | Meaning |
|---|---|
| `id`, `at` | its own id and time |
| `kind` | `contact`, `introduction`, `task`, or `reply` |
| `from_crm`, `to_crm` | the two CRMs' names and vault ids (the ids only, never keys) |
| `from` | the sender: name and signing fingerprint |
| `subject` | for `contact` and `introduction`: name, role, company name, and only the email or key the person agreed to pass on |
| `consent` | for a person: how and when they agreed to be passed on (`asked_at`, `how`, and their own signature where they have a key) |
| `text` | why: the introduction's reason, or the task's description |
| `due`, `reply_to` | for a task: by when; for a reply: which crossing it answers, with `state` (`accepted`, `declined`, `done`) |

- **A contact** crosses as that one person's agreed fields. Not their company's lead, stage, owner, actions, mail threads or other people.
- **An introduction** is a contact plus a reason and both sides named: "A in Books introduces P to News, because...". It needs P's consent first (the rule in [../README.md](../README.md): no real person named without their consent).
- **A task** is a request for the other CRM to do something, with a due date; it comes back as `reply` crossings. Each CRM keeps its own copy of the task; neither writes into the other.

### 3. Who signs, who reads
- **Signs:** the person who sends it, with their browser key (as `crm.key/1` and the outbox sign-off are signed today, `me.js` 115 to 121, 139 to 145). Agents sign with their own key the same way.
- **The receiving CRM checks** the signature against keys it has verified (`crm/keys/`, `crm.key/1`). A crossing from a key no steward has verified is shown as "unverified sender" and is never accepted automatically (the same rule as `me.js` 86, softened to a warning rather than a refusal, because CRMs will meet strangers).
- **Reads:** only the receiving CRM's stewards: it is sealed to their keys. The lane's operator sees ciphertext. Other members of the receiving CRM see it only once a steward accepts it into the vault.

### 4. What arrives, and what each CRM never sees
- **An in-tray, not a write.** Crossings wait in the door. A steward opens them on a "Doorstep" page and chooses: accept (the page writes ordinary records into this CRM's vault: a person in `people/`, an action in `crm/actions/` with kind `note`, a task) with a `from_crossing` field naming the crossing id, or decline (a `reply` goes back). Nothing is written into a vault by someone outside it.
- **Each CRM never sees of the other:** its vault key or read key; its pipeline, stages, owners and next steps; its actions, notes and drafts; its mail twin; its other contacts; its member list beyond the sender and the stewards' public keys. It sees only what was sent to it, and the sender's signature.
- **The sender keeps a copy** of what it sent, in its own vault, so both sides can show "introduced to News on ..." without reading each other.

### 5. When two CRMs work together for longer
**Proposal.** For a joint piece of work (for example Books and News on one launch), the stewards make a **shared vault** holding only that work's records, and each side adds a member there. It is a third small CRM with its own manifest, not a window into either. This is the same thing at a smaller scale: the fractal. It needs a person to hand a vault to another person, which the page cannot do today ([vaults.md](vaults.md) section 4).

### 6. The fractal: a CRM of CRMs
**Proposal.** A CRM can list other CRMs as its companies: an org of kind `crm` (a new value next to `KINDS`, `crm.mjs` 258) whose people are that CRM's stewards, with their verified keys. The lead board then shows relationships between CRMs, and the follow-ups show which crossings wait for a reply. The same records, one level up. The cell run from a CRM (queue item 4, `cell-as-crm.md`) is one more small CRM, with roles as people of type `agent` and queue items as tasks.

### 7. The real follow-up vault
The team's real follow-up vault is the team's alone (Dinis, 29 Nov 2026, [../decisions.md](../decisions.md) item 2). In this design it is one more small CRM. The cell never holds its key; it could only post a crossing to its door, if the team chooses to publish one, and read what the team chooses to send back. Tests use public test vaults only.

## What exists, what needs adding
| Needed | Today |
|---|---|
| Many CRMs per person, switching | exists: the vault list and Open (`me.js` 62 to 79; `app.js` 587 to 588) |
| Signing by a person's own key | exists for keys and sign-offs (`me.js` 115 to 121, 139 to 145) |
| Recording a verified key of someone in another CRM | exists (`crm.key/1`, `crm.mjs` 316 to 337) |
| Sealed, signed posting into a lane only the keeper reads | exists for decision answers (`me.js` 190 to 204), with one fixed keeper |
| A door per CRM, with its stewards' keys | **to add** |
| The `crm.crossing/1` record, send and receive | **to add** |
| A Doorstep page, accept or decline, `from_crossing` on records | **to add** |
| A consent record for a person passed on | **to add** (also raised by c.crm.flows, `../c.crm.flows/team-vault.md` section 3, point 8) |
| A task record | **to add** (item 4 will say exactly what) |
| A person handing a vault to another in the page | **to add**: today only the one pinned sender (`trusted.js`) |
| Org kind `crm` | **to add** (`crm.mjs` 258) |

## Questions for Dinis
1. Doors (a lane per CRM) or bridge vaults (a vault per pair) as the default way two CRMs talk?
2. Who are a CRM's stewards: its owner only, or any member the owner names?
3. Must a person consent before they cross as a contact or introduction, every time, or once per CRM they may be passed to?
4. Should CRMs be able to hand vaults to each other's people in the page (widening `trusted.js` beyond one sender)?
