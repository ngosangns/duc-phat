#!/usr/bin/env python3
"""Sweep the independent AN translation against Mahāsaṅgīti Pali and Sujato.

Usage: python3 scripts/audit-an-sweep.py <bilara-data checkout> [--json]

Reads every ``=== AN ...`` unit from the new edition, aligns it with the
SuttaCentral bilara root (``root/pli/ms``) and Sujato English
(``translation/en/sujato``), and prints coverage plus heuristic flags for
length/compression, key-term mapping, negation and bracketed names. Flags are
review aids: a flag does not prove an error, and a clean unit is not proof of
a correct translation.
"""
from __future__ import annotations

import argparse
import glob
import json
import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya"
CLOSING = re.compile(
    r"^(Paṭhamaṁ|Dutiyaṁ|Tatiyaṁ|Catutthaṁ|Pañcamaṁ|Chaṭṭhaṁ|Sattamaṁ|Aṭṭhamaṁ|"
    r"Navamaṁ|Dasamaṁ|Ekādasamaṁ|Dvādasamaṁ|Terasamaṁ|Cuddasamaṁ|Pannarasamaṁ|"
    r"Soḷasamaṁ|Sattarasamaṁ|Aṭṭhārasamaṁ|Ekūnavīsatimaṁ|Vīsatimaṁ|Ekavīsatimaṁ|"
    r"Bāvīsatimaṁ|Tevīsatimaṁ|.*vaggo.*|.*niṭṭhitaṁ|.*pāḷi.*|.*peyyālaṁ.*|"
    r".*peyyālo.*|.*paṇṇāsakaṁ.*|.*uddānaṃ.*|.*paṭhamaṃ.*)$"
)


def parse_units() -> list[dict]:
    out = []
    for path in sorted(glob.glob(str(BASE / "*.typ"))):
        cur = None
        vagga = ""
        for i, line in enumerate(Path(path).read_text(encoding="utf8").split("\n"), 1):
            if line.startswith("== ") and not line.startswith("==="):
                vagga = line[3:].strip()
            if line.startswith("=== AN "):
                if cur:
                    out.append(cur)
                m = re.match(r"AN (\d+)\.(\d+)(?:–(\d+)\.(\d+))?(?: \([^)]*\))?", line[4:].strip())
                if not m:
                    continue
                ch, s = int(m.group(1)), int(m.group(2))
                e = int(m.group(4)) if m.group(3) else s
                cur = {"ch": ch, "s": s, "e": e, "heading": line[4:].strip(), "vagga": vagga,
                       "file": Path(path).name, "body": []}
            elif (line.startswith("== ") or line.startswith("= ")) and cur:
                out.append(cur)
                cur = None
            elif cur is not None:
                cur["body"].append(line)
        if cur:
            out.append(cur)
    return out


def build_index(bilara: Path):
    """Map every SuttaCentral uid (and uid prefix) to its root and Sujato segment maps."""
    root, trans = {}, {}
    for kind, base, suffix in (("root", "root/pli/ms/sutta/an", "_root-pli-ms.json"),
                               ("en", "translation/en/sujato/sutta/an", "_translation-en-sujato.json")):
        target = root if kind == "root" else trans
        for path in sorted((bilara / base).glob("an*/*" + suffix)):
            data = json.loads(path.read_text(encoding="utf8"))
            for key, value in data.items():
                uid = key.split(":", 1)[0]
                target.setdefault(uid, {})[key] = value.strip()
    return root, trans


def root_segments(index: dict, ch: int, s: int, e: int):
    def one(uid: str):
        data = index.get(uid, {})
        return [(k, v) for k, v in data.items() if ":0." not in k and not CLOSING.match(v)]

    uid = f"an{ch}.{s}" if s == e else f"an{ch}.{s}-{e}"
    if uid in index:
        return uid, one(uid)
    segs = []
    for n in range(s, e + 1):
        segs += one(f"an{ch}.{n}")
    return f"range:an{ch}.{s}-{e}", segs


def sujato_text(index: dict, ch: int, s: int, e: int) -> str:
    uid = f"an{ch}.{s}" if s == e else f"an{ch}.{s}-{e}"
    data = index.get(uid, {})
    if not data:
        for n in range(s, e + 1):
            data = {**data, **index.get(f"an{ch}.{n}", {})}
    return " ".join(v for k, v in data.items() if ":0." not in k and v)


def fold_vi(text: str) -> str:
    text = text.replace("đ", "d").replace("Đ", "D")
    text = unicodedata.normalize("NFKD", text)
    text = "".join(c for c in text if not unicodedata.combining(c))
    return re.sub(r"\s+", " ", text.lower())


