"""Deterministic Pali/SC trigram smoke test; run after building pali/kn.

Usage: python3 scripts/audit-kn-samples.py PALI_DATA BILARA_CHECKOUT VRI_XML_DIR
The score is a lexical overlap, not a translation or textual correctness proof.
"""
import json,random,math,re,unicodedata,collections,sys
from pathlib import Path
from html import unescape
data=Path(sys.argv[1]); bilara=Path(sys.argv[2]); vri=Path(sys.argv[3])
cat=json.load(open(data/'catalog.json'))
ref=json.load(open('web/audit/canon-kn.json'))['books']
vol=cat['collections'][0]['volumes'][0]
def walk(node, group=None):
 if node.get('path') and node['id']!='mo-dau':yield node,group
 for c in node.get('children',[]):yield from walk(c,node['route'])
def fold(s):return re.findall(r'[a-z]+',unicodedata.normalize('NFKD',unescape(re.sub(r'<[^>]*>',' ',s))).encode('ascii','ignore').decode().lower())
rng=random.Random(20261221); result=[]
vri_codes={'khuddakapatha':'s0501','dhammapada':'s0502','udana':'s0503','itivuttaka':'s0504','suttanipata':'s0505','vimanavatthu':'s0506','petavatthu':'s0507','buddhavamsa':'s0511','cariyapitaka':'s0512'}
def grams(z):return set(zip(z,z[1:],z[2:]))
vri_grams={}
for name, code in vri_codes.items():
 files=sorted(vri.glob(code+'m.mul*.xml'))
 if not files:raise ValueError(f'missing VRI source for {name}')
 text=' '.join(re.sub(r'<note>.*?</note>', ' ', p.read_bytes().decode('utf-16'), flags=re.S) for p in files)
 vri_grams[name]=grams(fold(text))
for book in vol['children']:
 if book['id'] not in ref:continue
 leaves=list(walk(book)); groups=collections.defaultdict(list)
 if len(leaves) != len(ref[book['id']]['items']):
  raise ValueError(f"{book['id']}: catalog and reference counts differ")
 for node,grp in leaves:groups[node['route'] if book['id']=='dhammapada' else grp].append(node)
 lookup={node['route']:r for (node,_),r in zip(leaves,ref[book['id']]['items'])}
 for group,items in groups.items():
  for node in rng.sample(items,max(1,math.ceil(len(items)*.1))):
   r=lookup[node['route']];folder=ref[book['id']]['folder'];f=next((bilara/'root/pli/ms/sutta/kn'/folder).rglob(r['uid']+'_root-pli-ms.json'))
   root=json.load(open(f)); a=fold(' '.join(v for k,v in root.items() if not re.search(r':0(?:\.\d+)?$',k)))
   html=(data/node['path']).read_text();b=fold(html)
   ag,bg=grams(a),grams(b); score=len(ag&bg)/len(ag) if ag else 0
   vri_score=len(ag&vri_grams[book['id']])/len(ag) if ag else 0
   result.append((score,book['id'],r['uid'],node['route'],len(items),vri_score))
print('samples',len(result))
for score,b,uid,route,n,vri_score in sorted(result): print(f'{score:.2f} {b} {uid} ({n}) {route} vri={vri_score:.2f}')
