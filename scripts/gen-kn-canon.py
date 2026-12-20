#!/usr/bin/env python3
"""Write web/audit/canon-kn.json from a SuttaCentral bilara-data checkout.

Usage: scripts/gen-kn-canon.py <bilara-data dir> [out.json]

The reference lists every Khuddaka Nikāya text of the Mahāsaṅgīti edition
(root/pli/ms) in SuttaCentral order, with a book-wide ordinal. The audit
script (web/scripts/audit-toc.mjs) compares each edition's outline to it.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

# book slug (repo folder name) -> (bilara folder, canon order)
BOOKS = [
    ("khuddakapatha", "kp"),
    ("dhammapada", "dhp"),
    ("udana", "ud"),
    ("itivuttaka", "iti"),
    ("suttanipata", "snp"),
    ("vimanavatthu", "vv"),
    ("petavatthu", "pv"),
    ("buddhavamsa", "bv"),
    ("cariyapitaka", "cp"),
]


def sort_key(path: Path) -> list:
    stem = path.name.split("_")[0]
    return [int(x) if x.isdigit() else x for x in re.findall(r"\d+|[a-z]+", stem)]


def heads(data: dict) -> list[str]:
    return [v.strip() for k, v in data.items() if re.search(r":0\.\d+$", k)]


def main() -> int:
    root = Path(sys.argv[1]).resolve()
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("web/audit/canon-kn.json")
    sha = subprocess.run(
        ["git", "-C", str(root), "rev-parse", "HEAD"], capture_output=True, text=True
    ).stdout.strip()
    books = {}
    for slug, folder in BOOKS:
        files = sorted(
            (root / "root/pli/ms/sutta/kn" / folder).rglob("*_root-pli-ms.json"),
            key=sort_key,
        )
        items = []
        for n, f in enumerate(files, 1):
            uid = f.name.split("_")[0]
            h = heads(json.loads(f.read_text(encoding="utf-8")))
            # last heading is the text's own name; the ones before it are its nikāya/vagga path
            name_index = -2 if slug == "dhammapada" and len(h) >= 2 else -1
            items.append({"n": n, "uid": uid, "pali": h[name_index] if h else "", "path": h[:name_index]})
        books[slug] = {"folder": folder, "count": len(items), "items": items}
    doc = {
        "source": "https://github.com/suttacentral/bilara-data/tree/published/root/pli/ms/sutta/kn",
        "commit": sha,
        "books": books,
    }
    out.write_text(json.dumps(doc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print({k: v["count"] for k, v in books.items()})
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
