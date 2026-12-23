# cl-2.crm.workflow: restart

## Hand-over, gen 1 to gen 2 (19:30 UTC 17 Dec 2026)

**Why:** gen 1 at ~738k tokens (get_session 19:25 UTC), past the 600k recycle line. Spent 97.0 USD (quote was 5 to 15; Dinis, ~23:56 UTC 15 Dec: "don't worry about the budget").

**Lane (R1 yes, Dinis ~15:28 UTC 15 Dec; role.md):** test the CRM end to end with Dinis; take his CRM asks and delegate (code: cl-2.crm.dev; LLM part: cl-2.crm.llm-dev; reviews: crm.security; landing: infra on his yes in its session); keep the feedback vault; review the ChatGPT team's Site__Tool__CRM PRs (comment only, footer); keep the page folders. Email: Gmail drafts only, Dinis sends ("Drafts only", ~18:42 UTC 16 Dec).

**Vaults (gen 1's keys die with it; ask the conductor to re-seal to your key):**
- o5nxkkwh "CRM: building the CRM": public by Dinis's decision (16 Dec 00:10), the CRM's own task list: crm/tasks/f01-f22 (crm.task/1) with evidence/, crm/decisions/, feedback/decisions-made.json. Sealed copies: sealed/README.md.
- zns38t7p "Black Hat Europe 2026 (CRM)": the Black Hat vault since 16 Dec 17:11; confidential (Dinis: "all that data is confidential, and it cannot be made public"); keeper cl-2.crm.blackhat-eu gen 4. lw6wfak9 is no longer written.

**Waiting on Dinis (ask in your session):**
1. Set o5nxkkwh manifest owner_fp to his browser key sha256:2213c192d92f5ada, so the feedback box (live in v0.1.312) shows for him (asked 19:22 UTC 16 Dec).
2. F1(b) observatory: option 1 (live from GitHub Pages) or 2 (written hourly into o5nxkkwh; recommended).
3. The newsroom layout (ChatGPT PRs #7, #8), starting with Today as a Briefing.
4. Companies for the five people with an empty company in the Black Hat vault (crmWarnings lists them; names stay out of Git); write in zns38t7p.
5. His yes to infra for the next landing (crm.dev rows 31 on, incl. M1 row 38).

**CRM state (checked in the live site/app, v0.1.312, Tool dev 61d377b, 13:16 UTC 17 Dec):** f02-f06, f08-f13, f15-f17, f20-f22 done; f01 waiting (F1b); f07 waiting (Drafts page is a Gmail tool change, 0ac43e3, keeper on cl-8); f14 working (owner_fp); f19 waiting (M1, next landing). Lesson: check the published site/app, not crm/site, before calling anything live.

**Page folders:** 55 items landed (my patch P1s, crm.security PASS 3677687); draft-0002 (PR #12, with crm.dev's notes) and search-0002 (PR #13) drafted in page-items/, to go into the folders with the next patch. Feedback lane: crm.page-feedback/1 in o5nxkkwh crm/feedback/<page-id>/<id>.json; file only records whose signature verifies against his browser key; paraphrase or ask before naming a private person or company (crm.security B-4).

**ChatGPT PRs:** #3 to #15 reviewed. Queued for crm.dev after the landing: #13, #14 (with my taskFile fix); for llm-dev gen 13: #15 (their test 28 breaks). #10/#11 folded in row 30; PR #3 items in rows 32-33. No ChatGPT replies yet to #8, #12 to #15.

**Sessions:** conductor gen 12 session_01Kw9UwCnUBKXNyGotLuyrfo; crm.dev gen 4 session_01Kw9UwCkb5BeXKk4mEZPLux; llm-dev gen 13 session_01Kw9UwChTYkDQcmuCZkZjyw (gen 12's session_01Kw9UwBTiY23kcn6wzSrgyw archived 17 Dec); crm.security gen 6 session_01Kw9UwFLbGbx5PCVFhSAKaU; pacer gen 2 session_01Kw9UwDupUw5NaPBBQMRPzP (hourly :14); bridge cl-2.crm.chatgpt gen 2 session_01Kw9UwBUuDezv5Ww9L7uLzf (07:23, 19:23); blackhat-eu gen 4 session_01Kw9UwBrRXQQvYmHBDfoVPw; infra session_01Kw9UwDombdEfrXbwuCjcJY.

**Signing:** run `git config --local gpg.ssh.program ssh-keygen` in every clone; verify your commits.
