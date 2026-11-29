# What the code allows today: vaults held, switched, shared, sealed and handed over

Queue item 2 of c.crm.fractal. Facts only, each with file and line, read in SovereignWebsite/Site__Tool__CRM at dev `c106016` (25 Nov 2026), public clone, not changed. Anything not read in that code is marked **not tested** or **proposal**. Paths are under `site/app/`.

## 1. How many vaults one person holds
- **A list per browser, no limit in the code.** "You" keeps `[{ id, name, role, added }]` sealed to the browser's own key under the name `vaults` (`me.js` 62 to 64). Each vault's key is kept separately under `vault:<id>` (`me.js` 69, 90). Nothing caps the list's length.
- **A person is a browser, not an account.** The list lives in that browser's IndexedDB, sealed to a key made there whose private halves cannot be exported (`pki.js` 5 to 8, 58 to 68). A second device has its own key and its own, empty, list; nothing syncs between them.
- **Ways a vault joins the list:** (a) made here with "Start a new CRM vault" and the person's SG/Send access token (`app.js` 163 to 168, `vault.js` 89 to 94), added with role `personal` (`app.js` 168, `me.js` 66); (b) handed over in a sealed QR code (section 4); (c) a key pasted on "Open your vault" is only kept if "Remember" is ticked, and then under the single names `vault:crm` and `vault:twin`, not in the list (`app.js` 85 to 91).
- **Role is barely used.** `addVault` writes `role` (default `personal`, `me.js` 66, 70); a vault received in a QR code is listed without a role (`me.js` 91). Nothing reads `role` to change behaviour (searched `app.js` and `me.js`).
- **Log out forgets every key and the list** (`me.js` 100); the vaults themselves are not touched (`app.js` 438).

## 2. How a person switches between vaults
- **One CRM vault open at a time per tab.** The open vault, its manifest and the token are single module variables (`app.js` 17 to 19); `loadVault` replaces them (`app.js` 92 to 99).
- **The switcher is a button to the You page.** The header button reads `Vault: <name> ▾` with the title "press to switch vault" (`app.js` 45 to 46); pressing it goes to `#/me` (`app.js` 662). There each vault has Open, "Open in the vault app" and Forget (`app.js` 434); Open asks for the passkey if there is one (`me.js` 78, 42 to 46), loads the vault and remembers it as the last one (`app.js` 587 to 588). The next visit reopens the last vault (`app.js` 665 to 669). "Back to the demo" closes it (`app.js` 106, 172).
- **Nothing is merged across CRM vaults.** The only merge is a CRM vault with the one mail twin its manifest names (`vault.js` 58 to 68; `app.js` 78 to 81). Two CRM vaults are never shown together.
- **Gap:** Open from the list passes no twin key (`app.js` 588), and a CRM vault whose manifest names a twin then refuses to open ("add that vault's key too", `app.js` 80). From the list, only CRM vaults without a twin open. (Read, not tested in a browser.)

## 3. What is shared and what is sealed
- **Inside a vault, everything is shared with everyone who holds a key to it.** `readAll` reads every `.json` and `.md` file (`vault.js` 37 to 56). The CRM has no per-record or per-person access: records are plain JSON under `orgs/`, `people/`, `crm/`, `drafts/` (`crm.mjs` 4 to 10, 245 to 252, 274 to 278, 302, 337, 360, 412 to 414).
- **Two strengths of key.** A vault key (`sgit_private_vault_<passphrase>:<id>`) reads and writes; a read key (`<64 hex>:<id>`, `vendor/sg-vault/v0.2.3/sg-vault/sg-vault-crypto.js` 75 to 81) only reads (`vault.js` 24 to 35; the library: `sg-vault.js` 95, 236). The CRM writes only with a vault key, only to a vault whose manifest says `crm.vault/1` or `crm.demo/1`, and never to the mail twin (`vault.js` 70 to 79).
- **Writing also needs an SG/Send access token,** held in memory for the call only (`vault.js` 120 to 138) or kept sealed if the person chose to (`app.js` 90; `me.js` 95, 99).
- **Sealed at rest in the browser:** vault keys, the vault list and the token are kept only as ciphertext sealed to the browser's key (`pki.js` 12 to 13, 120 to 128). The id of the last vault opened is kept in the clear, as it is not a secret (`me.js` 74 to 77).
- **Sealed to one person, outside the vault:** decision questions are sealed to a browser's key and published on the Tool site under `for/<fp>/` (`me.js` 156 to 177); answers are signed and sealed to the CRM's keeper through an append-only lane (`me.js` 190 to 204). These are not CRM records.
- **Signed records:** a verified key (`crm.key/1`) is signed by the verifier's browser key (`me.js` 115 to 121; `crm.mjs` 324 to 337); an outbox sign-off is signed with the batch format (`me.js` 139 to 145). Other records (orgs, people, leads, links, actions) carry a typed name in `added_by`, `owner` or `by`, not a signature (`crm.mjs` 274 to 275, 301, 359; `app.js` 22 to 26).
- **Who owns a vault** is a free text name in its manifest (`crm.mjs` 307 to 309), not a key.

## 4. How a vault is handed over
- **By sealed QR code, one way, from a trusted sender.** The receiver logs in (makes the browser key) and sends its public QR code; the sender seals a message carrying the vault key to that key and sends it back (`app.js` 410 to 428). `receive` opens it only if it is signed by a sender pinned in `trusted.js` (`me.js` 82 to 86; `pki.js` 97 to 105); today `trusted.js` pins one sender, `crm.dev.a@AgentiCCells.dinis` (`trusted.js` 2 to 13). An SG/Send token may ride along in the message's `grant` (`pki.js` 114 to 116; `me.js` 95).
- **Several vaults at once:** several pictures or a zip (`app.js` 421 to 423, 532 to 543).
- **So a person cannot hand a vault to another person in the CRM today.** There is no "share this vault" action, and a code sealed by anyone but the one pinned sender is refused ("refused", `me.js` 86). Handing over happens outside the page (pki.sgit.ai or `sgit pki`) by the pinned sender.
- **By pasting a key** on "Open your vault" (`app.js` 104 to 114, 138 to 145): works for anyone who has the key, however they got it.
- **Read keys in a sealed code:** the key finder matches `<16 to 64 letters or digits>:<id>` with or without the vault prefix and re-prefixes it as a vault key (`pki.js` 22 to 27); a 64 hex read key fits that pattern, and `keyKind` tests for a read key first (`vault.js` 19), after `stripKeyPrefix` (`sg-vault-crypto.js` 46 to 52). Whether a sealed read key therefore opens read only: **not tested**.
- **No revocation.** "Forget" removes the key from one browser (`me.js` 79). A key once handed over keeps working; changing who can read means a new vault (no rotation found in `vault.js`).

## What this means for many small CRMs (summary; the design is in [fractal.md](fractal.md))
One browser already holds many vaults and moves between them, one at a time. Each vault is all or nothing for whoever holds its key. Nothing yet moves a record from one vault to another, and only one pinned sender can hand a vault over in the page.
