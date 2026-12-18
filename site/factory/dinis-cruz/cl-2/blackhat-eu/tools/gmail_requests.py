#!/usr/bin/env python3
"""List the Gmail-draft requests in a CRM vault clone that have no done record, and check each against its draft.

Usage: python3 -I gmail_requests.py <vault clone> [--done <id> <gmail draft id> <view url> <agent>]
Prints, per pending request: id, to, subject, draft path, and whether the draft's SHA-256 still matches (a changed draft
is refused: ask Dinis to press the button again). Never prints the draft body. With --done, writes
outbox/gmail/done/<id>.json. The Gmail draft itself is made by the agent with its Gmail connector; nothing is ever sent.
By cl-2.crm.blackhat-eu@dinis gen 4, 18 Dec 2026.
"""
import hashlib, json, os, sys, datetime
V = sys.argv[1]
R, D = f'{V}/outbox/gmail/requests', f'{V}/outbox/gmail/done'
if '--done' in sys.argv:
    i = sys.argv.index('--done'); rid, did, url, by = sys.argv[i + 1:i + 5]
    os.makedirs(D, exist_ok=True)
    json.dump({'v': 1, 'id': rid, 'gmail_draft_id': did, 'viewUrl': url, 'made_by': by,
               'made_at': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'sent': False},
              open(f'{D}/{rid}.json', 'w'), indent=2)
    print('done record written:', f'outbox/gmail/done/{rid}.json'); sys.exit(0)
for f in sorted(os.listdir(R)) if os.path.isdir(R) else []:
    if not f.endswith('.json'): continue
    r = json.load(open(f'{R}/{f}')); rid = r.get('id') or f[:-5]
    if os.path.exists(f'{D}/{rid}.json'): continue
    dp = f"{V}/{r['draft']}"; ok = os.path.exists(dp) and hashlib.sha256(open(dp, 'rb').read()).hexdigest() == r.get('draft_sha256')
    print(json.dumps({'id': rid, 'to': r.get('to'), 'subject': r.get('subject'), 'draft': r['draft'], 'hash_matches': ok, 'requested_at': r.get('requested_at')}))
