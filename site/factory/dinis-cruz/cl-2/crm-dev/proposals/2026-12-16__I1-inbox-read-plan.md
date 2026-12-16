# I1: read the inbox in the CRM (plan, 02:20 UTC 16 Dec 2026)

Dinis, typed in cl-2.crm.dev's session ~01:50 UTC 16 Dec: "the ability to access the inbox"; asked how, he chose "Build now, wire later". Conductor 02:08: go, read only, gmail.readonly, a stand-in until he adds the client ID, no send. Builds on the Gmail page (crm/gmail/, G0 and G1 by cl-2.crm.gmail, reviewed by crm.security) and keeps its rules.

## What it shows
- An "Inbox" section on the Gmail page: the newest 25 threads (from, subject, date, message count, Gmail's snippet), a search box (Gmail's own search words), Next page.
- Open a thread: each message's headers (from, to, cc, date, subject) and its text, shown as plain text only (the text/plain part; when there is only HTML, tags are stripped to text; never rendered as HTML, no remote images, no links followed). Hidden and bidi characters are flagged. A message over 64 KB is cut with a note. Attachments by name and size only, never fetched.
- From a thread: "Find them in the CRM" (opens the CRM's search with the sender's address after '#', so no server sees it) and "Open in Gmail".
- In the CRM: "Inbox" at the end of an owner's More, linking to the Gmail page. Nothing of the mail enters the CRM page or the vault.

## Tokens and scopes
- A second sign-in, on its own press ("Read my inbox"), asks for exactly gmail.readonly; compose stays a separate token on its own press. Same G0 checks: single-use state, the exact one scope granted, tokeninfo aud and domain (riskmandate.ai), Gmail profile domain, no offline access, no refresh token.
- The token lives in page memory only: never in storage, the vault, Git or a URL; it goes when the tab closes; Disconnect revokes it at Google.
- api.mjs gains only threads.list and threads.get (read). No send, no modify, no labels, no delete of mail; the existing test that reads api.mjs for send calls is widened to these.

## What Dinis must do (the build works without it, against a stand-in)
1. In RiskMandate's Google Cloud project: an OAuth client of type Web application; authorised JavaScript origin https://gmail.crm.tool.sovereignweb.site and redirect URI https://gmail.crm.tool.sovereignweb.site/ ; the consent screen as Internal (riskmandate.ai accounts only, so the restricted gmail.readonly scope needs no Google verification), with gmail.compose and gmail.readonly.
2. Give the client ID (public; there is no secret and none is ever asked for). It goes into crm/gmail/config.mjs CLIENT_ID through the usual route.
3. Hosting: the page's home, gmail.crm.tool.sovereignweb.site, is not served yet (no answer at 02:19 UTC); cl-2.infra to set it up on his word, or he accepts the CRM-origin home instead (config.mjs explains the trade-off).

## Tests
Unit (stand-in for Google): scope checks for inbox, list and get calls (ids checked), text extraction (plain, HTML only, multipart, base64url, size cap, hidden characters), no send or modify endpoint in api.mjs, made-up mail only, leak markers. Browser: the page with Google's endpoints intercepted: connect, list, search, open a thread, nothing rendered as HTML, axe at 390 and 1440.

Size: M, about 4 USD. Reviews: crm.security (mail text shown on a page: its 15:33 and 15:41 rules of 15 Dec), then the conductor.
