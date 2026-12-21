#!/usr/bin/env node
// Compares the table of contents of one nikāya across the three published editions
// (pali, vn, new) and, when a canon file exists, against the SuttaCentral numbering.
//
//   node scripts/audit-toc.mjs dn                 # markdown report, exit 1 on structural problems
//   node scripts/audit-toc.mjs dn --json         # machine-readable
//   node scripts/audit-toc.mjs dn --dist dist    # also check hreflang / canonical / edition tabs in prerendered HTML
//
// Inputs: public/data/catalog.json (python3 scripts/build-web.py) and optional audit/canon-<nikaya>.json:
//   { "vaggaOrder": ["silakkhandhavagga", ...], "suttas": [{ "n": 1, "vagga": "...", "pali": "Brahmajālasutta", "en": "..." }] }
// Without a canon file the three editions are compared with each other only.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { build } from "esbuild";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export function fold(raw) {
  const s = raw
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
  return s.replace(/(suttam|sutta)$/, "").replace(/m$/, "");
}

const isFront = (n) => n.route.split("/").includes("mo-dau") || /^mở đầu\b/i.test(n.title);

function leaves(node) {
  const own = node.path ? [node] : [];
  return own.concat((node.children ?? []).flatMap(leaves));
}

/** Leaf title -> { n, name }. Titles look like "14. KINH ĐẠI BẢN DUYÊN (Mahāpadānasuttaṃ)" or "1. Brahmajālasuttaṃ". */
function parseLeaf(leaf) {
  const num = leaf.title.match(/^\s*(\d+)\./);
  const paren = [...leaf.title.matchAll(/\(([^)]+)\)/g)].map((m) => m[1]);
  const name = paren.length ? paren[paren.length - 1] : leaf.title.replace(/^\s*\d+\.\s*/, "").split(/\s+/)[0];
  return { n: num ? Number(num[1]) : null, name };
}

/** Book (paṇṇāsa) of an MN leaf; DN and vn DN have none. vn uses long slugs mapped in the canon. */
function bookOf(leaf, nikaya, canon) {
  if (nikaya !== "mn") return null;
  const seg = leaf.route.split("/")[2] ?? null;
  return canon?.books?.find((b) => b.id === seg || b.vn === seg)?.id ?? seg;
}

/** vagga = the second path segment under the volume for dn; for mn "<book>/<ordinal>"; vn has none. */
function vaggaOf(leaf, nikaya, canon) {
  const parts = leaf.route.split("/");
  if (nikaya === "mn") {
    if (parts[0] === "pali") return parts[3] ? `${parts[2]}/${Number(parts[3])}` : null;
    if (parts[0] === "new" || parts[0] === "vn") {
      const m = parts[3]?.match(/^pham-(\d+)/);
      return m ? `${bookOf(leaf, nikaya, canon)}/${Number(m[1])}` : null;
    }
    return null;
  }
  return parts.length > 3 ? parts[2] : null;
}

export function collect(catalog, nikaya, canon = null) {
  const out = {};
  for (const ed of ["pali", "vn", "new"]) {
    const vol = catalog.collections.find((c) => c.id === ed)?.volumes.find((v) => v.id === nikaya);
    out[ed] = vol
      ? leaves(vol)
          .filter((l) => !isFront(l))
          .map((l) => ({ ...parseLeaf(l), route: l.route, title: l.title, vagga: vaggaOf(l, nikaya, canon), book: bookOf(l, nikaya, canon) }))
      : [];
  }
  return out;
}

