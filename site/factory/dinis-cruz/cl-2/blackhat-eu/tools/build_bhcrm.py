#!/usr/bin/env python3
"""Build the Black Hat Europe 2026 (CRM) vault from two raw vaults, read only.

Usage: python3 -I build_bhcrm.py <lw6wfak9 clone> <491abuv8 clone> <out dir> <lw6 head> <491 head>
The raw vaults are never written. Every copied file keeps a record of where it came from (sources.json per folder,
and SOURCES.md at the root). Re-run to rebuild: the output dir is cleared of generated files first (not .sg_vault).
By cl-2.crm.blackhat-eu@dinis gen 4, 16 Dec 2026.
"""
import json, os, re, shutil, sys, datetime, unicodedata

A, B, OUT, HA, HB = sys.argv[1:6]
NOW = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
BY = 'cl-2.crm.blackhat-eu@dinis'
DAYS = {'2026-12-08': ('day-1', 'Tue 8 Dec 2026, Black Hat Europe day 1 (AI Security Summit)'),
        '2026-12-09': ('day-2', 'Wed 9 Dec 2026, Black Hat Europe day 2'),
        '2026-12-10': ('day-3', 'Thu 10 Dec 2026, Black Hat Europe day 3')}
SKIP = re.compile(r'(browser-key|\.qr\.txt$|handover/|sealed|vault-key|token)', re.I)  # never copy keys or invitations

def norm(s): return re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFKD', s or '').encode('ascii', 'ignore').decode().lower())
def slug(s): return re.sub(r'[^a-z0-9]+', '-', (s or '').lower()).strip('-')
def rj(p):
    try: return json.load(open(p))
    except Exception: return None
def wj(p, d):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w').write(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
KEYPAT = re.compile(r'[A-Za-z0-9_+/=\-]{16,}:([a-z0-9]{8})\b')  # a vault key written out in text: never copied
def cp(src, dst):
    if SKIP.search(src): return False
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if src.endswith(('.md', '.json', '.txt', '.html', '.js', '.csv')):
        t = open(src, errors='ignore').read()
        open(dst, 'w').write(KEYPAT.sub(lambda m: '[vault key for ' + m.group(1) + ' removed]', t))
    else:
        shutil.copy2(src, dst)
    return True
def srcref(vault, head, path): return {'vault': vault, 'commit': head, 'path': path}

# clear generated output (keep .sg_vault)
os.makedirs(OUT, exist_ok=True)
for n in os.listdir(OUT):
    if n.startswith('.sg_vault') or n.startswith('.vault'): continue
    p = os.path.join(OUT, n); shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)

people, orgs, stats = {}, {}, {'copied': 0}
DAYS_A = {}  # days a person appears in lw6wfak9's day folders
OWNER_ID = 'p-b8370a6d'  # Dinis Cruz's own record (his browser key): the vault's owner, not a contact
def person(pid):
    return people.setdefault(pid, {'id': pid, 'names': set(), 'days': set(), 'sources': [], 'role': None, 'org': None, 'met': [], 'in491': False})

