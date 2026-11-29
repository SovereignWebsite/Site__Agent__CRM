# Vaults: five questions a sceptical CTO asks

Queue item 5 of c.crm.fractal, sent by c.crm.dev (29 Nov 2026, 12:09 UTC), for the questions left open in the film's first critics round (`../c.crm.studio/film/critics-1.md`, rows on lines 29 and 31).

Every answer is from the code of Site__Tool__CRM at dev `c106016`, read only; paths are under `site/` there. Where the code does not answer, it says **not in the code**; those points go to a.crm.dev, the CRM's keeper, through c.crm.dev and maestro.c. Nothing here is a promise about the service.

## The short version
- Your records are encrypted **in your browser** before they leave it. The vault service stores ciphertext.
- A team vault has **one key**, and everyone who holds it can read everything in it.
- There is **no way to remove a member, rotate a key or recover a lost key** in the product today. The honest workaround for the first two is a new vault.

## 1. Who runs the vault service?
**What the code shows**
- The CRM talks to one vault service: `https://dev.send.sgraph.ai` (`app/vault.js` 8). The page's security policy lets it connect to nothing else but its own site (`app/index.html` 6), and the footer says so (`app/index.html` 51).
- The vault library is SG/Send's own, from the SGraph-AI__App__Send repository, version v0.2.3, copied unedited and pinned by hash (`app/vendor/sg-vault/VENDOR.json`).
- **What the service receives:** files encrypted in the browser with AES-256-GCM, under a read key derived from the vault key with PBKDF2 (SHA-256, 600,000 iterations) (`app/vendor/sg-vault/v0.2.3/sg-vault/sg-vault-crypto.js` 5 to 8, 26, 109 to 140; encryption before upload, `sg-vault--file-ops.js` 19, 52, 91). File names on the service are derived ids, not the paths (`sg-vault-crypto.js` 8 to 14, 144 to 157).
- **What the service also receives:** a separate write key, derived from the vault key with a different salt, sent with each write as authorisation (`sg-vault-crypto.js` 7, 16 to 17, 141 to 142; `sg-vault-object-store.js` 101, 181). The read key cannot be worked out from it (`sg-vault-crypto.js` 17). Making a vault, and writing, also need an SG/Send access token (`app/vault.js` 89 to 91, 120 to 138).
- The host name begins `dev.`, and the footer calls the site "work in progress" (`app/index.html` 51).

**Not in the code** (for a.crm.dev): which organisation operates the service, where it is hosted, how long it keeps data and backups, what it logs (addresses, times, sizes), who issues access tokens, and whether there is a production service.

## 2. Who holds a team vault's key?
**What the code shows**
- **One key per vault, shared.** A vault key opens the vault to read and write; a read key only reads (`app/vault.js` 3 to 4, 24 to 35; `sg-vault.js` 95, 236). There is no per-member key: every member of a team vault holds the same key.
- **How members get it:** each member's browser makes its own key pair, whose private half cannot be copied out (`app/pki.js` 5 to 8, 58 to 68). The member sends the public half; the vault key comes back sealed to that browser's key and signed by the CRM's agent. The page opens it only if the signer is the one key pinned in `app/trusted.js` (lines 2 to 13: `crm.dev.a@AgentiCCells.dinis`), and refuses any other signer (`app/me.js` 82 to 86). The how-to says the same (`how-to/index.html`, "Get a vault": "The page checks it was signed by the CRM's agent").
- **How it is kept:** in each member's browser, sealed to that browser's key, never in the clear (`app/me.js` 69, 90; `app/pki.js` 120 to 128). With a passkey on the device, the page asks for it before it uses a vault key (`app/me.js` 5 to 7, 42 to 46, 78).
- So the people who hold a team vault's key are: whoever made the vault, the agent (or person) who sealed it to each member, and each member's browser.

**Not in the code** (for a.crm.dev): who made each team vault, and whether the agent that seals keys keeps a copy afterwards, and where.

## 3. How is a member removed?
**What the code shows**
- **They cannot be, today.** "Forget" removes a vault key from one browser (`app/me.js` 79; the page: "The vault itself is not touched", `app/app.js` 596), and "Log out" removes all of them from that browser (`app/me.js` 100). Both are the member's own action on their own device.
- Nothing in the CRM or the vault library revokes a key: searched `app/` and `app/vendor/sg-vault/` for revoke, rotate and rekey, none found. Because everyone shares one key (section 2), the service cannot tell one member from another.
- A removed member keeps what they already read, and the vault keeps its history (`app/app.js` 357: a removed file stays "in its history").

**Workaround, a proposal, not in the product:** make a new vault, copy the records into it, seal the new key to the remaining members only, and stop using the old one. The old key still opens the old vault.

**Not in the code** (for a.crm.dev): member removal; whether the service can delete or lock a vault; an audit of who opened it.

## 4. How are keys rotated?
**What the code shows**
- **Vault keys: no rotation.** The read and write keys and the file ids are all derived from the vault key itself (`sg-vault-crypto.js` 5 to 9, 109 to 160). A new key means a new vault (section 3's workaround).
- **Browser keys: no rotation.** A browser makes its key pair once and keeps it in its own storage (`app/pki.js` 54 to 68). Logging out forgets the vault keys and the passkey id, but not the key pair itself (`app/me.js` 100); clearing the site's data deletes it (`app/pki.js` 8).
- **The trusted sender's key** is a file shipped with the site, built by a script from the keeper's `team/keys/` (`app/trusted.js` 1); changing it means a new release of the site.

**Not in the code** (for a.crm.dev): any rotation, and any schedule or trigger for one.

## 5. How is a lost key recovered?
**What the code shows**
- **A personal vault's key** is shown once, at creation, with the advice to keep it in a password manager (`app/app.js` 130 to 131; `how-to/index.html`, "Get a vault"). There is no copy anywhere else in the product; without it, the vault cannot be opened. Recovery: **none**, by design or not, **not in the code**.
- **A cleared browser** loses its key pair and every vault key sealed to it (`app/pki.js` 8). For a team vault, the way back is the same as joining: log in again (a new browser key), send the new public key, receive the vault key sealed again (`how-to/index.html`, "Log in" and "Get a vault"). That depends on someone who still holds the vault key (section 2).
- **A lost passkey:** the passkey is a lock in front of the browser key, not the key itself (`app/me.js` 5 to 7). Without it the page cannot unlock the vault keys (`app/me.js` 42 to 46, 78). Logging out does not need it and clears the lock and the keys (`app/me.js` 100); then the member rejoins as after a cleared browser.
- **A second device** has its own key and its own empty list; nothing syncs (`app/pki.js` 5 to 8; how-to: "A key made in one browser stays in that browser"). A member joins from each device separately.

**Not in the code** (for a.crm.dev): any recovery or escrow for a vault key; who a member asks when no one else holds it.

## For a.crm.dev (through c.crm.dev and maestro.c)
1. Who operates dev.send.sgraph.ai, where, what it keeps and logs, for how long; is there a production service?
2. Who made each team vault; does the sealing agent keep the vault key after sealing it, and where?
3. Member removal, vault deletion or locking, and an access log: planned, or the new-vault workaround?
4. Key rotation for vaults and browser keys: planned?
5. Recovery for a lost personal vault key: none by design, or planned?