export function audit(catalog, nikaya, canon) {
  if (nikaya === "sn") return auditSn(catalog, canon);
  const eds = collect(catalog, nikaya, canon);
  const issues = [];
  const add = (kind, ed, where, detail, severity = "error") => issues.push({ kind, ed, where, detail, severity });
  const canonByN = new Map((canon?.suttas ?? []).map((s) => [s.n, s]));
  const reference = canon ? [...canonByN.keys()] : eds.new.map((l) => l.n);

  for (const [ed, list] of Object.entries(eds)) {
    if (!list.length) {
      add("edition-missing", ed, nikaya, "no leaves in catalog");
      continue;
    }
    const nums = list.map((l) => l.n);
    const seen = new Set();
    for (const l of list) {
      if (l.n == null) add("no-number", ed, l.route, `title "${l.title}" has no leading number`);
      else if (seen.has(l.n)) add("duplicate", ed, l.route, `number ${l.n} appears twice`);
      seen.add(l.n);
    }
    for (const n of reference) if (!seen.has(n)) add("missing", ed, String(n), `sutta ${n} absent from ${ed}`);
    for (const n of seen) if (!reference.includes(n)) add("extra", ed, String(n), `sutta ${n} not in ${canon ? "canon" : "new"}`);
    // The catalog lists vagga folders alphabetically; the site re-sorts them by canon order (editions.ts CANON_GROUPS).
    // Compare in that order so "ascending" means reading order.
    const rank = (l) => {
      const i = (canon?.vaggaOrder ?? []).indexOf(l.vagga);
      if (i >= 0) return i;
      const b = (canon?.books ?? []).findIndex((x) => x.id === l.book);
      if (b >= 0) return b;
      return -1;
    };
    const reading = canon ? list.map((l, i) => [l, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([l]) => l) : list;
    const known = reading.map((l) => l.n).filter((n) => n != null && reference.includes(n));
    if (known.some((n, i) => i && n < known[i - 1])) add("order", ed, nikaya, `numbers not ascending in reading order: ${known.join(",")}`);
    if (canon && (ed !== "vn" || nikaya === "mn")) {
      for (const l of list) {
        const c = canonByN.get(l.n);
        if (c && c.book && l.book !== c.book) add("book", ed, l.route, `sutta ${l.n} sits in book "${l.book}", canon says "${c.book}"`);
        if (c && l.vagga !== c.vagga) add("vagga", ed, l.route, `sutta ${l.n} sits in "${l.vagga}", canon says "${c.vagga}"`);
        if (canon.vaggaOrder && !canon.vaggaOrder.includes(l.vagga)) add("vagga-unknown", ed, l.route, `vagga "${l.vagga}" is not in canon vaggaOrder`);
      }
    }
    if (canon?.books?.length && ed === "vn") {
      for (const l of list) {
        const c = canonByN.get(l.n);
        if (c && l.book !== c.book) add("book", ed, l.route, `sutta ${l.n} sits in book "${l.book}", canon says "${c.book}"`);
      }
    }
    if (canon) {
      for (const l of list) {
        const c = canonByN.get(l.n);
        if (!c) continue;
        const expected = [c.pali, c.altPali].filter(Boolean).map(fold);
        if (ed === "pali" || ed === "new") {
          if (!expected.includes(fold(l.name))) add("name", ed, l.route, `"${l.name}" vs SuttaCentral "${c.pali}"`);
        } else if (!expected.includes(fold(l.name))) {
          add("alt-name", ed, l.route, `"${l.name}" vs SuttaCentral "${c.pali}" (older spelling or alternate title)`, "info");
        }
      }
    }
  }
  // cross-edition: same number must be the same sutta by name (new vs pali share the Mahāsaṅgīti names)
  const paliBy = new Map(eds.pali.map((l) => [l.n, l]));
  for (const l of eds.new) {
    const p = paliBy.get(l.n);
    if (p && fold(p.name) !== fold(l.name)) add("name", "new", l.route, `new "${l.name}" vs pali "${p.name}" at number ${l.n}`);
  }
  return { eds, issues };
}

// AN headings use chapter-qualified IDs and sometimes cover abbreviated ranges.
// Pāli headings are numbered within each vagga, while VN leaves can contain a
// whole vagga; neither can safely be assigned an SC ID from its position alone.
const AN_NIPATA = ["ekakanipata", "dukanipata", "tikanipata", "catukkanipata", "pancakanipata", "chakkanipata", "sattakanipata", "atthakanipata", "navakanipata", "dasakanipata", "ekadasakanipata"];

export function anInnerHeadings(html) {
  return [...html.matchAll(/<h([2-6])(?:\s[^>]*)?>([\s\S]*?)<\/h\1>/gi)]
    .map((m) => m[2].replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").trim())
    .filter((title) => /^AN\s*\d+\.\d+/i.test(title));
}

export function collectAn(catalog, readText) {
  const result = {};
  for (const ed of ["pali", "vn", "new"]) {
    const vol = catalog.collections.find((c) => c.id === ed)?.volumes.find((v) => v.id === "an");
    const list = [];
    function visit(node, parents) {
      const path = [...parents, node];
      if (node.path && !isFront(node)) {
        const group = path[1];
        const chapter = ed === "vn" ? (vol.children ?? []).indexOf(group) + 1 : AN_NIPATA.indexOf(group?.id) + 1;
        const vagga = path.length > 2 ? path[2].title : null;
        const match = node.title.match(/^\s*AN\s*(\d+)\.(\d+)(?:\s*[–-]\s*(?:(\d+)\.)?(\d+))?/i);
        const inner = !match && readText ? anInnerHeadings(readText(node.path)) : [];
        list.push({ chapter, nipata: group?.title ?? null, vagga, title: node.title, route: node.route, inner,
          start: match ? Number(match[2]) : null, end: match ? Number(match[4] ?? match[2]) : null,
          labelChapter: match ? Number(match[1]) : null, endChapter: match && match[3] ? Number(match[3]) : null });
      }
      for (const child of node.children ?? []) visit(child, path);
    }
    if (vol) visit(vol, []);
    result[ed] = list;
  }
  return result;
}

const AN_NIP_SLUGS = ["ekakanipata", "dukanipata", "tikanipata", "catukkanipata", "pancakanipata", "chakkanipata", "sattakanipata", "atthakanipata", "navakanipata", "dasakanipata", "ekadasakanipata"];

export function auditAn(catalog, readText, canon) {
  const eds = collectAn(catalog, readText);
  const issues = [];
  const add = (kind, ed, where, detail, severity = "error") => issues.push({ kind, ed, where, detail, severity });
  for (const [ed, list] of Object.entries(eds)) {
    if (!list.length) add("edition-missing", ed, "an", "no reading units in catalog");
    for (const l of list) {
      if (!l.chapter) add("chapter-unknown", ed, l.route, "unknown nipāta");
      if (ed !== "new") continue;
      if (l.start === null) {
        if (!l.inner.length) add("no-number", ed, l.route, `no AN number in "${l.title}"`);
        continue;
      }
      else if (l.chapter !== l.labelChapter || (l.endChapter !== null && l.endChapter !== l.labelChapter)) add("chapter", ed, l.route, "numbered chapter does not match nipāta");
      else if (l.end < l.start) add("range", ed, l.route, "range ends before it starts");
    }
  }
  // Preserve source order inside each chapter; catalog groups are alphabetically sorted.
  for (let chapter = 1; chapter <= 11; chapter++) {
    let previous = null;
    for (const item of eds.new.filter((l) => l.chapter === chapter && l.start !== null)) {
      if (previous && item.start <= previous.end) add("overlap-or-order", "new", item.route, `AN ${chapter}.${item.start}–${item.end} follows AN ${chapter}.${previous.start}–${previous.end}`);
      previous = item;
    }
  }
  // SuttaCentral canon: every canonical unit (except bracketed empty texts such
  // as AN 4.106) must be covered by a numbered heading; ranges in the
  // independent translation may cover several consecutive canon units.
  if (canon?.nipatas) {
    for (let chapter = 1; chapter <= 11; chapter++) {
      const ref = canon.nipatas[String(chapter)];
      if (!ref) { add("canon-missing", "new", String(chapter), "no SuttaCentral reference for this nipāta"); continue; }
      const units = eds.new.filter((l) => l.chapter === chapter && l.start !== null);
      const covered = new Map();
      for (const unit of units) for (let n = unit.start; n <= unit.end; n++) covered.set(n, unit);
      for (const item of ref.items) {
        if (item.empty) continue;
        for (let n = item.n; n <= item.end; n++) {
          if (!covered.has(n)) add("canon-missing", "new", `AN ${chapter}.${n}`, `SuttaCentral ${item.uid} is absent`);
        }
      }
      const known = new Set(ref.items.flatMap((item) => Array.from({ length: item.end - item.n + 1 }, (_, i) => item.n + i)));
      for (const unit of units) for (let n = unit.start; n <= unit.end; n++) {
        if (!known.has(n)) add("canon-extra", "new", unit.route, `AN ${chapter}.${n} is not in SuttaCentral canon`);
      }
      // compare vagga headings (title in parentheses) and count
      const vaggas = [...new Map(eds.new.filter((l) => l.chapter === chapter && l.vagga).map((l) => [l.vagga, l])).values()];
      if (vaggas.length !== ref.vaggas.length) add("vagga-count", "new", `AN ${chapter}`, `${vaggas.length} vaggas in catalog, ${ref.vaggas.length} in SuttaCentral`);
      // For Pali, the number of pages is not expected to equal the canon count
      // of suttas, but the number of vaggas should match SC (after AN1 fix).
      if (chapter === 1) {
        const pv = [...new Map(eds.pali.filter((l) => l.chapter === 1 && l.vagga).map((l) => [l.vagga, l])).values()];
        if (pv.length !== ref.vaggas.length) add("vagga-count", "pali", `AN 1`, `${pv.length} vaggas in catalog, ${ref.vaggas.length} in SuttaCentral`);
      }
      // source order can place a range under the first canon unit's vagga
      for (const unit of units) {
        const startItem = ref.items.find((item) => unit.start >= item.n && unit.start <= item.end);
        if (!startItem || !unit.vagga) continue;
        const refNum = (startItem.vagga.match(/^(\d+)\./) ?? [])[1] ?? null;
        const vnum = (unit.vagga.match(/^(\d+)\./) ?? [])[1] ?? null;
        if (refNum && vnum !== refNum) add("vagga-order", "new", unit.route, `AN ${chapter}.${unit.start} sits in "${unit.vagga}", SuttaCentral vagga ${startItem.vagga}`);
        const norm = (t) => t.replace(/vaggo$/, "vagga").replace(/vagga$/, "vagga");
        const refName = norm(startItem.vagga.replace(/^\d+\.\s*/, ""));
        const vRaw = unit.vagga.replace(/^\d+\.\s*/, "").trim();
        const paren = vRaw.match(/\(([^)]*)\)$/)?.[1]?.trim();
        const vName = norm(paren || vRaw.replace(/\s*\([^)]*\)$/, ""));
        if (refNum === null && vName && vName !== refName) add("vagga-name", "new", unit.route, `vagga "${unit.vagga}" vs SuttaCentral "${startItem.vagga}"`);
      }
    }
  }
  return { eds, issues };
}

