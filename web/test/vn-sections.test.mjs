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

// Where the two editions do not count alike (read off both texts): the
// collected volumes fold the late peyyāla blocks into their last phẩm, and the
// AN 1 vaggas group differently.
const PHAM = {
  ekakanipata: { 15: 14, 16: 14, 17: 14, 18: 14, 19: 14, 20: 14, 21: 15, 22: 15, 23: 15, 24: 16, 25: 17, 26: 18, 27: 19, 28: 20, 29: 20, 30: 21, 31: 21 },
  dukanipata: { 17: 16, 18: 17, 19: 17 },
  tikanipata: { 17: 16, 18: 16 },
  pancakanipata: { 27: 26, 28: 26, 29: 26 },
  chakkanipata: { 13: 12 },
  sattakanipata: { 10: 9, 11: 9 },
  atthakanipata: { 10: 9, 11: 10 },
  dasakanipata: { 23: 22 },
  ekadasakanipata: { 4: 3 },
};

test('every AN row opens the collected phẩm that holds its vagga', () => {
  const byRoute = pages('an');
  let linked = 0;
  for (const row of walk(canonVolume(catalog, 'an'))) {
    const dest = parallelEdition(catalog, row, 'an', 'vn');
    if (!dest) continue;
    linked += 1;
    const [, , nipata, vagga] = row.route.split('/');
    const number = byRoute.get(dest).title.match(/^([IVXL]+)\s*[.(]/)?.[1];
    const want = PHAM[nipata]?.[Number(vagga)] ?? Number(vagga);
    assert.equal(number && roman(number), want, `${row.route} -> ${dest}`);
  }
  assert.ok(linked >= 1874, `${linked} AN rows linked`);
});

test('AN vaggas that count differently open the page with their text', async () => {
  const cases = [
    ['ekakanipata', 15, 'Người Tối Thắng'], ['ekakanipata', 21, 'Sự kiện này không xảy ra'], ['ekakanipata', 24, 'Niệm Phật'],
    ['ekakanipata', 30, 'thân hành niệm'], ['dukanipata', 18, 'chế lập học giới'], ['atthakanipata', 10, 'nữ cư sĩ'], ['atthakanipata', 11, 'thắng tri tham'],
  ];
  for (const [nipata, vagga, text] of cases) {
    const row = walk(canonVolume(catalog, 'an')).find((n) => n.route.startsWith(`new/an/${nipata}/${vagga}/`));
    const dest = parallelEdition(catalog, row, 'an', 'vn');
    assert.ok((await pageText(dest)).toLowerCase().includes(text.toLowerCase()), `${nipata}/${vagga}: ${dest} lacks "${text}"`);
  }
});

// AN 1, vagga by vagga, against the heading printed on the collected page.
const AN1 = {
  1: 'Phẩm Sắc', 2: 'Đoạn Triền Cái', 3: 'Khó Sử Dụng', 4: 'Không Điều Phục', 5: 'Đặt Hướng', 6: 'Búng Ngón Tay', 7: 'Tinh Tấn',
  8: 'Bạn Với Thiện', 9: 'Phóng Dật', 10: 'Phi Pháp (1)', 11: 'Thứ Mười Một', 12: 'Vô Phạm', 13: 'Một Người',
  ...Object.fromEntries([14, 15, 16, 17, 18, 19, 20].map((v) => [v, 'Người Tối Thắng'])),
  21: 'Không Thể Có Được', 22: 'Không Thể Có Được', 23: 'Không Thể Có Được',
  24: 'Một Pháp', 25: 'Chủng Tử', 26: 'Makkhali', 27: 'Không Phóng Dật', 28: 'Thiền Định', 29: 'Thiền Định',
  30: 'Thiền Định (2)', 31: 'Thiền Định (2)',
};

test('every AN 1 vagga opens the phẩm whose heading matches', async () => {
  // The source types Đ as the Icelandic Ð.
  const plain = (s) => s.normalize('NFC').replaceAll('Ð', 'Đ').toLowerCase();
  const seen = new Set();
  for (const row of walk(canonVolume(catalog, 'an'))) {
    const [, , nipata, vagga] = row.route.split('/');
    if (nipata !== 'ekakanipata') continue;
    const dest = parallelEdition(catalog, row, 'an', 'vn');
    assert.ok(dest, `${row.route} has no collected page`);
    const heading = plain(await pageText(dest)).slice(0, 80);
    assert.ok(heading.includes(plain(AN1[vagga])), `${row.route} -> ${dest}: "${heading}"`);
    seen.add(Number(vagga));
  }
  assert.equal(seen.size, 31);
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
