"""Bundle the single-item meshes into packs of ten (helm_0..2, sword_0..2, shield_0..2) and list their names.
Run from the repo root after helms.py / arms.py. Single files are removed once packed."""
import json,os
D='pub/d/';X=json.load(open(D+'index.json'))
for c in('helm','sword','shield'):
    if not all(os.path.exists(f'{D}{c}{i}.json') for i in range(30)):print('skip',c);continue
    a=[json.load(open(f'{D}{c}{i}.json')) for i in range(30)]
    for k in range(3):json.dump(a[k*10:k*10+10],open(f'{D}{c}_{k}.json','w'),separators=(',',':'))
    X[c]=[j['name'] for j in a]
    for i in range(30):os.remove(f'{D}{c}{i}.json')
    print('packed',c)
json.dump(X,open(D+'index.json','w'),separators=(',',':'))
