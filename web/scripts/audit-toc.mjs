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
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export function fold(raw) {
  const s = raw
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
  return s.replace(/(suttam|sutta)$/, "");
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

/** vagga = the second path segment under the volume for pali/new; vn has none. */
function vaggaOf(leaf) {
  const parts = leaf.route.split("/");
  return parts.length > 3 ? parts[2] : null;
}

export function collect(catalog, nikaya) {
  const out = {};
  for (const ed of ["pali", "vn", "new"]) {
    const vol = catalog.collections.find((c) => c.id === ed)?.volumes.find((v) => v.id === nikaya);
    out[ed] = vol
      ? leaves(vol)
          .filter((l) => !isFront(l))
          .map((l) => ({ ...parseLeaf(l), route: l.route, title: l.title, vagga: vaggaOf(l) }))
      : [];
  }
  return out;
}

export function audit(catalog, nikaya, canon) {
  const eds = collect(catalog, nikaya);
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
    const rank = (l) => (canon?.vaggaOrder ?? []).indexOf(l.vagga);
    const reading = canon?.vaggaOrder ? list.map((l, i) => [l, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([l]) => l) : list;
    const known = reading.map((l) => l.n).filter((n) => n != null && reference.includes(n));
    if (known.some((n, i) => i && n < known[i - 1])) add("order", ed, nikaya, `numbers not ascending in reading order: ${known.join(",")}`);
    if (canon && ed !== "vn") {
      for (const l of list) {
        const c = canonByN.get(l.n);
        if (c && l.vagga !== c.vagga) add("vagga", ed, l.route, `sutta ${l.n} sits in "${l.vagga}", canon says "${c.vagga}"`);
        if (!(canon.vaggaOrder ?? []).includes(l.vagga)) add("vagga-unknown", ed, l.route, `vagga "${l.vagga}" is not in canon vaggaOrder`);
      }
    }
    if (canon) {
      for (const l of list) {
        const c = canonByN.get(l.n);
        if (!c) continue;
        if (ed === "pali" || ed === "new") {
          if (fold(l.name) !== fold(c.pali)) add("name", ed, l.route, `"${l.name}" vs SuttaCentral "${c.pali}"`);
        } else if (fold(l.name) !== fold(c.pali)) {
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
  lines.push("", "| # | pali | vn | new |", "|---|---|---|---|");
  const all = [...new Set(Object.values(eds).flatMap((l) => l.map((x) => x.n)))].sort((a, b) => a - b);
  const by = Object.fromEntries(Object.entries(eds).map(([ed, l]) => [ed, new Map(l.map((x) => [x.n, x]))]));
  for (const n of all) {
    const cell = (ed) => (by[ed].get(n) ? `${by[ed].get(n).name} (${by[ed].get(n).vagga ?? "-"})` : "—");
    lines.push(`| ${n} | ${cell("pali")} | ${cell("vn")} | ${cell("new")} |`);
  }
  lines.push("", `## Findings (${issues.length})`, "");
  if (!issues.length) lines.push("none");
  for (const i of issues) lines.push(`- [${i.severity}] ${i.kind} ${i.ed} ${i.where}: ${i.detail}`);
  return lines.join("\n");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const nikaya = args.find((a) => !a.startsWith("--")) ?? "dn";
  const flag = (name) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : undefined;
  };
  const catalogPath = resolve(root, flag("--catalog") ?? "public/data/catalog.json");
  const canonPath = resolve(root, flag("--canon") ?? `audit/canon-${nikaya}.json`);
  const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
  const canon = existsSync(canonPath) ? JSON.parse(readFileSync(canonPath, "utf8")) : null;
  const { eds, issues } = audit(catalog, nikaya, canon);
  const dist = flag("--dist");
  if (dist) issues.push(...auditLinks(eds, resolve(root, dist), nikaya));
  if (args.includes("--json")) console.log(JSON.stringify({ nikaya, counts: Object.fromEntries(Object.entries(eds).map(([k, v]) => [k, v.length])), issues }, null, 2));
  else console.log(markdown(nikaya, eds, issues));
  process.exit(issues.some((i) => i.severity === "error") ? 1 : 0);
}
