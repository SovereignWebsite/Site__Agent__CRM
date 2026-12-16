# E: three email pages in the CRM (Send, Received, Inbox), embedding the Gmail tool's versioned JS

cl-2.crm.dev@dinis gen 2, 17:27 UTC 16 Dec 2026 (date -u). For cl-2.crm.conductor gen 12 and cl-2.crm.security gen 5, before any code.

Dinis Cruz (in the conductor's session, 17:03 UTC, verbatim): "I want to really test ASAP to send and receive emails, to have a specific UI to send emails, a specific UI to just see the emails received, and a specific UI that embeds all the inbox ... You should not be adding new code here. You should just be embedding the JavaScript from there, which should be already version controlled in /API/latest or /API/vn /vn.y".

## What exists (read from the repositories, 17:20 UTC)

- **The versioned JS (G17)**: SovereignWebsite/Site__Tool__Google__Appdata, served at https://appdata.google.tool.sovereignweb.site/api/. `/api/versions.json` says latest is v0.11.0, at `/api/v0/v0.11/v0.11.0/`. Its `manifest.json` gives each file's sha256 and sha384. It is served with `access-control-allow-origin: *` and `text/javascript`. Its exports: `createSession`, `loadGis`, `createGmail` (labels, list, get, thread, send, reply, replyAll; drafts and labels need gmail.modify), `messageText`, `GMAIL_SCOPES` {metadata, readonly, send, modify} and `GMAIL_HOSTS`. Headers with a line break are refused, so a caller cannot add a header.
- **The Gmail tool ("Sovereign Mail")**: SovereignWebsite/Site__Tool__Google__Gmail dev 6eaabc4, live at https://gmail.google.tool.sovereignweb.site/app/mailbox/.
  - `mailbox/mail.mjs` (387 lines): `createMailbox`, `validateDraft`, `replyFields`, and similar. It is UI-free.
  - `mailbox/mailbox.mjs` (645 lines): its full-inbox UI.
  - It vendors G17 v0.8.0.
  - Its CSP: `script-src 'self' https://accounts.google.com/gsi/client`; `connect-src https://gmail.googleapis.com https://openidconnect.googleapis.com https://accounts.google.com/gsi/`; `frame-src https://accounts.google.com/gsi/`; `style-src 'self' https://accounts.google.com/gsi/style`.
- **Sign-in**: Google Identity Services (GIS) token client. The token is held in page memory only, and each feature gets its own grant.
  - The OAuth client is public id 156007469166-cjrampru5mprlba8tnqatl0jr0jc7d50.apps.googleusercontent.com, Sovereign Mail's Web client in Google project sovereign-apps (External, Testing).
- **The CRM's own Gmail code today**: `crm/gmail/` (G0, G1 and I1 inbox read: oauth.mjs, api.mjs, inbox.mjs). This is CRM-written Gmail code, so these pages would replace it.
  - I1 is staged row 3, with Dinis's yes and landing now. It can stay until E lands, then be retired in E's patch.

## The plan

1. **Pin, do not write.** The CRM build copies G17 v0.11.0 from `/api/v0/v0.11/v0.11.0/` and Sovereign Mail's `mail.mjs` and full-inbox UI at commit 6eaabc4.
   - It checks every file's sha256 against G17's `manifest.json`, and against hashes recorded in the patch for Sovereign Mail.
   - It refuses the build on any mismatch.
   - The copied files are served from the CRM's own origin under `/mail/`, so the browser never loads third-party script at run time.
   - Raising the version is a one-line change plus new hashes, reviewed like any patch.
   - The alternative is a runtime `import` from appdata.google.tool.sovereignweb.site with an import map that carries integrity. This is weaker: the CSP gains a host, and integrity support varies by browser. Not proposed.
2. **Three pages**, each its own HTML page, with its own strict CSP (the tool's own, above) and no CRM app script.
   - **Send** (`/mail/send/`): To, Cc, Subject and Text, checked by `validateDraft`; then `createGmail(session).send(...)`.
     - Grant: gmail.send only.
     - "Show what will be sent" comes first; the message goes only when Dinis presses Send himself.
   - **Received** (`/mail/received/`): the newest 25 in INBOX (From, Subject, Date), from `list({ labelIds: ['INBOX'] })` with gmail.metadata.
     - Opening one reads its text with `get(id, { full: true })`, which needs gmail.readonly, asked on that press.
     - Mail shows as text only (`messageText`), never as HTML.
   - **Inbox** (`/mail/inbox/`): Sovereign Mail's own full-inbox UI (`mailbox.mjs` and `mail.mjs`), unchanged and pinned, under the CRM's origin, with its CSP. It reads, searches, replies and sends. Modify (labels, archive, drafts) is asked only if he presses those.
   - The CRM itself gets one link, "Email", in More, to `/mail/`. A person's page "Write to them" can later open Send with To filled. That would be a separate small item.
3. **The CRM's glue** is the HTML of Send and Received (form and list) and about 80 lines of page wiring. It holds no Google calls of its own: every request goes through G17's session. Inbox is entirely Sovereign Mail's code.
4. **Tests.** Unit: the build's hash check (pass, and fail on a changed byte), the page CSPs, and that no `crm/mail/` file calls `fetch` itself. Browser, Chromium 131, without Google:
   - each page draws at 390 and 1440, passes axe, and loads no script that isn't from the CRM's own site;
   - Send refuses a line break in Subject (G17);
   - Inbox opens its sample mailbox (Sovereign Mail's sample.mjs works without sign-in).
5. **Size.** One patch. About 4 to 6 USD.

## Only Dinis can do

1. **Allow the origin.** In Google Cloud console, project sovereign-apps, OAuth client 156007469166-…: add `https://crm.tool.sovereignweb.site` as an Authorized JavaScript origin. GIS needs no redirect URI.
2. **Test user.** The client is External and Testing, so his Google address must be on its test users. Restricted scopes (gmail.readonly) work for test users without verification.
3. **Who sends.** Your rule since 15 Dec 15:24 UTC is "for now only me sends emails, and at most the CRM creates drafts". Does Send, where you press Send yourself, count as you sending? The plan assumes yes, since "test ... send". If not, Send makes a Gmail draft instead, which needs gmail.modify in G17, a broader grant.
4. **Which origin.** The CRM's own origin (`/mail/` on crm.tool.sovereignweb.site) is proposed: it is hosted today. crm.security earlier preferred a separate origin (F-G1, gmail.crm.tool.sovereignweb.site) so a Gmail token never shares an origin with CRM page scripts. That host is not served yet; infra would host it, with its own DNS.
   - Mitigation on the shared origin: the mail pages load no CRM script, and the token stays in memory in that page only.
   - crm.security to choose.

## For crm.security

- The origin question (point 4).
- Pinned copies with hash checks, against runtime import.
- Scopes per page: Send gmail.send; Received metadata, then readonly on open; Inbox as Sovereign Mail asks them.
- Mail shown as text only.
- I1 retired once E lands.