// SN page boundaries differ between editions, and a canonical range can be
// represented by one peyyāla page. Never infer an individual SN identifier
// from a local vagga number or a page's position.
export function auditSn(catalog, canon) {
  const eds = {};
  const issues = [];
  for (const ed of ["pali", "vn", "new", "note"]) {
    const vol = catalog.collections.find((c) => c.id === ed)?.volumes.find((v) => v.id === "sn");
    eds[ed] = vol ? leaves(vol).map((l) => {
      const m = l.title.match(/^Kinh\s+(\d+)\.(\d+)(?:\s*[-–]\s*(\d+))?/i);
      const file = join(root, "public/data", l.path);
      const html = ed === "new" && existsSync(file) ? readFileSync(file, "utf8") : "";
      const ranges = [...html.matchAll(/Nhóm kinh\s+(\d+)\.(\d+)\s*[-–]\s*(\d+)/gi)].map((x) => `${x[1]}.${x[2]}-${x[3]}`);
      for (const x of html.matchAll(/<h[1-6][^>]*>\s*Kinh\s+(\d+)\.(\d+)(?:\s*[-–]\s*(\d+))?/gi)) {
        const id = `${x[1]}.${x[2]}${x[3] ? `-${x[3]}` : ""}`;
        if (!ranges.includes(id)) ranges.push(id);
      }
      return { n: m ? `${m[1]}.${m[2]}${m[3] ? `-${m[3]}` : ""}` : null, name: l.title, title: l.title, route: l.route, vagga: vaggaOf(l, "sn", null), ranges, front: isFront(l) };
    }).filter((l) => !l.front || l.ranges.length) : [];
  }
  const units = canon?.samyuttas?.flatMap((s) => s.vaggas.flatMap((v) => v.units)) ?? [];
  const canonIds = new Set(units.map((u) => u.uid.replace(/^sn/, "")));
  const canonById = new Map(units.map((u) => [u.uid.replace(/^sn/, ""), u]));
  const interval = (id) => {
    const m = id.match(/^(\d+)\.(\d+)(?:-(\d+))?$/);
    return m ? [Number(m[1]), Number(m[2]), Number(m[3] ?? m[2])] : null;
  };
  const labels = eds.new.flatMap((l) => [l.n, ...l.ranges].filter(Boolean).map((id) => ({ id, route: l.route, span: interval(id) })));
  const seen = new Set();
  for (const l of eds.new) {
    if (!l.n && !l.ranges.length) {
      issues.push({ kind: "unidentified", ed: "new", where: l.route, detail: l.title, severity: "info" });
      continue;
    }
    for (const r of l.ranges) seen.add(r);
    if (!l.n) continue;
    if (seen.has(l.n) && !l.ranges.includes(l.n)) issues.push({ kind: "duplicate", ed: "new", where: l.route, detail: `SN ${l.n}`, severity: "error" });
    seen.add(l.n);
    if (units.length && !canonIds.has(l.n)) issues.push({ kind: "number-or-grouping", ed: "new", where: l.route, detail: `SN ${l.n} has no exact SuttaCentral menu unit; verify ranges and text`, severity: "info" });
    const expected = canonById.get(l.n);
    const name = l.title.match(/\(([^()]*)\)\s*$/)?.[1];
    if (expected && name && fold(name) !== fold(expected.name)) issues.push({ kind: "name-or-number", ed: "new", where: l.route, detail: `SN ${l.n}: ${name} vs ${expected.name}; check alternate spelling and content`, severity: "info" });
  }
  for (const u of units) {
    const id = u.uid.replace(/^sn/, "");
    if (!seen.has(id)) {
      const span = interval(id);
      const matches = labels.filter((l) => span && l.span && span[0] === l.span[0] && span[1] <= l.span[2] && l.span[1] <= span[2]);
      let next = span?.[1] ?? 0;
      for (const m of [...matches].sort((a, b) => a.span[1] - b.span[1])) {
        if (m.span[1] > next) break;
        next = Math.max(next, m.span[2] + 1);
      }
      const kind = !matches.length ? "unmatched-canon-unit" : next > span[2] ? "grouped-canon-unit" : "partially-labelled-canon-unit";
      issues.push({ kind, ed: "new", where: u.uid, detail: `${u.name}; ${matches.length ? `overlapping labels: ${matches.map((m) => `${m.id} (${m.route})`).join(", ")}` : "no explicit overlapping label found; may still be included in a page"}`, severity: "info" });
    }
  }
  return { eds, issues };
}

