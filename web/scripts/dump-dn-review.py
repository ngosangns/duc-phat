#!/usr/bin/env python3
"""Print selected DN AI paragraphs and SuttaCentral Pali/English segments.

Example: python3 web/scripts/dump-dn-review.py 17 --ai 1-5 --sc 1.1-1.11
The numbering systems differ. The reader must choose the corresponding SC range;
this tool does not claim that similarly numbered sections are translations.
Pass --cache /tmp/src to use existing sc-dnN.json and su-dnN.json files.
"""
import argparse
import json
import re
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'kinh/ban-dich-doc-lap-tu-pali-goc/truong-bo-dighanikaya'
FILES = ('silakkhandhavagga-pham-gioi-uan.typ', 'mahavagga-dai-pham.typ', 'pathikavagga-pham-pathika.typ')
BASE = 'https://raw.githubusercontent.com/suttacentral/bilara-data/published/'


def source(n, kind, cache):
    path = cache / f'{kind}-dn{n}.json' if cache else None
    if path and path.exists():
        return json.loads(path.read_text(encoding='utf8'))
    name = (f'root/pli/ms/sutta/dn/dn{n}_root-pli-ms.json' if kind == 'sc'
            else f'translation/en/sujato/sutta/dn/dn{n}_translation-en-sujato.json')
    with urlopen(BASE + name, timeout=30) as response:
        return json.load(response)


def parse_range(value):
    start, end = value.split('-', 1)
    return tuple(map(int, start.split('.'))), tuple(map(int, end.split('.')))


parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
parser.add_argument('dn', type=int, choices=range(1, 35))
parser.add_argument('--ai', help='inclusive AI paragraph range, e.g. 1-5')
parser.add_argument('--sc', help='inclusive SC section range, e.g. 1.1-1.11')
parser.add_argument('--cache', type=Path)
args = parser.parse_args()
n = args.dn
text = (DATA / FILES[0 if n <= 13 else 1 if n <= 23 else 2]).read_text(encoding='utf8')
match = re.search(rf'^=== {n}\. .*?(?=^=== \d+\.|\Z)', text, re.M | re.S)
if not match:
    raise SystemExit('AI sutta not found')
parts = re.split(r'#super\[(\d+)\]', match.group())
print(f'# DN {n}\n\n## AI')
for number, body in zip(parts[1::2], parts[2::2]):
    if args.ai:
        lo, hi = parse_range(args.ai)
        if not (lo <= (int(number),) <= hi):
            continue
    print(f'\n### AI {number}\n{body.strip()}')
pli, eng = source(n, 'sc', args.cache), source(n, 'su', args.cache)
limits = parse_range(args.sc) if args.sc else None
print('\n## SuttaCentral Pali / Sujato English')
for key, value in pli.items():
    section = tuple(map(int, key.split(':', 1)[1].split('-', 1)[0].split('.')[:-1]))
    if limits and not limits[0] <= section <= limits[1]:
        continue
    print(f'\n{key} PLI: {value.strip()}\n{key} EN:  {eng.get(key, "").strip()}')
