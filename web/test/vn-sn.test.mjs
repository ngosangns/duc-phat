// The collected Tương Ưng folds many suttas into one page, so its pages can only
// be matched by sutta number and heading, never by position.
import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';

const bundle = await build({ entryPoints: [new URL('../src/editions.ts', import.meta.url).pathname], bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'silent' });
const { parallelEdition, canonRoutesFor, canonVolume } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].contents).toString('base64')}`);
const json = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const catalog = await json('../public/data/catalog.json');
const table = await json('../src/vn-sn.json');
const anchors = await json('./fixtures/vn-sn-anchors.json');

const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
const outline = canonVolume(catalog, 'sn');
const rows = walk(outline).flatMap((node) => {
  const m = node.title.match(/^(?:Kinh|Nhóm kinh)\s+(\d+)\.(\d+)(?:\s*[–-]\s*(\d+))?/);
  if (!m) return [];
  const [sam, from, to] = [Number(m[1]), Number(m[2]), Number(m[3] ?? m[2])];
  const vagga = node.route.split('/').find((part) => /^pham-\d+-/.test(part)) ?? '';
  return [{ node, sam, from, to, vagga, key: from === to ? `${sam}.${from}` : `${sam}.${from}-${to}` }];
});
const row = (key) => rows.find((r) => r.key === key);
const toVn = (key) => parallelEdition(catalog, row(key).node, 'sn', 'vn');

const pageText = async (page) => {
  const html = await readFile(new URL(`../public/data/texts/vn/sn/${page}.html`, import.meta.url), 'utf8');
  return html
    .replace(/<sup[^>]*>.*?<\/sup>/gs, '')
    .replace(/<\/(p|li|h\d)>/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .normalize('NFC')
    .replace(/\s+/g, ' ');
};

const roman = (s) => [...s].reduce((sum, c, i, all) => {
  const v = { I: 1, V: 5, X: 10, L: 50 };
  return sum + (v[c] < v[all[i + 1]] ? -v[c] : v[c]);
}, 0);

/**
 * Rows whose page carries no heading with their own number: the source merged
 * them into a neighbour, left the heading out, or numbers the section its own
 * way. Each was settled by reading the text; the anchor is the passage.
 */
const READ = new Set([
  '2.27', '2.28', '3.14', '3.15', '6.2', '6.3', '12.71', '12.82', '23.23-33', '23.34',
  '32.53', '32.54', '32.55', '32.56', '32.57', '33.1', '33.2', '33.3', '33.4', '33.5', '33.55', '34.55',
  '35.43-51', '35.69', '35.83', '35.119', '35.143', '35.144', '35.145', '35.169',
  '36.25', '36.30', '36.31', '39.1-15', '43.8', '43.12', '43.13', '43.44',
  '45.71-75', '45.161',
  '24.37', '24.38', '24.39', '24.41',
  ...[52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76].map((n) => `46.${n}`),
  // The whole vagga is one summary page headed by its number range.
  '46.121-129', '46.130',
]);
// Page headings here restart or run on differently from the outline's vaggas.
const vaggaStart = (r) => Math.min(...rows.filter((o) => o.sam === r.sam && o.vagga === r.vagga).map((o) => o.from));
const position = (r) => {
  const at = r.from - vaggaStart(r) + 1;
  if (r.sam === 12 && r.from <= 20) return r.from; // vaggas 1–2 numbered I–XX
  if (r.sam === 15) return ((r.from - 1) % 10) + 1; // one vagga numbered I–X twice
  return at;
};

function headingNumbers(text) {
  // "II. Phẩm Vô Thường I. Vô Thường": the sutta number follows the vagga title.
  const anchor = text.replace(/^[IVXL]+\. Phẩm .*? (?=I\. )/, '');
  const m = anchor.match(/^(?:(\d+)(?:\s*-\s*(\d+))?\s*\.\s*)?([IVXL]+)?(?:\s*[-,]\s*([IVXL]+))*/);
  const global = m[1] ? [Number(m[1]), Number(m[2] ?? m[1])] : null;
  const local = m[3] ? [roman(m[3]), roman(m[4] ?? m[3])] : null;
  return { global, local };
}

test('every SN row has a collected answer: a page, or an honest none', () => {
  const missing = rows.filter((r) => r.sam !== 49 && r.sam !== 50 && r.sam !== 53 && !(r.key in table)).map((r) => r.key);
  assert.deepEqual(missing, []);
  for (const r of rows) {
    if (!(r.key in table)) continue;
    assert.equal(parallelEdition(catalog, r.node, 'sn', 'vn'), table[r.key] && `vn/sn/${table[r.key]}`, r.key);
    assert.equal(Boolean(anchors[r.key]), Boolean(table[r.key]), `anchor for ${r.key}`);
  }
});

test('every linked SN row matches a heading on its collected page', async () => {
  const bad = [];
  let checked = 0;
  for (const r of rows) {
    const page = table[r.key];
    if (!page) continue;
    const text = await pageText(page);
    const anchor = anchors[r.key];
    if (!text.includes(anchor)) bad.push(`${r.key}: "${anchor}" not on ${page}`);
    if (READ.has(r.key)) continue;
    const { global, local } = headingNumbers(anchor);
    const covers = (range, n) => range && n >= range[0] && n <= range[1];
    // A heading over a whole vagga states its sutta range ("103-108.I-VI").
    const spans = [...anchor.matchAll(/(\d+)\s*-\s*(\d+)/g)].some(([, a, b]) => r.from >= +a && r.from <= +b);
    if (covers(global, r.from) || covers(local, position(r)) || spans) { checked += 1; continue; }
    bad.push(`${r.key} (position ${position(r)}): heading "${anchor}" on ${page}`);
  }
  assert.deepEqual(bad, []);
  assert.ok(checked > 1500, `checked ${checked}`);
});

test('SN rows open their own sutta, and gaps stay gaps', async () => {
  // Position counting opened the page headed "Sikhì" for SN 12.4.
  assert.equal(toVn('12.4'), 'vn/sn/12/iii');
  assert.match(await pageText('12/iii'), /IV\. Vipassì/);
  assert.equal(toVn('12.5'), 'vn/sn/12/v');
  assert.equal(toVn('46.52'), 'vn/sn/46/i-nam-tro-thanh-muoi');
  for (const key of ['22.148', '24.45', '26.2', '29.5', '34.5', '35.137', '39.16']) assert.equal(toVn(key), null, key);
});

test('collected SN pages lead back to the same sutta, or nowhere', () => {
  const vn = walk(catalog.collections.find((c) => c.id === 'vn').volumes.find((v) => v.id === 'sn'));
  for (const node of vn) {
    const back = parallelEdition(catalog, node, 'sn', 'new');
    if (back === null) {
      assert.deepEqual(canonRoutesFor(catalog, node.route), [], node.route);
      continue;
    }
    assert.ok(canonRoutesFor(catalog, node.route).includes(back), node.route);
  }
  const page = vn.find((n) => n.route === 'vn/sn/12/v');
  assert.equal(parallelEdition(catalog, page, 'sn', 'new'), row('12.5').node.route);
});