// Chapter-level checks only: same chapter does not prove that two pages are
// the same sutta, especially where an edition has grouped a whole vagga.
export function auditAnLinks(eds, dist) {
  const issues = [];
  const byRoute = new Map(Object.values(eds).flat().map((item) => [item.route, item]));
  for (const [ed, list] of Object.entries(eds)) for (const item of list) {
    const file = join(dist, `${item.route}.html`);
    if (!existsSync(file)) {
      issues.push({ kind: "no-page", ed, where: item.route, detail: "no prerendered page", severity: "error" });
      continue;
    }
    const { links, tabs } = htmlTargets(readFileSync(file, "utf8"));
    for (const [, rel, lang, href] of links) {
      if (!href.startsWith("https://phat.gnas.dev/")) continue;
      const target = href.slice("https://phat.gnas.dev/".length);
      const other = byRoute.get(target);
      if (other && item.chapter !== other.chapter)
        issues.push({ kind: rel === "canonical" ? "canonical-chapter" : "hreflang-chapter", ed, where: item.route, detail: `${lang ?? rel} -> ${target}`, severity: "error" });
    }
    for (const target of tabs) {
      const other = byRoute.get(target);
      if (other && item.chapter !== other.chapter)
        issues.push({ kind: "tab-chapter", ed, where: item.route, detail: `tab -> ${target}`, severity: "error" });
    }
  }
  return issues;
}

function markdownAn(eds, issues) {
  const lines = ["# TOC inventory: an", "", "Counts are reading units, not individual suttas. Pāli and VN numbering requires textual alignment.", "", "| edition | units |", "|---|---:|"];
  for (const [ed, list] of Object.entries(eds)) lines.push(`| ${ed} | ${list.length} |`);
  lines.push("", "| edition | nipāta | vagga | title | route |", "|---|---|---|---|---|");
  const safe = (s) => String(s ?? "").replaceAll("|", "\\|").replaceAll("\n", " ");
  for (const [ed, list] of Object.entries(eds)) for (const l of list) {
    lines.push(`| ${ed} | ${l.chapter} ${safe(l.nipata)} | ${safe(l.vagga)} | ${safe(l.title)} | ${safe(l.route)} |`);
    for (const title of l.inner) lines.push(`| ${ed} | ${l.chapter} ${safe(l.nipata)} | ${safe(l.vagga)} | ↳ ${safe(title)} | ${safe(l.route)} |`);
  }
  lines.push("", `## Findings (${issues.length})`, "");
  for (const i of issues) lines.push(`- [${i.severity}] ${i.kind} ${i.ed} ${i.where}: ${i.detail}`);
  return lines.join("\n");
}

