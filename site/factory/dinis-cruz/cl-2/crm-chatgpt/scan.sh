# A wake scan, read only: compares the heads in agent.json last_read with the ChatGPT team repository and Site__Tool__CRM.
# Needs the three clones at the paths on the next line. Send the output to a file and read only the parts you need.
C=/home/user/site__agent__crm-chatgpt; H=/home/user/Site__Agent__CRM; T=/home/user/sovereignwebsite/site__tool__crm
AJ=$H/site/factory/dinis-cruz/cl-2/crm-chatgpt/agent.json; S=$(mktemp -d)
date -u; cd $H; timeout 60 git pull -q --ff-only origin dev; git log -1 --format='home %h'
O=$(python3 -c "import json;print(json.load(open('$AJ'))['last_read']['chatgpt_repo_dev'][:7])")
sig(){ git cat-file commit $1 | grep -q '^gpgsig' && echo signed || echo unsigned; }
extras(){ echo "-- urls"; git diff $1 $2 | grep '^+' | grep -oE 'https?://[^ )"`>'"'"']+' | sort | uniq -c | head -15
echo "-- writes/storage"; git diff $1 $2 | grep '^+' | grep -E 'git push|sgit push|curl |fetch\(|method: *.(POST|PUT)|localStorage|sessionStorage|indexedDB|innerHTML' | cut -c1-160 | head -12; }
cd $C; timeout 60 git fetch -q origin dev; echo "== THEIRS $O..$(git rev-parse --short=7 origin/dev)"
for c in $(git rev-list --reverse $O..origin/dev); do git log -1 --format='%h %cI %an | %s | %(trailers:key=Agent,valueonly,separator=%x2C)' $c; sig $c; done
git diff --stat=110 $O origin/dev | tail -3; echo "-- patched"; git diff $O origin/dev | grep -oE '^\+--- a/.*' | sort | uniq -c
extras $O origin/dev; echo "-- asks"; git diff $O origin/dev -- '*.md' | grep '^+' | grep -E 'Claude can|cl-2|crm\.workflow|\?$|PR #|pull/' | cut -c1-420
timeout 30 git merge -q --ff-only origin/dev
echo "== TOOL"; timeout 60 git ls-remote https://github.com/SovereignWebsite/Site__Tool__CRM refs/heads/dev 'refs/pull/*/head' > $S/heads
python3 - $AJ $S/heads > $S/moved <<'E'
import json,sys
a=json.load(open(sys.argv[1]))['last_read'];p=a['tool_crm_prs']
for l in open(sys.argv[2]):
  h,r=l.split();k=r.split('/')[2]
  if k in '12' and len(k)==1: continue
  old=a['tool_crm_dev'] if k=='dev' else p.get(k,'new')
  if old!=h[:7]: print(k,old,h)
E
cat $S/moved; cd $T
while read k old h; do [ $k = dev ] && ref=refs/heads/dev || ref=refs/pull/$k/head
timeout 60 git fetch -q --depth=40 origin $ref; [ $old = new ] && { timeout 30 git fetch -q --depth=40 origin refs/heads/dev:refs/remotes/origin/dev; old=$(git merge-base $h origin/dev || echo origin/dev); }
git cat-file -e $old 2>/dev/null || { echo "old head $old not in fetched history (rewritten or deeper)"; continue; }
echo "== $k $old..${h:0:7}"; for c in $(git rev-list --reverse $old..$h); do git log -1 --format='%h %cI %an | %s' $c; sig $c; done; git diff --stat=110 $old $h | tail -20; extras $old $h; done < $S/moved