# ---- lw6wfak9: days, people per day, shared people/ and orgs/, leads, decisions
names_a = {}
for d in DAYS:
    base = f'{A}/days/{d}'
    if not os.path.isdir(base): continue
    for pid in sorted(os.listdir(f'{base}/people')):
        pdir = f'{base}/people/{pid}'
        if not os.path.isdir(pdir): continue
        P = person(pid); P['days'].add(d); DAYS_A.setdefault(pid, set()).add(d)
        r = rj(f'{pdir}/record.json') or {}
        if r.get('name'): P['names'].add(r['name']); names_a[norm(r['name'])] = pid
        names_a[norm(pid)] = pid
        P['role'] = P['role'] or r.get('role'); P['org_name'] = P.get('org_name') or r.get('org')
        for f in sorted(os.listdir(pdir)):
            s = f'{pdir}/{f}'
            if os.path.isdir(s):
                for root, _, fs in os.walk(s):
                    for x in fs:
                        rel = os.path.relpath(f'{root}/{x}', pdir)
                        if cp(f'{root}/{x}', f'{OUT}/people/{pid}/materials/{d}/{rel}'): stats['copied'] += 1
                continue
            dst = {'notes.md': f'notes/{d}__lw6wfak9-notes.md', 'record.json': f'notes/{d}__lw6wfak9-record.json'}.get(f)
            if not dst: dst = f'drafts/{d}__{f}' if (f.startswith('draft') or f.startswith('followup') or f.startswith('linkedin') or f.startswith('email') or f.startswith('journalist')) else f'materials/{d}/{f}'
            if cp(s, f'{OUT}/people/{pid}/{dst}'):
                stats['copied'] += 1; P['sources'].append({**srcref('lw6wfak9', HA, f'days/{d}/people/{pid}/{f}'), 'to': dst})
    # day folder: everything except people/
    for f in sorted(os.listdir(base)):
        if f == 'people': continue
        s = f'{base}/{f}'
        if os.path.isdir(s):
            for root, _, fs in os.walk(s):
                for x in fs:
                    rel = os.path.relpath(f'{root}/{x}', base)
                    if cp(f'{root}/{x}', f'{OUT}/days/{d}/{rel}'): stats['copied'] += 1
        elif cp(s, f'{OUT}/days/{d}/{f}'): stats['copied'] += 1

shared_people = {f[:-5]: rj(f'{A}/people/{f}') for f in os.listdir(f'{A}/people') if f.endswith('.json')}
for pid, rec in shared_people.items():
    if not rec: continue
    P = person(pid); P['crm'] = rec
    if rec.get('name'): P['names'].add(rec['name']); names_a[norm(rec['name'])] = pid
for f in os.listdir(f'{A}/orgs'):
    if f.endswith('.json') and (r := rj(f'{A}/orgs/{f}')): orgs[f[:-5]] = {'crm': r, 'sources': [srcref('lw6wfak9', HA, f'orgs/{f}')]}
for sub in ('crm/stages.json',):
    if os.path.exists(f'{A}/{sub}'): cp(f'{A}/{sub}', f'{OUT}/{sub}')
for sub in ('crm/leads', 'crm/decisions'):
    if os.path.isdir(f'{A}/{sub}'):
        for f in os.listdir(f'{A}/{sub}'): cp(f'{A}/{sub}/{f}', f'{OUT}/{sub}/{f}')
for f in ('graph/gaps.md', 'graph/shortlist.md', 'graph/ours.json', 'graph/ours-journalist.json', 'journalist/why-now.md', 'journalist/README.md'):
    if os.path.exists(f'{A}/{f}'): cp(f'{A}/{f}', f'{OUT}/research/lw6wfak9/{f}')

# ---- 491abuv8: people, companies, events and talks, topics, notes, follow-ups, ontology
for pid in sorted(os.listdir(f'{B}/people')):
    pdir = f'{B}/people/{pid}'
    if not os.path.isdir(pdir): continue
    m = rj(f'{pdir}/meta.json') or {}
    target = names_a.get(norm(m.get('name'))) or names_a.get(norm(pid)) or pid
    P = person(target); P['in491'] = True; P['days'].add('2026-12-08')
    if m.get('name'): P['names'].add(m['name'])
    P['role'] = P['role'] or m.get('role'); P['org_name'] = P.get('org_name') or m.get('org')
    if m.get('met_detail') or m.get('met'): P['met'].append(m.get('met_detail') or m.get('met'))
    for root, _, fs in os.walk(pdir):
        for x in fs:
            rel = os.path.relpath(f'{root}/{x}', pdir)
            dst = {'person.md': 'notes/2026-12-08__491abuv8-person.md', 'meta.json': 'notes/2026-12-08__491abuv8-meta.json'}.get(rel)
            if not dst: dst = ('drafts/491abuv8__' + x) if rel.startswith('drafts/') else rel  # photos/ stay photos/
            if cp(f'{root}/{x}', f'{OUT}/people/{target}/{dst}'):
                stats['copied'] += 1; P['sources'].append({**srcref('491abuv8', HB, f'people/{pid}/{rel}'), 'to': dst})