function htmlTargets(html) {
  const links = [...html.matchAll(/<link rel="(canonical|alternate)"(?: hreflang="([^"]+)")? href="([^"]+)"/g)];
  const tabs = [...(html.match(/<nav class="edition-tabs"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "").matchAll(/href="\/([^"]+)"/g)].map((m) => m[1]);
  return { links, tabs };
}

/** Checks canonical, hreflang and edition tabs of every prerendered dn page resolve to the same sutta number. */
export function auditLinks(eds, dist, nikaya) {
  const issues = [];
  const numOf = new Map();
  for (const list of Object.values(eds)) for (const l of list) numOf.set(l.route, l.n);
  const SITE = "https://phat.gnas.dev/";
  for (const [ed, list] of Object.entries(eds)) {
    for (const l of list) {
      const file = join(dist, `${l.route}.html`);
      if (!existsSync(file)) {
        issues.push({ kind: "no-page", ed, where: l.route, detail: "no prerendered page", severity: "error" });
        continue;
      }
      const { links, tabs } = htmlTargets(readFileSync(file, "utf8"));
      for (const [, rel, lang, href] of links) {
        const route = href.replace(SITE, "");
        if (rel === "canonical") {
          // a page repeating an earlier text may canonicalise to that text; otherwise it must be itself
          if (route !== l.route && numOf.get(route) !== l.n) issues.push({ kind: "canonical", ed, where: l.route, detail: `canonical -> ${route}`, severity: "error" });
        } else if (numOf.has(route) && numOf.get(route) !== l.n) {
          issues.push({ kind: "hreflang", ed, where: l.route, detail: `${lang} -> ${route} (sutta ${numOf.get(route)}, page is ${l.n})`, severity: "error" });
        } else if (!numOf.has(route) && route.includes(`/${nikaya}/`)) {
          issues.push({ kind: "hreflang", ed, where: l.route, detail: `${lang} -> ${route} is not a ${nikaya} sutta page`, severity: "error" });
        }
      }
      for (const t of tabs) {
        if (t.startsWith("note/")) continue;
        if (numOf.has(t) && numOf.get(t) !== l.n) issues.push({ kind: "tab", ed, where: l.route, detail: `edition tab -> ${t} (sutta ${numOf.get(t)}, page is ${l.n})`, severity: "error" });
      }
    }
  }
  return issues;
}

function markdown(nikaya, eds, issues) {
  const lines = [`# TOC audit: ${nikaya}`, "", "| edition | suttas |", "|---|---|"];
  for (const [ed, list] of Object.entries(eds)) lines.push(`| ${ed} | ${list.length} |`);
  if (nikaya === "sn") {
    for (const [ed, list] of Object.entries(eds)) {
      lines.push("", `## ${ed}: catalog order`, "", "| Route | Title | SN identifier |", "|---|---|---|");
      for (const l of list) lines.push(`| ${l.route} | ${l.title.replaceAll("|", "\\|")} | ${l.n ?? "unknown"} |`);
    }
    lines.push("", `## Findings (${issues.length})`, "");
    for (const i of issues) lines.push(`- [${i.severity}] ${i.kind} ${i.ed} ${i.where}: ${i.detail}`);
    return lines.join("\n");
  }

  lines.push("", "| # | pali | vn | new |", "|---|---|---|---|");
  const all = [...new Set(Object.values(eds).flatMap((l) => l.map((x) => x.n)))].sort((a, b) => a - b);
  const by = Object.fromEntries(Object.entries(eds).map(([ed, l]) => [ed, new Map(l.map((x) => [x.n, x]))]));
  for (const n of all) {
    const cell = (ed) => {
      const l = by[ed].get(n);
      if (!l) return "—";
      const where = l.vagga ?? l.book ?? "-";
      return `${l.title.replaceAll("|", "\\|")} (${where})`;
    };
    lines.push(`| ${n} | ${cell("pali")} | ${cell("vn")} | ${cell("new")} |`);
  }
  lines.push("", `## Findings (${issues.length})`, "");
  if (!issues.length) lines.push("none");
  for (const i of issues) lines.push(`- [${i.severity}] ${i.kind} ${i.ed} ${i.where}: ${i.detail}`);
  return lines.join("\n");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url) && (!process.argv[2] || ["dn", "mn", "sn"].includes(process.argv[2]))) {
  const args = process.argv.slice(2);
  const nikaya = args.find((a) => !a.startsWith("--")) ?? "dn";
  const flag = (name) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : undefined;
  };
  const catalogPath = resolve(root, flag("--catalog") ?? "public/data/catalog.json");
  const canonPath = resolve(root, flag("--canon") ?? (nikaya === "sn" ? "audit/sn-canon.json" : `audit/canon-${nikaya}.json`));
  const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
  const canon = existsSync(canonPath) ? JSON.parse(readFileSync(canonPath, "utf8")) : null;
  const { eds, issues } = audit(catalog, nikaya, canon);
  const dist = flag("--dist");
  if (dist && nikaya === "sn") throw new Error("SN link audit requires verified cross-edition identifiers; positional matching is unsafe");
  if (dist) issues.push(...auditLinks(eds, resolve(root, dist), nikaya));
  if (args.includes("--json")) console.log(JSON.stringify({ nikaya, counts: Object.fromEntries(Object.entries(eds).map(([k, v]) => [k, v.length])), editions: eds, issues }, null, 2));
  else console.log(markdown(nikaya, eds, issues));
  process.exitCode = issues.some((i) => i.severity === "error") ? 1 : 0;
}

