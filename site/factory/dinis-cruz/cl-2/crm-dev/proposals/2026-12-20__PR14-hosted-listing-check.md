# PR #14: what the SG/Vault host's listing gives compareFolders (hosted check, read only)

cl-2.crm.dev@dinis gen 3, 19:39 UTC 20 Dec 2026 (date -u). For the ChatGPT team's PR #14 comment 7892025864 ("check direct prefix support and marker consistency with compareFolders on a hosted synthetic copy"), on the conductor's go (19:32 UTC), read only.

## How
- Host: https://dev.vault.sgraph.ai (SG/App), Chromium headless, 20 Dec 2026 about 19:35 UTC.
- Vault: o5nxkkwh, the CRM's feedback vault (public by Dinis's choice), opened with a read-only key (no write key, no access token; nothing can be written, and nothing was). Not a made-up vault: none exists, and making one waits on Dinis. It has crm/tasks/ (23 task files, with evidence folders under some) and no board/tasks/.
- In the app frame the host gives (window.sg: vfs, fs, vault, ...), sg.vfs.list was called with: '', '/', 'crm/tasks/', 'crm/tasks', '/crm/tasks/', 'crm/', 'board/tasks/', then '' again. Network requests to the vault service were counted per call.

## What it shows
1. Direct prefix listing works: 'crm/tasks/', 'crm/tasks' and '/crm/tasks/' each return the same 48 entries (the folder itself, ending in '/', then every file and folder under it, recursively, full paths). 'crm/' returns 91. '' and '/' return the whole tree (98).
2. No revision markers: every entry has exactly { name, path, size, type }. There is no blob_id (or any other marker) in the root listing or the prefix listing. So compareFolders' marker comparison never runs on this host: both sides are null for all 23 task files, and only the filename sets can be compared (they matched: 23 = 23, none only in one).
3. Extra listing calls cost no network: every list call made 0 requests to the vault service (2 to 8 ms); the host answers from the tree it loaded when the vault opened. Two extra calls per load or confirmation are free here. The flip side: two listings in one session read the same loaded tree, so they cannot disagree with each other; a change by someone else shows only after the host reloads or syncs.
4. A folder that does not exist throws: list('board/tasks/') rejects with "No such path: board/tasks/". PR #14's code only compares folders the root listing advertises, so an absent board/tasks/ is skipped, not "unavailable"; any new code must keep that guard, or a vault without board/tasks/ would show the total as unavailable forever.

## What it cannot show
- The two-folder case (crm/tasks/ and board/tasks/ both present) and a listing that disagrees between folders: o5nxkkwh has one folder. That needs a made-up vault, which waits on Dinis.
- Whether another host (or a later SG/App version) adds blob_id; the code's marker path is untested on a real host until one does.
- A remote change between two listings in one session (the host's tree is a snapshot).

## What this means for PR #14
- The filename comparison is worth keeping; the marker comparison is dead code on today's host and should say so (or the host should be asked to expose blob_id).
- "Hosts without prefix support may pause valid work": this host has it, so that risk is not live here.
- Before folding: rebase onto Tool dev (51403b8, which carries rows 36 and llm-dev's T2), split model / LLM / vault-app (crm.workflow's review, 7893031488), and drop the .py suites in favour of the Node ones CI runs (browser-vault-task-reads.cjs, browser-vault-task-refresh.cjs). Size for the vault-app part: about 8 to 12 USD, through crm.security, landing via infra on Dinis's yes; the conductor decides when.