def pali_tokens(text: str) -> list[str]:
    # Keep vowel length so māna/maya don't collide with mana/mayā; fold retroflexes.
    text = re.sub(r"[^A-Za-zĀ-žṃṁṅñṭḍṇḷṛśṣ]", " ", text)
    trans = str.maketrans({"ṃ": "m", "ṁ": "m", "ṅ": "n", "ñ": "n", "ṭ": "t", "ḍ": "d",
                           "ṇ": "n", "ḷ": "l", "ṛ": "r", "ś": "s", "ṣ": "s"})
    return [t.translate(trans).lower() for t in text.split() if t]


TERMS = {
    "micchādiṭṭhi": (["micchādiṭṭhi", "micchādiṭṭhika", "micchādiṭṭhiko"], ["ta kien"]),
    "sammādiṭṭhi": (["sammādiṭṭhi", "sammādiṭṭhika", "sammādiṭṭhiko"], ["chanh kien"]),
    "micchāsaṅkappa": (["micchāsaṅkappa"], ["ta tu duy"]),
    "sammāsaṅkappa": (["sammāsaṅkappa"], ["chanh tu duy"]),
    "micchāvācā": (["micchāvācā"], ["ta ngu"]),
    "sammāvācā": (["sammāvācā"], ["chanh ngu"]),
    "micchākammanta": (["micchākammanta"], ["ta nghiep"]),
    "sammākammanta": (["sammākammanta"], ["chanh nghiep"]),
    "micchāājīva": (["micchāājīva"], ["ta mang"]),
    "sammāājīva": (["sammāājīva"], ["chanh mang"]),
    "micchāvāyāma": (["micchāvāyāma"], ["ta tinh tan"]),
    "sammāvāyāma": (["sammāvāyāma"], ["chanh tinh tan"]),
    "micchāsati": (["micchāsati"], ["ta niem"]),
    "sammāsati": (["sammāsati"], ["chanh niem"]),
    "micchāsamādhi": (["micchāsamādhi"], ["ta dinh"]),
    "sammāsamādhi": (["sammāsamādhi"], ["chanh dinh"]),
    "sammāñāṇa": (["sammāñāṇa", "sammāñāṇī"], ["chanh tri"]),
    "sammāvimutti": (["sammāvimutti"], ["chanh giai thoat"]),
    "akusala": (["akusala", "akusalaṃ", "akusalā", "akusalaṁ"], ["bat thien", "ac", "xau", "toi", "vo phuoc"]),
    "kusala": (["kusala", "kusalaṃ", "kusalā", "kusalaṁ"], ["thien", "phuoc", "tot"]),
    "sakkāyadiṭṭhi": (["sakkāyadiṭṭhi", "sakkāyadiṭṭhiṃ"], ["than kien"]),
    "sakkāya": (["sakkāya", "sakkāyaṃ", "sakkāyassa", "sakkāyena", "sakkāyanirodha"], ["huu than"]),
    "tiracchānayoni": (["tiracchānayoni", "tiracchānayoniṃ", "tiracchānayoniyā"], ["bang sinh"]),
    "duggati": (["duggati", "duggatiṃ", "duggatiyo", "duggatiyā", "duggatibhaya", "duggatibhayaṃ",
                 "duggativinipāta"], ["doa xu", "coi du", "duong du"]),
    "anupādāya": (["anupādāya", "anupādā"], ["nho khong chap thu", "khong chap thu"]),
    "upādāna": (["upādāna", "upādānaṃ", "upādānāni"], ["chap thu"]),
    "pariḷāha": (["pariḷāha", "pariḷāhaṃ", "pariḷāho"], ["nhiet nao", "nong buc"]),
    "asubha": (["asubha", "asubhaṃ", "asubhā", "asubhasaññā"], ["bat tinh"]),
    "paṭikkūla": (["paṭikkūla", "paṭikkūlaṃ"], ["ghe tom"]),
    "byāpāda": (["byāpāda", "byāpādaṃ", "byāpādo", "byāpanna", "byāpajjati"], ["san", "han", "ac y"]),
    "vihiṃsā": (["vihiṃsā", "vihiṃsāṃ", "vihesā", "vihesaṃ"], ["hai", "ton hai"]),
    "abhijjhā": (["abhijjhā", "abhijjhālu"], ["tham lam", "tham"]),
    "kāmesumicchācāra": (["kāmesumicchācāra", "kāmesumicchācārī", "kāmesumicchācāriṃ"],
                         ["ta hanh trong cac duc", "ta hanh"]),
    "pāṇātipāta": (["pāṇātipāta", "pāṇātipātī", "pāṇātipātaṃ"], ["sat sanh", "sat sinh"]),
    "adinnādāna": (["adinnādāna", "adinnādāyī", "adinnādānaṃ"], ["lay cua khong cho"]),
    "musāvāda": (["musāvāda", "musāvādī", "musāvādaṃ"], ["noi doi"]),
    "pisuṇavācā": (["pisuṇavācā", "pisuṇavāco", "pisuṇāya"], ["noi hai luoi"]),
    "pharusavācā": (["pharusavācā", "pharusavāco", "pharusāya"], ["noi loi tho ac", "loi tho ac"]),
    "samphappalāpa": (["samphappalāpa", "samphappalāpī"], ["noi loi phu phiem", "phu phiem"]),
    "surāmeraya": (["surāmerayamajjapamādaṭṭhāyī", "surāmerayamajjapamādaṭṭhāyinī"], ["ruou men, ruou nau", "ruou"]),
    "nīvaraṇa": (["nīvaraṇa", "nīvaraṇaṃ", "nīvaraṇāni"], ["trien cai"]),
    "saṃyojana": (["saṃyojana", "saṃyojanaṃ", "saṃyojanāni"], ["kiet su"]),
    "āsava": (["āsava", "āsavaṃ", "āsavā"], ["lau hoac"]),
    "khandha": (["khandha", "khandhaṃ", "khandhāni"], ["uan"]),
    "bojjhaṅga": (["bojjhaṅga", "bojjhaṅgaṃ", "bojjhaṅgā"], ["giac chi"]),
    "satipaṭṭhāna": (["satipaṭṭhāna", "satipaṭṭhānaṃ", "satipaṭṭhānā"], ["niem xu"]),
    "sammappadhāna": (["sammappadhāna", "sammappadhānaṃ"], ["chanh can"]),
    "iddhipāda": (["iddhipāda", "iddhipādaṃ"], ["than tuc"]),
    "bhagavā": (["bhagavā", "bhagavā", "bhagavantaṃ"], ["the ton"]),
    "tathāgata": (["tathāgata", "tathāgato", "tathāgataṃ"], ["nhu lai"]),
    "arahant": (["arahant", "arahanto", "arahantaṃ", "arahato", "arahatta", "arahattaṃ"], ["a-la-han", "a la han"]),
    "sammāsambuddha": (["sammāsambuddha", "sammāsambuddho"], ["chanh dang giac"]),
    "brāhmaṇa": (["brāhmaṇa", "brāhmaṇo", "brāhmaṇaṃ"], ["ba-la-mon", "ba la mon"]),
    "samaṇa": (["samaṇa", "samaṇo", "samaṇaṃ"], ["sa-mon", "sa mon"]),
    "bhikkhu": (["bhikkhu", "bhikkhavo", "bhikkhuno", "bhikkhuṃ", "bhikkhusaṅgha"], ["ty-kheo", "ty kheo"]),
    "upāsaka": (["upāsaka", "upāsako", "upāsakaṃ"], ["cu si"]),
    "upāsikā": (["upāsikā", "upāsikaṃ"], ["cu si"]),
    "niraya": (["niraya", "niraye", "nirayaṃ"], ["dia nguc"]),
    "brahmacariya": (["brahmacariya", "brahmacariyaṃ"], ["pham hanh"]),
    "pātimokkha": (["pātimokkha", "pātimokkhaṃ"], ["ba-la-de-moc-xoa"]),
    "jhāna": (["jhāna", "jhānaṃ", "jhānāni"], ["thien"]),
    "avijjā": (["avijjā", "avijjāṃ", "avijjāya"], ["vo minh"]),
    "taṇhā": (["taṇhā", "taṇhāṃ", "taṇhāya"], ["ai"]),
    "diṭṭhi": (["diṭṭhi", "diṭṭhiṃ", "diṭṭhiyo"], ["kien"]),
    "māna": (["māna", "mānaṃ", "mānena", "mānassa", "mānato", "māne", "māno"], ["man"]),
    "pamāda": (["pamāda", "pamādaṃ", "pamādo"], ["phong dat"]),
    "kodha": (["kodha", "kodhaṃ", "kodho"], ["phan no"]),
    "issā": (["issā", "issāṃ", "issāya"], ["ganh ty", "ganh ti"]),
    "macchariya": (["macchariya", "macchariyaṃ"], ["xan tham"]),
    "māyā": (["māyā", "māyāṃ", "māyāya"], ["lua doi"]),
    "paṭinissagga": (["paṭinissagga", "paṭinissaggāya"], ["tu bo"]),
    "virāga": (["virāga", "virāgāya"], ["ly tham"]),
    "nirodha": (["nirodha", "nirodhaṃ"], ["diet"]),
    "dāna": (["dāna", "dānaṃ", "dānena"], ["bo thi", "cung duong"]),
    "sīla": (["sīla", "sīlaṃ", "sīlena"], ["gioi"]),
    "samādhi": (["samādhi", "samādhiṃ", "samādhissa"], ["dinh"]),
    "paññā": (["paññā", "paññāṃ", "paññāya"], ["tue", "tri tue"]),
    "vimutti": (["vimutti", "vimuttiṃ", "vimuttiyā"], ["giai thoat"]),
    "kāmarāga": (["kāmarāga", "kāmarāgaṃ"], ["duc tham"]),
    "paṭigha": (["paṭigha", "paṭighaṃ", "paṭigho"], ["san"]),
    "vicikicchā": (["vicikicchā", "vicikicchāṃ"], ["nghi"]),
    "sīlabbataparāmāsa": (["sīlabbataparāmāsa"], ["gioi cam thu"]),
    "anāgāmin": (["anāgāmi", "anāgāmino", "anāgāminā"], ["bat lai", "a-na-ham"]),
    "sakadāgāmin": (["sakadāgāmi", "sakadāgāmino"], ["nhat lai"]),
    "sotāpanna": (["sotāpanna", "sotāpanno", "sotāpattiphala"], ["du luu"]),
    "sucarita": (["sucarita", "sucaritaṃ"], ["thien hanh", "thien"]),
    "duccarita": (["duccarita", "duccaritaṃ"], ["ac hanh", "ac"]),
    "atthāya": (["atthāya"], ["loi ich", "vi loi", "co ich", "phuoc", "hanh phuc", "an lac"]),
}