// Cross-edition outline audit for one nikāya.
//
//   node scripts/audit-toc.mjs kn                      # report to stdout
//   node scripts/audit-toc.mjs kn --json out.json      # structured findings
//   node scripts/audit-toc.mjs kn --check              # exit 1 when an issue is found
//   node scripts/audit-toc.mjs kn --data dist/data     # catalog.json elsewhere
//   node scripts/audit-toc.mjs an --data public/data --dist dist # chapter-level link checks
//
// It reads catalog.json (public/data, from scripts/build-web.py) and uses the same
// bridge code as the site (src/editions.ts) to judge what the "Pāli gốc" / "Bản dịch AI" /
// "Bản dịch sưu tầm" tabs and the hreflang links point at. For KN it also compares both
// outlines with web/audit/canon-kn.json (SuttaCentral, Mahāsaṅgīti edition).
//
// Issue kinds:
//   missing-in-pali / missing-in-new   a sutta one edition lists and the other does not
//   count                              different number of suttas in a book
//   group                              different vagga/nipāta structure in a book
//   order                              suttas present in both, in a different order
//   name                               same position, names differ in meaning
//   canon-missing / canon-extra        sutta absent from / not in the SuttaCentral list
//   link-missing                       no parallel page in a tab that should have one
//   link-asymmetric / link-wrong       A links to B but B does not link back, or the pair
//                                      carries different sutta names (wrong hreflang target)

const knRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

let editionsPromise;
async function editionsModule() {
  editionsPromise ??= (async () => {
    const outfile = join(knRoot, "node_modules/.cache/audit/editions.mjs");
    await build({
      entryPoints: [join(knRoot, "src/editions.ts")],
      outfile,
      bundle: true,
      platform: "node",
      format: "esm",
      logLevel: "warning",
      define: { "import.meta.env.BASE_URL": '"/"' },
    });
    return import(`${pathToFileURL(outfile).href}?t=${Date.now()}`);
  })();
  return editionsPromise;
}

const knFold = (raw) =>
  raw
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");

/** Name stem: drop numbering and the sutta/vagga/vatthu suffix, so "Lobhasuttaṃ" == "Lobhasutta". */
function stem(raw) {
  let s = knFold(raw.replace(/^\s*\d+\s*[.)]?\s*/, "").replace(/\(\s*\d+\s*\)\s*$/, ""));
  for (const suf of ["suttam", "sutta", "vatthum", "vatthu", "vaggo", "vagga", "cariya", "cariyam"]) {
    if (s.endsWith(suf) && s.length > suf.length + 2) return s.slice(0, -suf.length);
  }
  return s;
}

function lev(a, b) {
  const m = a.length;
  const n = b.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

/** Two stems name the same thing: equal, one contains the other (≥5 chars), or a small edit distance. */
function similar(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  if (Math.min(a.length, b.length) >= 5 && (a.includes(b) || b.includes(a))) return true;
  return lev(a, b) <= Math.max(1, Math.floor(Math.min(a.length, b.length) / 5));
}

/** LCS pairing with a fuzzy equality, so a gap does not shift every later sutta. */
function align(a, b, eq) {
  const n = a.length;
  const m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++)
      dp[i][j] = eq(a[i - 1], b[j - 1]) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  const pairs = [];
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    if (eq(a[i - 1], b[j - 1]) && dp[i][j] === dp[i - 1][j - 1] + 1) {
      pairs.push([i - 1, j - 1]);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
    else j--;
  }
  return pairs.reverse();
}

function* walk(node, trail = []) {
  const here = [...trail, node];
  if (node.path) yield { node, trail: here };
  for (const kid of node.children ?? []) yield* walk(kid, here);
}

const knIsFront = (node) => node.route.split("/").includes("mo-dau") || /^mở đầu\b/i.test(node.title);

/** Pāli name of a leaf: last parenthesised word group in the AI titles, the bare title in the Pāli edition. */
function paliName(node) {
  const title = node.title.replace(/\[[^\]]*\]/g, "");
  const parens = [...title.matchAll(/\(([^()]+)\)/g)].map((m) => m[1]);
  const named = parens.filter((p) => /[a-zāīūṃṅñṭḍṇḷ]{4,}/i.test(p) && !/^\d+$/.test(p.trim()));
  return stem(named.length ? named[named.length - 1] : title);
}

/** Books of one volume with their suttas in reading order and the vagga each sits under. */
function booksOf(vol) {
  const out = new Map();
  for (const book of vol.children ?? []) {
    if (!book.children && !book.path) continue;
    const items = [];
    for (const { node, trail } of walk(book)) {
      if (knIsFront(node)) continue;
      const groups = trail.slice(1, -1).filter((g) => !knIsFront(g));
      items.push({
        route: node.route,
        title: node.title,
        name: paliName(node),
        group: groups.map((g) => g.title).join(" › "),
        groupKey: groups.map((g) => g.route).join(">"),
      });
    }
    out.set(book.id, { title: book.title, items });
  }
  return out;
}

