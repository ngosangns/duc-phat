// Collected AN and Vinaya pages must be matched by the number or heading they
// carry, never by their position in the folder.
import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';

const bundle = await build({ entryPoints: [new URL('../src/editions.ts', import.meta.url).pathname], bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'silent' });
const { parallelEdition, canonRoutesFor, canonVolume } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].contents).toString('base64')}`);
const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url), 'utf8'));

const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
const pages = (nik) => new Map(walk(catalog.collections.find((c) => c.id === 'vn').volumes.find((v) => v.id === nik)).map((n) => [n.route, n]));
const pageText = async (route) => (await readFile(new URL(`../public/data/texts/${route}.html`, import.meta.url), 'utf8'))
  .replace(/<sup[^>]*>.*?<\/sup>/gs, '').replace(/<\/(p|li|h\d)>/g, ' ').replace(/<[^>]+>/g, '')
  .normalize('NFC').replace(/\s+/g, ' ');

const roman = (s) => [...s].reduce((sum, c, i, all) => {
  const v = { I: 1, V: 5, X: 10, L: 50 };
  return sum + (v[c] < v[all[i + 1]] ? -v[c] : v[c]);
}, 0);

test('every AN row opens the collected phẩm with its own number', () => {
  const byRoute = pages('an');
  let linked = 0;
  for (const row of walk(canonVolume(catalog, 'an'))) {
    const dest = parallelEdition(catalog, row, 'an', 'vn');
    if (!dest) continue;
    linked += 1;
    const [, , nipata, vagga] = row.route.split('/');
    const number = byRoute.get(dest).title.match(/^([IVXL]+)\s*[.(]/)?.[1];
    // The collected AN7 folds vagga 10 into vagga IX.
    const want = nipata === 'sattakanipata' && vagga === '10' ? 9 : Number(vagga);
    assert.equal(number && roman(number), want, `${row.route} -> ${dest}`);
  }
  assert.ok(linked > 1700, `${linked} AN rows linked`);
});

const T1 = 'vn/vinaya/tap-01-phan-tich-gioi-ty-khuu-i-parajika/';
const T2 = 'vn/vinaya/tap-02-phan-tich-gioi-ty-khuu-ii-pacitti/mo-dau/';
const ordinal = ['NHẤT', 'NHÌ', 'BA', 'TƯ'];
const sd = ['', 'THỨ NHẤT', 'XÚC CHẠM THÂN THỂ', 'LỜI NÓI THÔ TỤC', 'HẦU HẠ TÌNH DỤC', 'MAI MỐI', 'LÀM CỐC LIÊU', 'LÀM TRÚ XÁ', 'THỨ NHẤT VỀ VỊ XẤU XA', 'THỨ NHÌ VỀ VỊ XẤU XA', 'THỨ NHẤT VỀ CHIA RẼ', 'THỨ NHÌ VỀ CHIA RẼ', 'SỰ KHÓ DẠY', 'LÀM HƯ HỎNG CÁC GIA ĐÌNH'];
const groups = ['NÓI DỐI', 'THẢO MỘC', 'GIÁO GIỚI', 'VẬT THỰC', 'ĐẠO SĨ LÕA THỂ', 'UỐNG RƯỢU', 'CÓ SINH VẬT', '(NÓI) THEO PHÁP', 'ĐỨC VUA'];
const sekhiya = ['Tròn Đều', 'Cười Vang', 'Chống Nạnh', 'Nghiêm Trang', 'Vắt Cơm', 'Tiếng Sột Sột', 'Giày Dép'];

/** Heading each collected rule row must find on its page. */
function heading(key) {
  const [book, section, item] = key.split('/');
  const n = Number(item?.match(/\d+/)?.[0]);
  if (book === 'parajika') {
    if (section === '1') return [T1, 'CHƯƠNG VERAÑJĀ'];
    if (section === '2') return [T1, `PĀRĀJIKA THỨ ${ordinal[n - 2]}`];
    if (section === '3') return [T1, sd[n - 5] === 'THỨ NHẤT' ? 'SAṄGHĀDISESA THỨ NHẤT' : sd[n - 5]];
    if (section === '4') return [T1, 'CHƯƠNG ANIYATA'];
    return [T1, ['PHẨM Y:', 'PHẨM TƠ TẰM', 'PHẨM BÌNH BÁT'][n - 1]];
  }
  if (section === '1') return [T2, `PHẨM ${groups[n - 1]}`];
  if (section === '2') return [T2, 'CHƯƠNG PĀṬIDESANĪYA'];
  return [T2, `Phẩm ${sekhiya[n - 1]}`];
}

test('monks’ rule rows open the collected page that carries their heading', async () => {
  let linked = 0;
  for (const row of walk(canonVolume(catalog, 'vinaya'))) {
    const key = row.route.slice('new/vinaya/'.length);
    const dest = parallelEdition(catalog, row, 'vinaya', 'vn');
    if (!/^(parajika|pacittiya)\//.test(key)) continue;
    // Volume 3 (the nuns' rules) is not collected.
    if (/^pacittiya\/(?![123](\/|$))/.test(key)) {
      assert.equal(dest, null, key);
      continue;
    }
    linked += 1;
    const [volume, text] = heading(key);
    assert.ok(dest?.startsWith(volume), `${key} -> ${dest}`);
    assert.ok((await pageText(dest)).includes(text), `${key}: ${dest} lacks "${text}"`);
  }
  assert.equal(linked, 39);
});

test('collected rule pages lead back to their own rows or nowhere', () => {
  for (const [route, node] of pages('vinaya')) {
    if (!route.startsWith(T1) && !route.startsWith(T2)) continue;
    const back = parallelEdition(catalog, node, 'vinaya', 'new');
    if (back) assert.equal(canonRoutesFor(catalog, route)[0], back, route);
    else assert.deepEqual(canonRoutesFor(catalog, route), [], route);
  }
});