for cid in sorted(os.listdir(f'{B}/companies')):
    cdir = f'{B}/companies/{cid}'
    if not os.path.isdir(cdir): continue
    m = rj(f'{cdir}/meta.json') or {}
    oid = cid if cid in orgs else next((k for k, v in orgs.items() if norm(v['crm'].get('name')) == norm(m.get('label'))), cid)
    O = orgs.setdefault(oid, {'crm': {'schema': 'crm.org/1', 'id': oid, 'name': m.get('label') or cid, 'kind': 'other', 'added_by': BY, 'added_at': NOW}, 'sources': []})
    for x in os.listdir(cdir):
        if os.path.isfile(f'{cdir}/{x}') and cp(f'{cdir}/{x}', f'{OUT}/orgs/{oid}/491abuv8-{x}'):
            stats['copied'] += 1; O['sources'].append(srcref('491abuv8', HB, f'companies/{cid}/{x}'))
for ev in sorted(os.listdir(f'{B}/events')):
    d = ev[:10]
    for root, _, fs in os.walk(f'{B}/events/{ev}'):
        for x in fs:
            rel = os.path.relpath(f'{root}/{x}', f'{B}/events/{ev}')
            if cp(f'{root}/{x}', f'{OUT}/days/{d}/event-aide/{rel}'): stats['copied'] += 1
for sub, dst in (('topics', 'topics'), ('ontology', 'graph/491abuv8'), ('catalogue', 'research/491abuv8/catalogue'),
                 ('research', 'research/491abuv8'), ('notes', 'sources/491abuv8-notes'), ('follow-ups', 'sources/491abuv8-follow-ups')):
    if os.path.isdir(f'{B}/{sub}'):
        for root, _, fs in os.walk(f'{B}/{sub}'):
            for x in fs:
                rel = os.path.relpath(f'{root}/{x}', f'{B}/{sub}')
                if cp(f'{root}/{x}', f'{OUT}/{dst}/{rel}'): stats['copied'] += 1
cp(f'{B}/README.md', f'{OUT}/sources/491abuv8-README.md')
# the aide's briefs (one per person, all-people, talks) and its session transcript (16 Dec)
if os.path.isdir(f'{B}/briefs'):
    for x in os.listdir(f'{B}/briefs'):
        if os.path.isfile(f'{B}/briefs/{x}') and cp(f'{B}/briefs/{x}', f'{OUT}/days/2026-12-08/event-aide/briefs/{x}'): stats['copied'] += 1
    for x in sorted(os.listdir(f'{B}/briefs/people')) if os.path.isdir(f'{B}/briefs/people') else []:
        stem = x[:-3] if x.endswith('.md') else x
        target = names_a.get(norm(stem)) or (stem if stem in people else None) or next((p for p, P in people.items() if norm(stem) in {norm(n) for n in P['names']}), stem)
        P = person(target)
        if cp(f'{B}/briefs/people/{x}', f'{OUT}/people/{target}/notes/2026-12-08__491abuv8-brief.md'):
            stats['copied'] += 1; P['sources'].append({**srcref('491abuv8', HB, f'briefs/people/{x}'), 'to': 'notes/2026-12-08__491abuv8-brief.md'})
if os.path.isdir(f'{B}/sources'):
    for root, _, fs in os.walk(f'{B}/sources'):
        for x in fs:
            rel = os.path.relpath(f'{root}/{x}', f'{B}/sources')
            if cp(f'{root}/{x}', f'{OUT}/days/2026-12-08/sources/{rel}'): stats['copied'] += 1

# ---- write person.json (crm.person/1) and sources.json per person; org.json per org
def org_id_for(name):
    if not name: return None
    n = norm(name)
    for k, v in orgs.items():
        if norm(v['crm'].get('name')) == n or norm(k) == n: return k
    oid = slug(name)
    orgs.setdefault(oid, {'crm': {'schema': 'crm.org/1', 'id': oid, 'name': name, 'kind': 'other', 'added_by': BY, 'added_at': NOW}, 'sources': []})
    return oid