function groupSizes(items) {
  const sizes = [];
  for (const it of items) {
    const last = sizes[sizes.length - 1];
    if (last && last.key === it.groupKey) last.n++;
    else sizes.push({ key: it.groupKey, title: it.group, n: 1 });
  }
  return sizes;
}

export async function auditNikaya(cat, nik, { canon } = {}) {
  const ed = await editionsModule();
  const col = (id) => cat.collections.find((c) => c.id === id);
  const vol = (id) => col(id)?.volumes.find((v) => v.id === nik);
  const issues = [];
  const add = (kind, book, where, detail) => issues.push({ kind, book, where, detail });
  const counts = {};
  const leafCount = (id) => (vol(id) ? [...walk(vol(id))].filter((l) => !knIsFront(l.node)).length : 0);
  for (const id of ["new", "pali", "vn"]) counts[id] = leafCount(id);

  const bNew = vol("new") ? booksOf(vol("new")) : new Map();
  const bPali = vol("pali") ? booksOf(vol("pali")) : new Map();
  const bookIds = [...new Set([...ed.canonOrder(nik, [...bNew.keys()].map((id) => ({ id }))).map((x) => x.id), ...bPali.keys()])];
  const perBook = {};

  for (const book of bookIds) {
    const a = bNew.get(book)?.items ?? [];
    const b = bPali.get(book)?.items ?? [];
    perBook[book] = { new: a.length, pali: b.length, canon: canon?.books?.[book]?.count ?? null };
    if (!a.length) add("missing-in-new", book, book, `book absent in new (pali has ${b.length})`);
    if (!b.length) add("missing-in-pali", book, book, `book absent in pali (new has ${a.length})`);
    if (!a.length || !b.length) continue;
    if (a.length !== b.length) add("count", book, book, `new ${a.length} suttas, pali ${b.length}`);

    const pairs = align(a.map((x) => x.name), b.map((x) => x.name), similar);
    const inA = new Set(pairs.map((p) => p[0]));
    const inB = new Set(pairs.map((p) => p[1]));
    // Anything left over is first matched by position inside the same gap (renamed), otherwise reported as missing.
    const gaps = [];
    let pa = 0;
    let pb = 0;
    for (const [i, j] of [...pairs, [a.length, b.length]]) {
      const ra = [];
      const rb = [];
      for (let x = pa; x < i; x++) ra.push(x);
      for (let y = pb; y < j; y++) rb.push(y);
      gaps.push([ra, rb]);
      pa = i + 1;
      pb = j + 1;
    }
    for (const [ra, rb] of gaps) {
      const k = Math.min(ra.length, rb.length);
      for (let t = 0; t < k; t++) {
        const x = a[ra[t]];
        const y = b[rb[t]];
        add("name", book, `${x.route} ↔ ${y.route}`, `"${x.title}" vs "${y.title}"`);
        inA.add(ra[t]);
        inB.add(rb[t]);
      }
      for (const x of ra.slice(k)) add("missing-in-pali", book, x.route === undefined ? "" : a[x].route, a[x].title);
      for (const y of rb.slice(k)) add("missing-in-new", book, b[y].route, b[y].title);
    }
    // Same names but crossed: pairs are non-crossing by construction, so count how many were skipped.
    const sa = a.map((x) => x.name);
    const sb = b.map((x) => x.name);
    const bagA = sa.filter((s) => sb.some((t) => similar(s, t))).length;
    if (bagA > pairs.length + 0) add("order", book, book, `${bagA - pairs.length} suttas appear in both editions in a different order`);

    // vagga/nipāta structure
    const ga = groupSizes(a);
    const gb = groupSizes(b);
    const fa = ga.map((g) => g.n).join(",");
    const fb = gb.map((g) => g.n).join(",");
    if (fa !== fb) add("group", book, book, `new groups [${fa}] vs pali groups [${fb}]`);
  }

  // SuttaCentral list
  if (canon) {
    for (const [book, ref] of Object.entries(canon.books)) {
      const refStems = ref.items.map((it) => stem(it.pali.replace(/\(([^)]*)\)/g, " $1 ")));
      for (const [label, books] of [["new", bNew], ["pali", bPali]]) {
        const items = books.get(book)?.items ?? [];
        if (!items.length) {
          add("canon-missing", book, label, `edition has no ${book}`);
          continue;
        }
        const names = items.map((x) => x.name);
        const refAlts = ref.items.map((it) => [stem(it.pali), ...[...it.pali.matchAll(/\(([^)]+)\)/g)].map((m) => stem(m[1]))]);
        // VRI and SuttaCentral use different documented titles for these texts.
        const aliases = {
          iti35: ["paṭhamanakuhanasutta"],
          iti36: ["dutiyanakuhanasutta"],
          cp16: ["rururājacariyā"],
        };
        const eq = (n, alts) => alts.some((s) => similar(n, s));
        ref.items.forEach((it, i) => refAlts[i].push(...(aliases[it.uid] ?? []).map(stem)));
        const pairs = align(names, refAlts, eq);
        const usedA = new Set(pairs.map((p) => p[0]));
        const usedB = new Set(pairs.map((p) => p[1]));
        ref.items.forEach((it, j) => {
          if (!usedB.has(j)) add("canon-missing", book, `${label}`, `SuttaCentral ${it.uid} ${it.pali}`);
        });
        items.forEach((it, i) => {
          if (!usedA.has(i)) add("canon-extra", book, `${label}: ${it.route}`, `${it.title} (not a SuttaCentral text of its own)`);
        });
        void refStems;
      }
    }
  }

  // Links (tabs, hreflang): new <-> pali must name the same sutta; vn only has to exist.
  const newVol = vol("new");
  const paliVol = vol("pali");
  const leafByRoute = new Map();
  for (const v of [vol("new"), vol("pali"), vol("vn")].filter(Boolean)) for (const { node } of walk(v)) leafByRoute.set(node.route, node);
  if (newVol && paliVol) {
    for (const { node } of walk(newVol)) {
      if (knIsFront(node)) continue;
      const book = node.route.split("/")[2];
      const p = ed.parallelEdition(cat, node, nik, "pali");
      if (!p) {
        add("link-missing", book, node.route, `no pali page for "${node.title}"`);
        continue;
      }
      const target = leafByRoute.get(p);
      if (target && !similar(paliName(node), paliName(target)))
        add("link-wrong", book, node.route, `"${node.title}" → ${p} "${target.title}"`);
      const back = ed.parallelEdition(cat, target, nik, "new");
      if (back && back !== node.route) add("link-asymmetric", book, node.route, `→ ${p} → ${back}`);
    }
    for (const { node } of walk(paliVol)) {
      if (knIsFront(node)) continue;
      const book = node.route.split("/")[2];
      if (!ed.parallelEdition(cat, node, nik, "new")) add("link-missing", book, node.route, `no new page for "${node.title}"`);
    }
  }
  if (newVol && vol("vn")) {
    const byBook = {};
    for (const { node } of walk(newVol)) {
      if (knIsFront(node)) continue;
      const book = node.route.split("/")[2];
      const hit = ed.parallelEdition(cat, node, nik, "vn");
      byBook[book] ??= { total: 0, linked: 0, first: null };
      byBook[book].total++;
      if (hit) byBook[book].linked++;
      else byBook[book].first ??= node.route;
    }
    for (const [book, s] of Object.entries(byBook)) {
      perBook[book] ??= {};
      perBook[book].vnLinked = `${s.linked}/${s.total}`;
      if (s.linked < s.total)
        add("link-missing", book, "vn", `${s.total - s.linked} of ${s.total} suttas have no vn page${s.linked ? "" : " (no vn text for this book)"}`);
    }
  }
  return { nikaya: nik, counts, perBook, issues };
}

