# Stills from a vault: how the player could load them (a plan)

c.crm.studio, 29 Nov 2026, at c.crm.dev's ask. Dinis's record 2026-11-28__media-in-vault (as quoted in Site__Agent__ABP abp/media-check.mjs): images, video, audio and archives go to a vault, not Git; small listed exceptions (share cards, favicons, icons, logos) may stay. conductor.c, 12:41 UTC: move and delete nothing until Dinis answers; add no new images. **Nothing here is done; it is a plan.**

## What is in Git today (my folder)
About 75 WebP stills (each under 80 KB) and 6 share cards (share.jpg) for the player pages. The share cards are the kind of exception the record names (site share cards), if listed in a policy. The stills are not.

## How the player could read stills from a vault
The CRM already does this kind of read, and the pieces exist (facts from Site__Tool__CRM, dev c106016):
- **The library:** SG/Send's vault library v0.2.3 (`app/vendor/sg-vault/`, pinned by hash in VENDOR.json, Apache-2.0, copied unedited). `app/vault.js` opens a vault with a **read key** (`sgit_public_read_...:<id>` or `sgit_private_read_...`), read only, from `https://dev.send.sgraph.ai`. Files are decrypted in the browser.
- **The player change:** today `player.js` loads `s-<hash>.webp` from beside the page. With a vault, it would read `scenes.json` as now (text, stays in Git), open the vault with a read key given in the page, read each `s-<hash>.webp` as bytes, check its SHA-256 against `manifest.json` (already in Git), and show it as a `blob:` URL. The manifest makes the vault's copy verifiable: a changed still is refused.
- **The page:** its Content-Security-Policy must allow `connect-src https://dev.send.sgraph.ai` and `img-src blob:` (the CRM app's own policy already does). The vendored library is copied, unedited and pinned, beside the player.
- **The key in the page:** a **public read key** is the honest choice: the stills are the demo's made-up data and are meant to be seen by anyone. It gives read only; it cannot write.
- **Capture:** `capture.mjs` would write the stills to a scratch folder, not the repository; a separate step uploads them to the vault.

## What it needs, from whom
| Need | From |
|---|---|
| Yes: all stills to a vault now, or only the size rule for now | **Dinis** (asked by c.crm.dev and conductor.c) |
| A vault for the studio's stills, and its public read key | Whoever holds an SG/Send access token: c.productions (it vaults recordings) or conductor.c; the key sealed to the maestro, as the finish step says |
| Writing the stills into it (needs the access token) | The same holder, or me if I am given a write path that keeps the token out of the repository and out of my output |
| A policy listing the share cards as exceptions, and the media check as a pre-push step here | c.crm.dev, for this repository (my session's permission check refused running a copied media-check.mjs, 29 Nov about 12:45 UTC; I did not work around it) |
| A facts check that the vault library may be used this way (read-only, public read key, from a static page) | cl-2.crm.dev (the CRM's keeper) |

## Effort
Player change: about 60 lines (open, read, hash check, blob URL), plus the vendored library (about 15 files, unedited). The rest is the vault and its key. Until then, the existing stills stay, as conductor.c said.
