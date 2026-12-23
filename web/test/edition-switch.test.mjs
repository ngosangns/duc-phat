// Every sidebar row, in every edition: after switching translation, picking
// another row must open that row's own text (or share a page on purpose).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const load = async (name) => {
  const outfile = resolve(`node_modules/.cache/edition-switch-test/${name}.mjs`);
  await build({ entryPoints: [`src/${name}.ts`], outfile, bundle: true, platform: 'node', format: 'esm', define: { 'import.meta.env.BASE_URL': '"/"' } });
  return import(pathToFileURL(outfile));
};
const { parallelEdition, canonRoutesFor, isFrontMatter } = await load('editions');
const { resolve: view, sharedVolume } = await load('resolve');
const { leaves } = await load('catalog');
const catalog = JSON.parse(await readFile('public/data/catalog.json', 'utf8'));

const collection = (id) => catalog.collections.find((c) => c.id === id);
const rowsOf = (nik) => leaves(sharedVolume(catalog, nik)).filter((n) => !isFrontMatter(n));
const target = (ed, nik, route) => {
  const row = rowsOf(nik).find((n) => n.route.endsWith(route));
  assert.ok(row, `row ${route}`);
  return parallelEdition(catalog, row, nik, ed);
};

test('no sidebar link or edition switch leads to a missing page', () => {
  const broken = [];
  for (const { id: from, volumes } of ['new', 'vn', 'pali'].map(collection)) {
    for (const vol of volumes) {
      for (const node of [...rowsOf(vol.id), ...leaves(vol)]) {
        for (const to of ['new', 'vn', 'pali']) {
          if (to === node.route.split('/')[0]) continue;
          const dest = parallelEdition(catalog, node, vol.id, to);
          // A chapter list is a deliberate target; "not found" never is.
          if (dest && !['reader', 'volume'].includes(view(catalog, `/${dest}`).kind)) broken.push(`${from} ${node.route} > ${dest}`);
        }
      }
    }
  }
  assert.deepEqual(broken, []);
});

test('Pali rows that share a name open their own page', () => {
  const pages = ['kinh-22-12-', 'kinh-22-45-', 'kinh-22-66-'].map((slug) => {
    const row = rowsOf('sn').find((n) => n.route.split('/').pop().startsWith(slug));
    return parallelEdition(catalog, row, 'sn', 'pali');
  });
  assert.equal(new Set(pages).size, 3, pages.join(' '));
});

test('Pali sharing stays at the level the source actually has', () => {
  // Rows / distinct pages, per volume. A drop means rows collapsed onto one page again.
  const floor = { dn: 34, mn: 152, sn: 1670, an: 1340, kn: 500, vinaya: 105 };
  for (const [nik, min] of Object.entries(floor)) {
    const pages = new Set(rowsOf(nik).map((n) => parallelEdition(catalog, n, nik, 'pali')).filter(Boolean));
    assert.ok(pages.size >= min, `${nik}: ${pages.size} Pali pages, expected at least ${min}`);
  }
});

test('verified vinaya and collected targets', () => {
  assert.equal(target('pali', 'vinaya', 'mv-2-chuyen-a-xa-bat-la-ajapalakatha'), 'pali/vinaya/mahavagga/3');
  assert.equal(target('pali', 'vinaya', '/pacittiya/1/2'), 'pali/vinaya/pacittiya/2');
  assert.equal(target('pali', 'vinaya', '/mahavagga/8'), 'pali/vinaya/mahavagga/133/95');
  // "Tạp 36.9" in a collected title is an Āgama number, not SN 36.9.
  assert.match(target('vn', 'sn', 'kinh-36-9-vo-thuong-aniccasuttam'), /^vn\/sn\/phan-mot-pham-co-ke/);
});

test('a paired Pali page highlights the row it came from', () => {
  for (const nik of ['sn', 'an', 'vinaya']) {
    for (const row of rowsOf(nik)) {
      const page = parallelEdition(catalog, row, nik, 'pali');
      if (!page) continue;
      const back = canonRoutesFor(catalog, page);
      assert.ok(back.length > 0, `${page} has no row`);
    }
  }
});
