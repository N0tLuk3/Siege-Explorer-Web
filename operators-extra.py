# Uniforms that the asset viewer's catalog leaves out (nearly all of Sledge's and Smoke's, November
# 2026): its grouping by shared parts loses them. Every uniform record names its operator's character
# record, so they are found through that. Writes operators-cache/extra.json, which operators-convert.ts
# and operators-export.ts add to the catalog. Reads the asset viewer's work files only.
#   cd <asset viewer>/app/tools && python -B "<this folder>/operators-extra.py"
import json, os, sys, collections
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [os.path.abspath('pylibs'), os.path.abspath('.')]
exec(open('mkcatalog.py', encoding='utf-8').read().split('# ---------- operators ----------')[0])   # visual(), first_item(), outs() ...

CHAR = 0x11a20649
cat = json.load(open('../data/catalog.json', encoding='utf-8'))
info = json.load(open('../data/iteminfo.json', encoding='utf-8'))
have = {u['id'] for o in cat['operators'] for u in o['uniforms']}
char_of = lambda p: [d for d, _ in outs(p) if ty(d) == CHAR]
owner = {}
for o in cat['operators']:
    c = collections.Counter(x for u in o['uniforms'] for x in char_of(int(u['id'], 16)))
    for x, n in c.items():
        owner.setdefault(x, collections.Counter())[o['id']] += n
label = {o['id']: o['name'] for o in cat['operators']}
extra, lost = collections.defaultdict(list), collections.Counter()
for p in sorted(int(x) for x, k in zip(u, t) if int(k) == PART):
    h = hx(p)
    if h in have:
        continue
    chars = [c for c in char_of(p) if c in owner]
    it = first_item(p)
    v = visual(it) if it else {'vis': []}
    if not chars or not v['vis']:
        lost['no operator' if not chars else 'no model'] += 1
        continue
    v['id'] = h
    e = info.get(h, {})
    parts = e.get('internal', '').split('.')
    if parts != ['']:
        v['name'] = (parts[2] if parts[-1].startswith('0x') and len(parts) > 2 else parts[-1]).replace('_', ' ')
    extra[owner[chars[0]].most_common(1)[0][0]].append(v)
for k, v in sorted(extra.items(), key=lambda kv: -len(kv[1])):
    print(label[k], len(v), 'without name', sum('name' not in x for x in v), '|', ', '.join(x.get('name', '-') for x in v[:6]))
print('left out', dict(lost))
json.dump(extra, open(os.path.join(HERE, 'operators-cache', 'extra.json'), 'w'))