def flags_for(unit: dict, pali: str, vn: str, en: str) -> list[list]:
    flags = []
    if not pali:
        return [["missing-root", unit["heading"]]]
    pl = pali.lower()
    toks = pali_tokens(pali)
    tset = set(toks)
    vf = fold_vi(vn)
    ratio = len(vn) / max(1, len(pali))
    if len(pali) >= 150 and ratio < 0.55:
        flags.append(["ratio-low", round(ratio, 2)])
    if len(pali) >= 150 and ratio > 8:
        flags.append(["ratio-high", round(ratio, 2)])
    if len(pali) >= 400 and ratio < 0.35:
        flags.append(["very-low-ratio", round(ratio, 2)])
    for label, (pats, vis) in TERMS.items():
        hit = any(t in pats for t in toks)
        if label == "atthāya" and any(t.startswith("anatth") for t in toks):
            hit = False
        if hit and not any(x in vf for x in vis):
            flags.append([f"term-{label}", vis[0]])
    pna = sum(1 for t in toks if t == "na")
    vneg = len(re.findall(r"khong|chang|phi\b", vf))
    if pna >= 2 and vneg == 0:
        flags.append(["negation-missing", pna])
    pca = toks.count("ca")
    vsep = len(re.findall(r"[,;]| va ", vf))
    if len(pali) > 300 and pca >= 18 and vsep < pca * 0.35:
        flags.append(["list-short", pca, vsep])
    return flags


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("bilara", type=Path)
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()
    if not (args.bilara / "root/pli/ms/sutta/an").exists():
        raise SystemExit(f"not a bilara-data checkout: {args.bilara}")

    units = parse_units()
    root_index, en_index = build_index(args.bilara)
    report = []
    missing_en = 0
    for unit in units:
        _, segs = root_segments(root_index, unit["ch"], unit["s"], unit["e"])
        pali = " ".join(p for _, p in segs if p)
        en = sujato_text(en_index, unit["ch"], unit["s"], unit["e"])
        if not en:
            missing_en += 1
        body = "\n".join(unit["body"])
        vn = re.sub(r"#super\[\d+\]", "", body)
        vn = re.sub(r"#strong\[([^\]]*)\]", r"\1", vn)
        vn = re.sub(r"\s+", " ", vn).strip()
        flags = flags_for(unit, pali, vn, en)
        if flags:
            report.append({"heading": unit["heading"], "ch": unit["ch"], "flags": flags})

    counts = Counter(f[0] for item in report for f in item["flags"])
    summary = {"units": len(units), "units_ch4_11": sum(1 for u in units if u["ch"] >= 4),
               "flagged_units": len(report), "flags": sum(counts.values()),
               "missing_en": missing_en, "by_kind": dict(counts)}
    if args.json:
        print(json.dumps({"summary": summary, "flags": report}, ensure_ascii=False, indent=1))
    else:
        print(f"units={summary['units']} ch4_11={summary['units_ch4_11']} "
              f"flagged={summary['flagged_units']} flags={summary['flags']} missing_en={missing_en}")
        print(" ".join(f"{k}={v}" for k, v in counts.most_common()))
        for item in report:
            print(item["heading"], item["flags"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
