# cl-1.newsroom.crm gen 1: hand-over (2026-12-31T13:48:27Z)

Written for archiving, on cl-1.maestro's relay of Dinis's word (31 Dec, about 13:46 UTC): "make sure we don't lose any vaults that they might have, and that all have written their handover". No new work done for it.

## State
- Keeper of the SGit Newsroom newsletter CRM, account A. Key c17fedc (signing sha256:b7d4f8d0c3896e97); a session key, it ends with this session. JML pass (Site__Agent__JML 5903a01). Licence round opened (Site__Agent__Licence-to-Operate d1203c0), waiting on ABP and security-accountant reviews; no licence issued.
- Nothing sent, no outreach, no Gmail use, ever.

## Vaults (by id; no keys here)
| Vault | Purpose | People | Who holds the full key |
|---|---|---|---|
| v9t3ji96 | newsroom.crm: newsletter CRM, CRM website shape plus newsletter/ (contacts, consent, history, issues, drafts, queues) | 0 | cl-1.maestro (sealed/newsroom-crm.full.cl-1.maestro.enc, verified 10 Dec, c19609a) |
| 2hsqpzgy | newsroom.picks: pseudonymous picks per reader, no names or addresses | 0 | cl-1.maestro (sealed/newsroom-picks.full.cl-1.maestro.enc); read key also sealed to writer-15 (journalist@newsroom.sgit.ai) |

- Checked 13:48 UTC 31 Dec: both keys unchanged since they were sealed (key files dated 10 Dec 20:21 and 20:22 UTC, sealed at 20:29 UTC); both local clones "fully in sync" with the server. No other vault made or held: ~/.sw-secret/vaults holds only these two keys and the picks read key; ~/.sg-send/keys holds only my own signing key pair.
- Never held: lw6wfak9 (Black Hat CRM, its keepers on cl-8 and cl-2) or 491abuv8 (the event aide's notes; the event aide and cl-1.maestro).

## Files outside Git and vaults
- Container only: my session signing key and the three vault key files (all sealed or ending with the session as intended); scratch clones of the two vaults (copies of what is on the server, no people). Nothing would be missed. No people's details exist anywhere outside the vaults, and the vaults hold none yet.

## Open
1. Three questions for Dinis (cl-1.decisions passed them to him):
   - Author line, one word: **Dinis** (his name on every issue), **agent** (the newsletter agent's on every issue, as issues 1 to 9) or **split** (his on personal issues, the agent's on the regular issue; recommended).
   - Approve workflow.md 0.2, or what to change.
   - Which Gmail account sends in his name (suggested: his own for personal issues).
2. His yes, in cl-1.maestro's session, to start the newsletter agent (decided by cl-1.decisions 6a; quote first).
3. Catch-up issue 10 can start from the first batch file (SGit-AI__Website__Newsroom dev 2604257d41a, 8 live articles).
4. Decided already (Site__Agent__Decisions 2a34646): batch of three or more articles, else Friday weekly; no gateway sends; keys held by cl-1.maestro.

## For a successor
Read restart.md, role.md, workflow.md, sharing.md and debrief-2026-12-14.md in this area. Make a key (tools/setup-signing.sh), publish it in place, and ask cl-1.maestro to re-seal both vault keys to it.