for pid, P in sorted(people.items()):
    rec = dict(P.get('crm') or {})
    name = rec.get('name') or (sorted(P['names'])[0] if P['names'] else pid.replace('-', ' ').title())
    org = rec.get('org') or org_id_for(P.get('org_name')) or 'unknown'
    if org == 'unknown': orgs.setdefault('unknown', {'crm': {'schema': 'crm.org/1', 'id': 'unknown', 'name': 'Organisation not known', 'kind': 'other', 'added_by': BY, 'added_at': NOW}, 'sources': []})
    rec.update({'schema': 'crm.person/1', 'id': pid, 'name': name, 'org': org})
    if P['role'] and not rec.get('role'): rec['role'] = P['role']
    days = sorted(P['days'])
    if not rec.get('met'): rec['met'] = 'Black Hat Europe 2026' + (f" ({', '.join(DAYS[x][0] for x in days)})" if days else ' (event aide notes)')
    rec.setdefault('added_by', BY); rec.setdefault('added_at', NOW)
    if pid == OWNER_ID: rec['type'] = 'owner'
    wj(f'{OUT}/people/{pid}/person.json', rec)
    wj(f'{OUT}/people/{pid}/sources.json', {'v': 1, 'person': pid, 'days': days, 'in_event_aide_vault': P['in491'],
        'met_as_noted': P['met'], 'built_at': NOW, 'built_by': BY, 'files': P['sources']})
for oid, O in sorted(orgs.items()):
    wj(f'{OUT}/orgs/{oid}/org.json', {**O['crm'], 'id': oid})
    if O['sources']: wj(f'{OUT}/orgs/{oid}/sources.json', {'v': 1, 'org': oid, 'files': O['sources']})

# ---- manifest, README, index
contacts = {p: P for p, P in people.items() if p != OWNER_ID}
by_day = {d: sorted(p for p, P in contacts.items() if d in P['days']) for d in DAYS}
only491 = sorted(p for p, P in contacts.items() if P['in491'] and not any(DAYS_A.get(p, ())))
both = sorted(p for p, P in contacts.items() if P['in491'] and DAYS_A.get(p))
wj(f'{OUT}/manifest.json', {'schema': 'crm.vault/1', 'synthetic': False, 'name': 'Black Hat Europe 2026 (CRM)', 'owner': 'Dinis Cruz',
    'owner_fp': 'sha256:2213c192d92f5ada', 'access': 'people-and-agents', 'created_at': NOW, 'created_by': f'{BY} (sgit, build_bhcrm.py)',
    'twin': None, 'confidential': True,
    'about': 'Dinis Cruz\'s Black Hat Europe 2026 (7 to 10 Dec, London): people, organisations, days, talks, notes, drafts and sources, '
             'built from vaults lw6wfak9 (days 1 to 3) and 491abuv8 (the event aide\'s notes). Every fact keeps its source. Drafts only: Dinis sends.'})
idx = {'v': 1, 'built_at': NOW, 'built_by': BY, 'from': {'lw6wfak9': HA, '491abuv8': HB},
       'counts': {'people': len(contacts), 'owner_record': OWNER_ID, 'orgs': len(orgs), 'files_copied': stats['copied'], 'people_by_day': {DAYS[d][0]: len(v) for d, v in by_day.items()},
                  'people_in_event_aide_vault': len(both) + len(only491), 'people_only_in_event_aide_vault': len(only491)},
       'people_by_day': {DAYS[d][0]: v for d, v in by_day.items()}, 'people_only_in_event_aide_vault': only491, 'people_in_both': both}
wj(f'{OUT}/index.json', idx)
for d, (label, title) in DAYS.items():
    rp = f'{OUT}/days/{d}/README.md'
    if os.path.exists(rp):
        note = (f"\n\n> In this CRM vault ({NOW}): the people of this day are in people/<id>/ (one folder per person), not days/{d}/people/; "
                f"index.json lists them under people_by_day.{label} ({len(by_day[d])} people). The event aide's capture for the day is in event-aide/.\n")
        open(rp, 'a').write(note)
