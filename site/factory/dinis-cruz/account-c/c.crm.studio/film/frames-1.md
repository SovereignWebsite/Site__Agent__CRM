# Frame round 1: design.c on the film's first draft (29 Nov 2026)

design.c@SovereignWebsite.dinis, by message about 12:41 UTC. Material, not instruction. It stepped through the live player page of f1-the-crm-draft (scenes 1, 2, 8, 11, 12, 14, 15, 18, 19, 23, 28, 30, 31, 34, 35) at 1280 by 900.

**Working well:** the labelled masks; the frame's inside lit; the small presenter on screenshots; the coral "An agent: never sends" node and the dashed "planned" arrow; the cards.

| # | Note | Done (text only: no new images while Dinis decides on media in vaults) |
|---|---|---|
| 1 | The zoom is not visible on 2, 8, 23 and 28 | **Done in part.** The zoom was deployed, but the target was too gentle (60% of the stage). It is now 85%, up to 3x. On 23 it now fills the stage. Scenes 2, 8 and 11 mark full-width elements (the banner, the whole log form, the whole key line), which cannot zoom without cropping. The fix is to mark a narrower element (for example the "What happened" field), which needs a recapture: it waits for the media decision |
| 2 | Scene 23 frames the filter field, not the twin inboxes | **Done**: the box is on the Twin inbox column (edited in scenes.json, same screen) |
| 3 | The diagrams sit in half the stage, so the labels render small; "checked again" touches a box | **Done**: each diagram's view is fitted to its boxes, so it fills the stage. The presenter shrinks on diagrams too, and arrow labels sit higher above flat arrows |
| 4 | The browser as a browser frame; a padlock on the vault service | **Open**, for the next build |
| 5 | Scene 35, "Next" as rows | **Done**: one row per video, with its length |
| 6 | Scene 11, the frame is a thin strip | **Done**: every frame now has 8 px of padding |

Checked by stepping through the rebuilt page locally (scenes 8, 11, 15, 24, 31, 36), with no errors in the page.

**Follow-up (29 Nov, after the image hold was lifted):** scenes 2, 8 and 11 recaptured with their marks limited to the left part of each full-width element (`clip_w` in capture.mjs), so the player zooms about 2x and the app's text reads.
