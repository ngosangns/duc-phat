// Majjhima Nikāya: the three editions must list the same 152 suttas, in the same order,
// under the same numbers, in the same three paṇṇāsas; pali and new must match the 15 vaggas
// of SuttaCentral in audit/canon-mn.json.
// Runs against the output of `npm run build` (web/dist).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { audit, auditLinks } from "../scripts/audit-toc.mjs";

const web = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(web, "dist");
const catalog = JSON.parse(readFileSync(join(dist, "data/catalog.json"), "utf8"));
const canon = JSON.parse(readFileSync(join(web, "audit/canon-mn.json"), "utf8"));
const { eds, issues } = audit(catalog, "mn", canon);

test("mn: shared audit CLI selects the MN report", () => {
  const result = spawnSync(process.execPath, [join(web, "scripts/audit-toc.mjs"), "mn", "--json", "--catalog", join(dist, "data/catalog.json")], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).nikaya, "mn");
});
const readingOrder = (list) => {
  const rank = (l) => {
    const i = canon.vaggaOrder.indexOf(l.vagga);
    if (i >= 0) return i;
    return 100 + canon.books.findIndex((b) => b.id === l.book);
  };
  return list
    .map((l, i) => [l, i])
    .sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1])
    .map(([l]) => l.n);
};

test("mn: pali, vn and new each list the 152 suttas of SuttaCentral, numbered 1..152", () => {
  const want = Array.from({ length: 152 }, (_, i) => i + 1);
  for (const ed of ["pali", "vn", "new"]) {
    assert.deepEqual(eds[ed].map((l) => l.n).sort((a, b) => a - b), want, ed);
  }
});

test("mn: all editions read in the same order", () => {
  const want = canon.suttas.map((s) => s.n);
  assert.deepEqual(want, Array.from({ length: 152 }, (_, i) => i + 1));
  for (const ed of ["pali", "vn", "new"]) assert.deepEqual(readingOrder(eds[ed]), want, ed);
});

test("mn: collected MN 98 keeps the verse paragraphs lost in #pad export", () => {
  const page = readFileSync(join(dist, "vn/mn/nam-muoi-kinh-trung-phan-majjhimapannasa/pham-5-brahmanavagga/98.html"), "utf8");
  assert.match(page, /Chúng con cả hai người/);
  assert.match(page, /Pokkharasati/);
  assert.ok((page.match(/<sup class="pn">/g) ?? []).length >= 70);
});

test("mn: audit detects swapped suttas within a vagga", () => {
  const altered = structuredClone(catalog);
  const volume = altered.collections.find((c) => c.id === "pali").volumes.find((v) => v.id === "mn");
  function swapSiblings(node) {
    const children = node.children ?? [];
    const i = children.findIndex((c, j) => c.path && j + 1 < children.length && children[j + 1].path && /^1\./.test(c.title) && /^2\./.test(children[j + 1].title));
    if (i >= 0) {
      [children[i], children[i + 1]] = [children[i + 1], children[i]];
      return true;
    }
    return children.some(swapSiblings);
  }
  assert.ok(swapSiblings(volume));
  assert.ok(audit(altered, "mn", canon).issues.some((issue) => issue.kind === "order" && issue.ed === "pali"));
});

test("mn: every edition splits the suttas into the same three paṇṇāsas", () => {
  const bookOf = new Map(canon.suttas.map((s) => [s.n, s.book]));
  for (const ed of ["pali", "vn", "new"]) {
    for (const l of eds[ed]) assert.equal(l.book, bookOf.get(l.n), `${ed} sutta ${l.n}`);
  }
});

test("mn: all editions put every sutta in the same vagga as SuttaCentral", () => {
  const vaggaOf = new Map(canon.suttas.map((s) => [s.n, s.vagga]));
  for (const ed of ["pali", "vn", "new"]) {
    for (const l of eds[ed]) assert.equal(l.vagga, vaggaOf.get(l.n), `${ed} sutta ${l.n}`);
  }
});

test("mn: pali and new name each number after the same sutta as SuttaCentral", () => {
  const bad = issues.filter((i) => ["name", "missing", "extra", "duplicate", "order", "book", "vagga"].includes(i.kind));
  assert.deepEqual(bad, []);
});

test("mn: vn titles differ from SuttaCentral only as older spellings", () => {
  assert.deepEqual(issues.filter((i) => i.severity === "error"), []);
});

test("mn: canonical, hreflang and edition tabs of every page point at the same sutta number", () => {
  assert.deepEqual(auditLinks(eds, dist, "mn"), []);
});

test("mn: old note URLs redirect to the current sutta", async () => {
  const redirects = readFileSync(join(dist, "_redirects"), "utf8").split("\n")
    .map((line) => line.trim().split(/\s+/))
    .filter(([from, to, code]) => /^\/note\/(vn|pali)\/mn\//.test(from) && to && code === "301");
  assert.ok(redirects.length >= 152);
  const worker = (await import("../dist/_worker.js")).default;
  const valid = new Set([...eds.pali, ...eds.vn].map((l) => `/note/${l.route}`));
  const numbers = new Map([...eds.pali, ...eds.vn].map((l) => [`/note/${l.route}`, l.n]));
  for (const [from, to] of redirects) {
    assert.ok(valid.has(to), `${from} points to missing ${to}`);
    const parts = from.split("/");
    const oldNumber = Number(parts.at(-1));
    const expected = parts[2] === "vn" ? oldNumber : canon.suttas.filter((s) => s.vagga === `${parts[4]}/${Number(parts[5])}`)[oldNumber - 1]?.n;
    assert.equal(numbers.get(to), expected, from);
    const response = await worker.fetch(new Request(`https://example.org${from}?x=1`));
    assert.equal(response.status, 301, from);
    assert.equal(response.headers.get("location"), `https://example.org${to}?x=1`);
  }
});