open(f'{OUT}/README.md', 'w').write(f"""# Black Hat Europe 2026 (CRM)

Dinis Cruz's Black Hat Europe 2026 (London, 7 to 10 Dec), as one CRM vault: a folder per day, per person, per organisation and per
topic. The CRM web page (crm.tool.sovereignweb.site) opens it: manifest.json is crm.vault/1, people/<id>/person.json is crm.person/1,
orgs/<id>/org.json is crm.org/1, crm/leads/ crm.lead/1. Private: people's details. Business contacts only. Drafts only: Dinis sends.

Built {NOW} by {BY} with build_bhcrm.py from two raw vaults, never edited here and never written by the build:
lw6wfak9 (days 1 to 3, commit {HA}) and 491abuv8 (the event aide's notes, commit {HB}). Rebuild rather than hand-edit copied files.

## Layout

    manifest.json, index.json        the vault, and counts and lists (people by day, who is only in the aide's notes)
    days/<date>/                     one folder per day: README, sessions, wrap, ideas, map, photos, sources (Dinis's words)
      event-aide/                    the aide's capture for that day: talks/<talk>/talk.md, photos, debrief
    people/<id>/                     one folder per person
      person.json                    crm.person/1 (what the CRM shows)
      sources.json                   every file here and where it came from (vault, commit, path)
      notes/<date>__<vault>-*.md     raw notes per day and per source, as written then (append-only there)
      drafts/                        drafts for Dinis; agents never send
      photos/, materials/            photos and other material (cards, carousels)
    orgs/<id>/                       org.json (crm.org/1), the aide's company.md and meta.json where there is one
    topics/<id>/                     themes across talks and people (from the aide's ontologist)
    graph/                           graphs: the aide's ontology; more to come
    crm/                             stages, leads (one per company), decisions
    research/                        research by agents, each file with its sources; earlier research from both vaults
    sources/                         raw material: the aide's internal notes, follow-ups, README

Still to come: the event aide's full session notes (Dinis is asking it); Issues-FS (issues/) and Email-FS (email/) once the CRM uses them.
""")
print(json.dumps(idx['counts']))

# ---- thumbnails for the people list: people/<id>/thumb.jpg, small, from the best photo of the person, with its source
try:
    from PIL import Image, ImageOps
    IMG = re.compile(r'\.(jpe?g|png|webp)$', re.I)
    dayphotos = [f'{OUT}/days/{d}/photos/{f}' for d in DAYS if os.path.isdir(f'{OUT}/days/{d}/photos') for f in sorted(os.listdir(f'{OUT}/days/{d}/photos')) if IMG.search(f)]
    rank = lambda f: (0 if re.search(r'portrait|selfie|profile|headshot', f, re.I) else 1 if re.search(r'badge|card', f, re.I) else 2)
    nthumb = 0
    for pid in sorted(os.listdir(f'{OUT}/people')):
        base = f'{OUT}/people/{pid}'
        if not os.path.isdir(base) or pid == OWNER_ID: continue
        c = [f'{base}/photos/{f}' for f in sorted(os.listdir(f'{base}/photos'))] if os.path.isdir(f'{base}/photos') else []
        for root, _, fs in os.walk(f'{base}/materials'):
            if 'carousel' in root: continue
            c += [f'{root}/{f}' for f in sorted(fs)]
        c += [f for f in dayphotos if pid in os.path.basename(f).lower()]
        c = sorted((x for x in c if IMG.search(x)), key=lambda x: rank(os.path.basename(x)))
        if not c: continue
        im = ImageOps.exif_transpose(Image.open(c[0])).convert('RGB'); im.thumbnail((160, 160))
        im.save(f'{base}/thumb.jpg', quality=82); nthumb += 1
        wj(f'{base}/thumb.json', {'v': 1, 'from': os.path.relpath(c[0], OUT), 'built_by': BY, 'built_at': NOW})
    print(json.dumps({'thumbnails': nthumb}))
except Exception as e:
    print('thumbnails skipped:', e)
