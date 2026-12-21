#!/usr/bin/env python3
"""Write web/audit/canon-an.json from a SuttaCentral bilara-data checkout.

Usage: scripts/gen-an-canon.py <bilara-data dir> [out.json]

The reference lists every Aṅguttara Nikāya reading unit of the Mahāsaṅgīti
edition (root/pli/ms) in SuttaCentral order, with the nipāta and vagga title.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

NIPATAS = [
    (1, "ekakanipata"),
    (2, "dukanipata"),
    (3, "tikanipata"),
    (4, "catukkanipata"),
    (5, "pancakanipata"),
    (6, "chakkanipata"),
    (7, "sattakanipata"),
    (8, "atthakanipata"),
    (9, "navakanipata"),
    (10, "dasakanipata"),
    (11, "ekadasakanipata"),
]


def sort_key(path: Path) -> tuple[int, str]:
    m = re.search(r"an\d+\.(\d+)", path.name)
    return (int(m.group(1)) if m else 0, path.name)


def main() -> int:
    root = Path(sys.argv[1]).resolve()
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("web/audit/canon-an.json")
    sha = subprocess.run(
        ["git", "-C", str(root), "rev-parse", "HEAD"], capture_output=True, text=True
    ).stdout.strip()
    nipatas = {}
    for n, slug in NIPATAS:
        files = sorted(
            (root / "root/pli/ms/sutta/an" / f"an{n}").glob("*_root-pli-ms.json"),
            key=sort_key,
        )
        items = []
        vaggas = []
        current_vagga = ""
        current_vagga_ord = None
        for f in files:
            data = json.loads(f.read_text(encoding="utf-8"))
            # Each file can hold one unit or a range of abbreviated units.
            uids = list(dict.fromkeys(k.split(":")[0] for k in data))
            if not uids:
                continue
            head = [v.strip() for k, v in data.items() if re.search(r":0\.\d+$", k)]
            # an1/an2 grouped files: :0.2 is the vagga; an3+: :0.2 vagga, :0.3 title.
            for h in head[1:]:
                m = re.match(r"^(\d+)\.\s*(.+)$", h)
                if m and not re.match(r"^(Aṅguttara|Paṭhama|Dutiya|Tatiya|Catuttha|Pañcama|Chaṭṭha|Sattama)", h):
                    current_vagga = h
                    current_vagga_ord = int(m.group(1))
                elif h in ("Sāmaññavagga", "Rāgapeyyāla"):
                    current_vagga = h
                    current_vagga_ord = len(vaggas) + (0 if vaggas and vaggas[-1] == h else 1)
            if current_vagga and (not vaggas or vaggas[-1] != current_vagga):
                vaggas.append(current_vagga)
            title = ""
            for h in head:
                if h in ("~", "") or re.match(r"^(Aṅguttara Nikāya|Paṭhamapaṇṇāsaka|\d+\.\s|Sāmaññavagga|Rāgapeyyāla)", h):
                    continue
                title = h
            body_text = " ".join(v for k, v in data.items() if not re.search(r":0\.\d+$", k))
            empty = not re.search(r"[A-Za-zĀ-ž]", body_text)
            # One file can carry several abbreviated units (e.g. an3.156-162).
            first_uid = uids[0]
            if len(uids) == 1 and re.match(r"^an\d+\.\d+-\d+$", first_uid):
                # anN.lo-hi range file: one item covering the range.
                pass
            elif len(uids) > 1:
                pass
            for uid in uids:
                m = re.match(r"an\d+\.(\d+)(?:-(\d+))?$", uid)
                if not m:
                    continue
                start = int(m.group(1))
                end = int(m.group(2) or start)
                items.append({
                    "n": start,
                    "end": end,
                    "uid": uid,
                    "vagga": current_vagga,
                    "pali": title,
                    **({"empty": True} if empty else {}),
                })
        nipatas[str(n)] = {
            "slug": slug,
            "count": len(items),
            "vaggas": vaggas,
            "items": items,
        }
    doc = {
        "source": "https://github.com/suttacentral/bilara-data/tree/published/root/pli/ms/sutta/an",
        "commit": sha,
        "nipatas": nipatas,
    }
    out.write_text(json.dumps(doc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print({k: v["count"] for k, v in nipatas.items()})
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
