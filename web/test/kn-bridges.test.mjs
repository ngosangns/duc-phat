import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const outfile = resolve('node_modules/.cache/kn-test/editions.mjs');
await build({ entryPoints: ['src/editions.ts'], outfile, bundle: true, platform: 'node', format: 'esm', define: { 'import.meta.env.BASE_URL': '"/"' } });
const { parallelEdition, canonRoutesFor } = await import(pathToFileURL(outfile));
const catalog = JSON.parse(await readFile('public/data/catalog.json', 'utf8'));
function* walk(n) {
  if (n.path) yield n;
  for (const c of n.children ?? []) yield* walk(c);
}
const volume = (ed) => catalog.collections.find(c => c.id === ed).volumes.find(v => v.id === 'kn');
const all = Object.fromEntries(['new', 'pali', 'vn'].map(ed => [ed, [...walk(volume(ed))]]));
const byRoute = new Map(Object.values(all).flat().map(n => [n.route, n]));

test('collected Thiên Cung links every story and keeps the combined 25–26', () => {
  const book = all.new.filter(n => n.route.startsWith('new/kn/vimanavatthu/') && /^\d+\./.test(n.title));
  assert.equal(book.length, 85);
  assert.match(book.find(n => /^20\./.test(n.title)).title, /Cúng Nước Cơm/);
  const collected = all.vn.filter(n => /\/vimanavatthu\/\d+$/.test(n.route));
  assert.equal(collected.length, 84);
  for (const n of collected) assert.match(n.title, /\([^)]+\)/, `collected title ${n.route}`);
  assert.match(collected.find(n => /^71\./.test(n.title)).title, /Yavapàlaka-Vimàna/);
  const grouped = all.vn.find(n => n.route.endsWith('/vimanavatthu/25'));
  assert.match(grouped.title, /Suniddà/);
  assert.match(all.vn.find(n => n.route.endsWith('/vimanavatthu/20')).title, /Acàmadàyikà/);
  for (const num of [11, 12, 13, 14, 15, 16, 17]) {
    const found = collected.find(n => new RegExp(`^${num}\\.`).test(n.title));
    assert.ok(found, `collected story ${num}`);
    assert.match(found.title, /Vimàna/, `collected story ${num} title`);
  }
  assert.deepEqual(canonRoutesFor(catalog, grouped.route).map(route => Number(byRoute.get(route).title.match(/^\d+/)[0])), [25, 26]);
  for (const n of book) {
    const num = Number(n.title.match(/^\d+/)[0]);
    const route = parallelEdition(catalog, n, 'kn', 'vn');
    assert.ok(route, `story ${num} missing`);
    assert.equal(Number(byRoute.get(route).title.match(/^\d+/)[0]), num === 26 ? 25 : num, `story ${num}`);
    const back = parallelEdition(catalog, byRoute.get(route), 'kn', 'new');
    if (num !== 26) assert.equal(back, n.route, `reverse story ${num}`);
    const pali = parallelEdition(catalog, n, 'kn', 'pali');
    assert.ok(pali, `Pali story ${num}`);
    assert.equal(Number(byRoute.get(pali).title.match(/^\d+/)[0]), num);
  }
});

test('collected Ngạ Quỷ links each numbered story to the corresponding editions', () => {
  const book = all.new.filter(n => n.route.startsWith('new/kn/petavatthu/') && /^\d+\./.test(n.title));
  assert.equal(book.length, 51);
  assert.match(book.find(n => /^4\./.test(n.title)).title, /Hình Nhân Bằng Bột/);
  assert.match(book.find(n => /^51\./.test(n.title)).title, /Sáu Vạn Búa/);
  for (const n of book) {
    const num = Number(n.title.match(/^\d+/)[0]);
    for (const ed of ['vn', 'pali']) {
      const route = parallelEdition(catalog, n, 'kn', ed);
      assert.ok(route, `${ed} story ${num}`);
      assert.equal(Number(byRoute.get(route).title.match(/^\d+/)[0]), num, `${ed} story ${num}`);
      assert.equal(parallelEdition(catalog, byRoute.get(route), 'kn', 'new'), n.route, `reverse ${ed} story ${num}`);
    }
  }
});
