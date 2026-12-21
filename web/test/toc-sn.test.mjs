import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { auditSn } from '../scripts/audit-toc.mjs';

test('SN audit preserves grouped units and does not infer numbers from other editions', () => {
  const catalog = { collections: [
    { id: 'new', volumes: [{ id: 'sn', children: [
      { title: 'Kinh 1.1. Bộc lưu', route: 'new/sn/a', path: 'a' },
      { title: 'Kinh 1.2–3. Gộp', route: 'new/sn/b', path: 'b' },
    ] }] },
    { id: 'pali', volumes: [{ id: 'sn', children: [
      { title: '1. Oghataraṇasuttaṃ', route: 'pali/sn/a', path: 'a' },
    ] }] },
  ] };
  const canon = { samyuttas: [{ vaggas: [{ units: [
    { uid: 'sn1.1', name: 'Oghataraṇasutta' },
    { uid: 'sn1.2-3', name: 'Group' },
  ] }] }] };
  const result = auditSn(catalog, canon);
  assert.deepEqual(result.eds.new.map(x => x.n), ['1.1', '1.2-3']);
  assert.equal(result.eds.pali[0].n, null);
  assert.equal(result.issues.length, 0);
});

test('SN audit flags repeated identifiers and names requiring review', () => {
  const catalog = { collections: [{ id: 'new', volumes: [{ id: 'sn', children: [
    { title: 'Kinh 1.1. Bộc lưu (Oghataraṇasuttaṃ)', route: 'new/sn/a', path: 'a' },
    { title: 'Kinh 1.1. Khác (Aññasuttaṃ)', route: 'new/sn/b', path: 'b' },
  ] }] }] };
  const canon = { samyuttas: [{ vaggas: [{ units: [{ uid: 'sn1.1', name: 'Oghataraṇasutta' }] }] }] };
  const { issues } = auditSn(catalog, canon);
  assert.equal(issues.filter(x => x.kind === 'duplicate').length, 1);
  assert.equal(issues.filter(x => x.kind === 'name-or-number').length, 1);
});

test('SN corrected headings keep their SuttaCentral identifiers', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const { eds } = auditSn(catalog, null);
  const byId = new Map(eds.new.filter(x => x.n).map(x => [x.n, x.title]));
  for (const [id, fragment] of [
    ['24.36', 'Nevahotinanahoti'], ['39.1-15', 'Sāmaṇḍaka'],
    ['39.16', 'Dukkara'], ['45.91', 'Paṭhamapācīna'],
    ['45.56', 'Dutiyakalyāṇa'], ['45.64-68', 'Sīlasampadā'],
    ['45.69', 'Yonisomanasikāra'], ['45.103', 'Paṭhamapācīna'],
    ['45.109', 'Paṭhamasamudda'], ['45.169', 'Vedanā'], ['45.170', 'Taṇhā'],
    ['46.36', 'Buddhi'], ['46.37', 'Āvaraṇa'], ['46.38', 'Anīvaraṇa'],
    ['47.49', 'Vedanā'], ['47.50', 'Āsava'],
  ]) assert.ok(byId.get(id)?.includes(fragment), `${id}: ${byId.get(id)}`);
  assert.ok(eds.new.some(x => x.ranges.includes('46.130')));
});

test('SN 1.21 collected edition opens the introduction and verses together', async () => {
  const { readFile } = await import('node:fs/promises');
  const { build } = await import('esbuild');
  const bundle = await build({ entryPoints: [new URL('../src/editions.ts', import.meta.url).pathname], bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'silent' });
  const { parallelEdition } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].contents).toString('base64')}`);
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = n => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find(c => c.id === 'new').volumes.find(v => v.id === 'sn');
  const page = walk(vol).find(n => /^Kinh 1\.21\./.test(n.title));
  const target = parallelEdition(catalog, page, 'sn', 'vn');
  assert.equal(target, 'vn/sn/01/iii-pham-kiem-s-i-13');
  const redirects = await readFile(new URL('../public/_redirects', import.meta.url), 'utf8');
  assert.match(redirects, /\/vn\/sn\/01\/i-kiem \/vn\/sn\/01\/iii-pham-kiem-s-i-13 301/);
  const text = await readFile(new URL(`../public/data/texts/${target}.html`, import.meta.url), 'utf8');
  assert.match(text, /Ðứng một bên/);
  assert.match(text, /Như kiếm đã chạm da/);
});

test('SN fixed pages map to verified edition targets', async () => {
  const { readFile } = await import('node:fs/promises');
  const { build } = await import('esbuild');
  const bundle = await build({ entryPoints: [new URL('../src/editions.ts', import.meta.url).pathname], bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'silent' });
  const { parallelEdition } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].contents).toString('base64')}`);
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const walkAll = (n) => [n, ...(n.children ?? []).flatMap(walkAll)];
  const all = new Map();
  for (const c of catalog.collections) for (const v of c.volumes) for (const n of walkAll(v)) all.set(n.route, n);
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const byTitle = new Map(walk(vol).map((n) => [n.title, n]));
  const check = (title, field, expected) => {
    const node = [...walk(vol)].find((n) => n.title.startsWith(title));
    assert.ok(node, title);
    const target = parallelEdition(catalog, node, 'sn', field);
    assert.equal(target, expected, `${title} -> ${field}`);
    if (expected) assert.ok(all.has(target), `${target} exists`);
  };
  check('Phẩm 9 (nguồn ghi 9). Không Phóng Dật', 'pali', 'pali/sn/mahavagga/8-gangapeyyalavaggo');
  check('Phẩm 9 (nguồn ghi 9). Không Phóng Dật', 'vn', 'vn/sn/48/ix');
  check('Phẩm 15 (nguồn ghi 15). Những Việc Cần Làm', 'pali', 'pali/sn/mahavagga/13-gangapeyyalavaggo');
  check('Phẩm 15 (nguồn ghi 15). Những Việc Cần Làm', 'vn', null);
  check('Phẩm 14 (nguồn ghi 14). Không Phóng Dật Lại', 'pali', 'pali/sn/mahavagga/13-gangapeyyalavaggo');
  check('Phẩm 5 (nguồn ghi 5). Không Phóng Dật (Appamādavaggo)', 'vn', null);
  check('Tương ưng 49.', 'vn', 'vn/sn/49');
  const fixed = [...walk(vol)].filter((n) => n.path);
  for (const title of ['Kinh 45.56.', 'Kinh 45.63.', 'Kinh 46.38.', 'Kinh 47.50.', 'Kinh 24.36.']) {
    const node = fixed.find((n) => n.title.startsWith(title));
    assert.ok(node, title);
    for (const field of ['pali', 'vn']) {
      const target = parallelEdition(catalog, node, 'sn', field);
      if (target) assert.ok(all.has(target), `${title} -> ${field} ${target} exists`);
    }
  }
});

test('partial overlap is not reported as a fully labelled canonical range', () => {
  const catalog = { collections: [{ id: 'new', volumes: [{ id: 'sn', children: [
    { title: 'Kinh 1.2. Hai', route: 'new/sn/a', path: 'a' },
  ] }] }] };
  const canon = { samyuttas: [{ vaggas: [{ units: [{ uid: 'sn1.2-3', name: 'Group' }] }] }] };
  assert.ok(auditSn(catalog, canon).issues.some(x => x.kind === 'partially-labelled-canon-unit'));
});
