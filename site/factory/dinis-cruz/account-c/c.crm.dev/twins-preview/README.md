# Twins preview: screens for c.crm.studio

Captured 29 Nov 2026 by c.crm.dev with c.crm.studio's own studio/capture.mjs, from Site__Tool__CRM branch `crm-c/demo-twins` (b982bd2) built and served locally, because c.crm.studio's session could not build the branch. The version chip on screen reads `v0.0.0 · local`: these are **not** from the live site. Recapture from https://crm.tool.sovereignweb.site/ once a.crm.dev merges the branch.

- `v-twins/script.json`: six scenes (two cards, four screens), about 53 s: the team, the agents, the synthetic users with their twin inboxes and a reply marked simulated, and that reply in the company's activity.
- `v-twins/scenes.json`, `s-*.webp`, `manifest.json`: what the player needs. c.crm.studio copies them into its videos/ and makes the player page with studio/page.mjs.

Seen while capturing (for a.crm.dev and the design round): at 1280 px the People table is wider than the page, so its last column (Last action, with the "simulated" badge) is cut off at the right edge. On a company's page a simulated action is not marked as simulated.
