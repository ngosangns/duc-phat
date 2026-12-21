// Dīgha Nikāya: the three editions must list the same suttas, in the same order, under the same numbers.
// Runs against the output of `npm run build` (web/dist) and the SuttaCentral numbering in audit/canon-dn.json.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { audit, auditLinks } from "../scripts/audit-toc.mjs";

const web = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(web, "dist");
const catalog = JSON.parse(readFileSync(join(dist, "data/catalog.json"), "utf8"));
const canon = JSON.parse(readFileSync(join(web, "audit/canon-dn.json"), "utf8"));
const { eds, issues } = audit(catalog, "dn", canon);
const readingOrder = (list) => {
  const rank = (l) => canon.vaggaOrder.indexOf(l.vagga);
  return list
    .map((l, i) => [l, i])
    .sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1])
    .map(([l]) => l.n);
};

test("dn: pali, vn and new each list the 34 suttas of SuttaCentral, numbered 1..34", () => {
  const want = Array.from({ length: 34 }, (_, i) => i + 1);
  for (const ed of ["pali", "vn", "new"]) {
    assert.deepEqual(eds[ed].map((l) => l.n).sort((a, b) => a - b), want, ed);
  }
});

test("dn: all editions read in the same order", () => {
  const want = canon.suttas.map((s) => s.n);
  assert.deepEqual(want, Array.from({ length: 34 }, (_, i) => i + 1));
  for (const ed of ["pali", "vn", "new"]) assert.deepEqual(readingOrder(eds[ed]), want, ed);
});

test("dn: pali and new put every sutta in the same vagga as SuttaCentral", () => {
  const vaggaOf = new Map(canon.suttas.map((s) => [s.n, s.vagga]));
  for (const ed of ["pali", "new"]) for (const l of eds[ed]) assert.equal(l.vagga, vaggaOf.get(l.n), `${ed} sutta ${l.n}`);
});

test("dn: pali and new name each number after the same sutta as SuttaCentral", () => {
  assert.deepEqual(issues.filter((i) => i.kind === "name" || i.kind === "missing" || i.kind === "extra" || i.kind === "duplicate"), []);
});

test("dn: canonical, hreflang and edition tabs of every page point at the same sutta number", () => {
  assert.deepEqual(auditLinks(eds, dist, "dn"), []);
});

test("dn20: AI and collected translations use the same 22 paragraph numbers", () => {
  const root = join(web, "..", "kinh");
  const paths = [
    "ban-dich-doc-lap-tu-pali-goc/truong-bo-dighanikaya/mahavagga-dai-pham.typ",
    "kinh-tieng-viet-suu-tam/kinh-truong-bo-tron-bo-34-kinh.typ",
  ];
  const want = Array.from({ length: 22 }, (_, i) => i + 1);
  for (const path of paths) {
    const text = readFileSync(join(root, path), "utf8");
    const section = text.split(/^=== 20\. /m)[1]?.split(/^=== 21\. /m)[0];
    assert.ok(section, path);
    assert.deepEqual([...section.matchAll(/#super\[(\d+)\]/g)].map((m) => Number(m[1])), want, path);
  }
});