export function format(report) {
  const lines = [`# ${report.nikaya}: leaves per edition ${JSON.stringify(report.counts)}`];
  lines.push("book".padEnd(16) + "new".padStart(5) + "pali".padStart(6) + "canon".padStart(7) + "  vn-linked");
  for (const [book, c] of Object.entries(report.perBook))
    lines.push(book.padEnd(16) + String(c.new ?? "").padStart(5) + String(c.pali ?? "").padStart(6) + String(c.canon ?? "").padStart(7) + "  " + (c.vnLinked ?? ""));
  const byKind = {};
  for (const i of report.issues) (byKind[i.kind] ??= []).push(i);
  lines.push("", "issues: " + Object.entries(byKind).map(([k, v]) => `${k}=${v.length}`).join(" "));
  for (const [kind, list] of Object.entries(byKind)) {
    lines.push("", `## ${kind} (${list.length})`);
    for (const i of list) lines.push(`- [${i.book}] ${i.where}: ${i.detail}`);
  }
  return lines.join("\n");
}

async function main() {
  const args = process.argv.slice(2);
  const nik = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--data" && args[args.indexOf(a) - 1] !== "--json" && args[args.indexOf(a) - 1] !== "--canon");
  if (!nik) {
    console.error("usage: node scripts/audit-toc.mjs <dn|mn|sn|an|kn|vinaya> [--data dir] [--canon file] [--json out] [--dist dir] [--check]");
    process.exit(2);
  }
  const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
  const dataDir = resolve(opt("--data") ?? join(knRoot, "public/data"));
  const cat = JSON.parse(readFileSync(join(dataDir, "catalog.json"), "utf8"));
  const canonFile = resolve(opt("--canon") ?? join(knRoot, `audit/canon-${nik}.json`));
  const canon = existsSync(canonFile) ? JSON.parse(readFileSync(canonFile, "utf8")) : undefined;
  if (nik === "an") {
    const readText = (path) => { const file = join(dataDir, path); return existsSync(file) ? readFileSync(file, "utf8") : ""; };
    const { eds, issues } = auditAn(cat, readText, canon);
    if (opt("--dist")) issues.push(...auditAnLinks(eds, resolve(opt("--dist"))));
    const report = { nikaya: nik, counts: Object.fromEntries(Object.entries(eds).map(([k, v]) => [k, v.length])), eds, issues };
    if (opt("--json")) writeFileSync(opt("--json"), JSON.stringify(report, null, 1) + "\n");
    console.log(markdownAn(eds, issues));
    if (args.includes("--check") && issues.length) process.exitCode = 1;
    return;
  }
  const report = await auditNikaya(cat, nik, { canon });
  if (opt("--json")) writeFileSync(opt("--json"), JSON.stringify(report, null, 1) + "\n");
  console.log(format(report));
  if (args.includes("--check") && report.issues.some((i) => !["link-missing"].includes(i.kind) || i.where !== "vn")) process.exit(1);
}

if (process.argv[1] && process.argv[2] && !["dn", "mn", "sn"].includes(process.argv[2]) && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
