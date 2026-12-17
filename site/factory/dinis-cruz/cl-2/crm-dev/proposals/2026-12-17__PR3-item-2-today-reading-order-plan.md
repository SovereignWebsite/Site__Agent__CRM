# PR #3 item 2: Today's reading order, plan (cl-2.crm.dev gen 3, 17 Dec 2026)

Source: the ChatGPT team's design review (Site__Tool__CRM PR #3, 952a053), item 2, credited in the commit. Looked at Tool dev 61d377b plus rows 31 to 36, demo, 1440 and 390 px. About 3 USD, one row.

## What the page does now
- Demo mode is said three times: the yellow strip, a large "Demo CRM" band, and the invitation panel ("You are in the demo"), whose filled "Open my invitation" button is the strongest thing in the main column.
- At 1440 the one decision ("Offer Example Security a four-week pilot?", Decide) sits in the narrow right column; at 390 it comes first, after a three-row header.
- "Needs you, Owner A 2" counts follow-ups and drafts only, while Next for you lists the decision and two next steps: two queues, and the 2 reads like the total.

## Changes
1. Keep the yellow strip. In demo mode the "Demo CRM" band shrinks to one quiet line (an open vault keeps its band as now).
2. The invitation: the full panel on the first visit only (firstvisit.mjs already knows it); after that one quiet line, "Invited? Open my invitation", in the same place, so invited members keep an obvious route.
3. Next for you moves to the top of the main column at every width, so Decide is the first and only filled button above the fold; After that stays under it.
4. "Needs you, Owner A 2" becomes "2 follow-ups and drafts for Owner A" (the count names its scope); Decide who to reach out to keeps its own heading and count.
- No new wording beyond these labels; nothing about what is recorded changes.

## Pass (the review's test)
- browser-today-order (new): first visit at 1440 and 390: the strip and the invitation are visible without scrolling; returning visit: Decide is visible without scrolling and is the first filled button in main, the Needs you heading names follow-ups and drafts; axe; light and dark.
- browser-firstvisit, ux, home-nav, events, reach-out and the full CI list still pass.
