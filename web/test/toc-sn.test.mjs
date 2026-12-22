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

test('SN 1 content corrections stay in the built pages', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const byTitle = (prefix) => walk(vol).find((n) => n.title.startsWith(prefix));
  const text = async (prefix) => {
    const node = byTitle(prefix);
    assert.ok(node, prefix);
    const html = await readFile(new URL(`../public/data/${node.path}`, import.meta.url), 'utf8');
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  };
  const s10 = await text('Kinh 1.10.');
  assert.doesNotMatch(s10, /Chư thiên nói tiếp/);
  assert.match(s10, /Do sự mong cầu về tương lai.*như cây lau xanh bị cắt đứt/);
  assert.match(await text('Kinh 1.16.'), /ngáp dài/);
  assert.match(await text('Kinh 1.18.'), /Ít người nhờ lòng xấu hổ/);
  assert.match(await text('Kinh 1.20.'), /tịnh xá Tapodā/);
  assert.match(await text('Kinh 1.22.'), /Người không xúc phạm ai thì không bị xúc phạm/);
  assert.match(await text('Kinh 1.35.'), /Ta nhận lời xin lỗi của các ngươi/);
  assert.match(await text('Kinh 1.38.'), /chân đặt lên chân/);
  assert.match(await text('Kinh 1.46.'), /Lòng hổ thẹn/);
  assert.match(await text('Kinh 1.73.'), /Tài Sản/);
  assert.match(await text('Kinh 1.80.'), /bạn đồng lao/);
  assert.match(await text('Kinh 1.81.'), /sống làm chủ chính mình/);
  const redirects = await readFile(new URL('../public/_redirects', import.meta.url), 'utf8');
  assert.match(redirects, /\/kinh-1-73-tam-vittasuttam \/new\/sn\/.*\/kinh-1-73-tai-san-vittasuttam 301/);
});

test('SN 2-5 content corrections stay in the built pages', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const byTitle = (prefix) => walk(vol).find((n) => n.title.startsWith(prefix));
  const text = async (prefix) => {
    const node = byTitle(prefix);
    assert.ok(node, prefix);
    const html = await readFile(new URL(`../public/data/${node.path}`, import.meta.url), 'utf8');
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  };
  assert.match(await text('Kinh 2.7.'), /trí tuệ rộng lớn đã tìm được/);
  assert.match(await text('Kinh 2.11.'), /giữa đầm lầy không có muỗi/);
  assert.match(await text('Kinh 2.17.'), /sự giác ngộ và khổ hạnh/);
  assert.match(await text('Kinh 2.18.'), /Từ khổ não mà sanh hoan hỷ/);
  assert.match(await text('Kinh 2.30.'), /Những người phàm ấy giáo huấn/);
  assert.doesNotMatch(await text('Kinh 2.30.'), /Như người mẹ vì đời sau/);
  assert.match(await text('Kinh 3.19.'), /tám triệu/);
  assert.match(await text('Kinh 3.20.'), /mười triệu/);
  assert.match(await text('Kinh 4.13.'), /nên sao lại không ngủ/);
  assert.match(await text('Kinh 4.18.'), /ác nghiệp của ngươi không chín muồi chăng/);
  assert.match(await text('Kinh 4.23.'), /tâm giải thoát tạm thời/);
  assert.match(await text('Kinh 5.3.'), /dứt hẳn chuyện đàn ông/);
});

test('SN 6-11 content corrections stay in the built pages', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const byTitle = (prefix) => walk(vol).find((n) => n.title.startsWith(prefix));
  const text = async (prefix) => {
    const node = byTitle(prefix);
    assert.ok(node, prefix);
    const html = await readFile(new URL(`../public/data/${node.path}`, import.meta.url), 'utf8');
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  };
  assert.match(await text('Kinh 6.4.'), /kẻ hầu cận của ngươi/);
  assert.match(await text('Kinh 6.15.'), /không co rúm/);
  assert.match(await text('Kinh 7.13.'), /mật mía/);
  assert.match(await text('Kinh 7.10.'), /Đã sáu ngày nay không thấy chúng/);
  assert.match(await text('Kinh 8.8.'), /một ngàn hai trăm năm mươi vị/);
  assert.match(await text('Kinh 8.8.'), /bậc thứ bảy trong các ẩn sĩ/);
  assert.match(await text('Kinh 9.9.'), /người dòng Vajjī đang tổ chức lễ hội suốt đêm/);
  assert.match(await text('Kinh 10.8.'), /trăm cỗ xe ngựa la/);
  assert.match(await text('Kinh 10.12.'), /sự bố thí/);
  assert.match(await text('Kinh 11.16.'), /Đầy đủ tuệ, giới và định/);
  assert.match(await text('Kinh 11.20.'), /Chính họ mới nên đảnh lễ Ngài/);
  assert.match(await text('Kinh 11.23.'), /Như Sambara suốt trăm năm/);
});

test('SN 12-21 content corrections stay in the built pages', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const vnVol = catalog.collections.find((c) => c.id === 'vn').volumes.find((v) => v.id === 'sn');
  const byTitle = (prefix) => walk(vol).find((n) => n.title.startsWith(prefix));
  const text = async (prefix) => {
    const node = byTitle(prefix);
    assert.ok(node, prefix);
    const html = await readFile(new URL(`../public/data/${node.path}`, import.meta.url), 'utf8');
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  };
  assert.match(await text('Kinh 12.45.'), /Nha-đi-ca/);
  assert.match(await text('Kinh 12.45.'), /nhà gạch/);
  assert.match(await text('Kinh 12.65.'), /có qua đời/);
  assert.match(await text('Kinh 12.66.'), /sanh y \(upadhi\)/);
  assert.doesNotMatch(await text('Kinh 12.66.'), /chấp thủ/);
  assert.doesNotMatch(await text('Kinh 12.66.'), /sắc đáng yêu/);
  assert.match(await text('Kinh 14.15.'), /các Tỷ-kheo ấy đều có ác dục\./);
  assert.match(await text('Kinh 14.16.'), /mật mía với mật mía/);
  assert.match(await text('Kinh 15.12.'), /từng trải qua điều như vậy/);
  assert.match(await text('Kinh 15.13.'), /khi làm cừu/);
  assert.match(await text('Kinh 16.8.'), /bị đàn áp bởi sự đàn áp của đồng tu/);
  assert.match(await text('Kinh 16.10.'), /bảy hay bảy rưỡi khuỷu tay/);
  assert.match(await text('Kinh 16.11.'), /thọ thực theo nhóm ba người/);
  assert.match(await text('Kinh 16.13.'), /chìm ngay lập tức/);
  assert.match(await text('Kinh 17.6.'), /tia sét rẽ nhánh/);
  assert.match(await text('Kinh 17.11.'), /Bát Vàng/);
  assert.match(await text('Kinh 17.11.'), /bát bằng vàng/);
  assert.match(await text('Kinh 17.12.'), /Bát Bạc/);
  assert.match(await text('Kinh 17.36.'), /phần cơm/);
  assert.match(await text('Kinh 17.36.'), /nhọt nơi mũi/);
  assert.match(await text('Kinh 18.9.'), /hư không giới/);
  assert.match(await text('Kinh 19.15.'), /Người Nữ Khô Héo/);
  assert.match(await text('Kinh 19.15.'), /than mồ hóng/);
  assert.match(await text('Kinh 20.1.'), /khi đòn nóc bị phá/);
  assert.match(await text('Kinh 20.6.'), /mặt trăng và mặt trời còn nhanh hơn người ấy/);
  assert.match(await text('Kinh 20.9.'), /họ có thể lui tới các gia đình/);
  assert.match(await text('Kinh 20.11.'), /sẽ là điều tốt/);
  assert.match(await text('Kinh 20.12.'), /chó rừng già ấy có thể có chút lòng biết ơn/);
  assert.match(await text('Kinh 21.2.'), /Đó là vì các tùy miên tao ngã/);
  assert.match(await text('Kinh 21.6.'), /không dễ gì tìm được một tầng thiền định nào/);
  assert.match(await text('Kinh 21.8.'), /con của người dì/);
  assert.match(await text('Kinh 21.9.'), /người khuyên dạy người khác/);
  assert.match(await text('Kinh 21.10.'), /nơi vắng vẻ/);
  assert.match(await text('Kinh 21.12.'), /Đức Phật đã tuyên thuyết/);
  const vn = await readFile(new URL(`../public/data/${walk(vnVol).find((n) => n.title.startsWith('I. Thuyết Pháp')).path}`, import.meta.url), 'utf8');
  assert.match(vn, /thức duyên danh sắc/);
  assert.doesNotMatch(vn, /thức duyên sanh sắc/);
  const redirects = await readFile(new URL('../public/_redirects', import.meta.url), 'utf8');
  assert.match(redirects, /\/kinh-12-45-than-toc-natikasuttam \/new\/sn\/.*\/kinh-12-45-nha-di-ca-natikasuttam 301/);
  assert.match(redirects, /\/kinh-17-11-mam-vang-suvannapatisuttam \/new\/sn\/.*\/kinh-17-11-bat-vang-suvannapatisuttam 301/);
  assert.match(redirects, /\/kinh-17-12-mam-bac-rupiyapatisuttam \/new\/sn\/.*\/kinh-17-12-bat-bac-rupiyapatisuttam 301/);
  assert.match(redirects, /\/kinh-19-15-bi-do-than-hong-okilinisuttam \/new\/sn\/.*\/kinh-19-15-nguoi-nu-kho-heo-okilinisuttam 301/);
});

test('SN 22 content corrections stay in the built pages', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const vnVol = catalog.collections.find((c) => c.id === 'vn').volumes.find((v) => v.id === 'sn');
  const text = async (prefix, collection = vol) => {
    const node = walk(collection).find((n) => n.title.startsWith(prefix));
    assert.ok(node, prefix);
    const html = await readFile(new URL(`../public/data/${node.path}`, import.meta.url), 'utf8');
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  };
  assert.match(await text('Kinh 22.53.'), /ai có chỗ dựa thì không giải thoát/);
  assert.match(await text('Kinh 22.53.'), /ai không có chỗ dựa thì giải thoát/);
  assert.match(await text('Kinh 22.60.'), /Ly-xa tử/);
  assert.match(await text('Kinh 22.79.'), /vị có kiềm/);
  assert.match(await text('Kinh 22.79.'), /vị không có kiềm/);
  assert.match(await text('Kinh 22.80.'), /con bê nhỏ/);
  assert.match(await text('Kinh 22.80.'), /từng một vị hay từng đôi, với vẻ rụt rè/);
  assert.match(await text('Kinh 22.96.'), /tám mươi bốn ngàn ức tấm vải/);
  assert.match(await text('Kinh 22.96.'), /tám mươi bốn ngàn phần/);
  assert.match(await text('Kinh 22.96.'), /một bát/);
  assert.match(await text('Kinh 22.100.'), /bức tranh gọi là/);
  assert.match(await text('Kinh 22.100.'), /Caraṇa/);
  assert.match(await text('Kinh 22.102.'), /kāḷānusāri/);
  const vn1 = await text('I. Phẩm Nakulapità', vnVol);
  assert.match(vn1, /dân chúng Bhagga/);
  assert.doesNotMatch(vn1, /Bhayga|Tỷ- kheo/);
  const vn96 = await text('IV. Phân Bò', vnVol);
  assert.match(vn96, /84\.000 ức áo/);
  assert.match(vn96, /84\.000 ức áo mặc/);
});

test('SN 23-34 content corrections stay in the built pages', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const text = async (prefix) => {
    const node = walk(vol).find((n) => n.title.startsWith(prefix));
    assert.ok(node, prefix);
    const html = await readFile(new URL(`../public/data/${node.path}`, import.meta.url), 'utf8');
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  };
  const sn233 = await text('Kinh 23.3.');
  assert.match(sn233, /Sợi Dây Đưa Đến Hữu/);
  assert.match(sn233, /sợi dây đưa đến hữu/);
  assert.doesNotMatch(sn233, /cỗ xe đưa đến hữu/);
  const sn248 = await text('Kinh 24.8.');
  assert.match(sn248, /nghiệp và nửa nghiệp/);
  assert.doesNotMatch(sn248, /một loại nghiệp/);
  const redirects = await readFile(new URL('../public/_redirects', import.meta.url), 'utf8');
  assert.match(redirects, /\/kinh-23-3-co-xe-dua-den-huu-bhavanettisu \/new\/sn\/.*\/kinh-23-3-soi-day-dua-den-huu-bhavanetti 301/);
  assert.match(redirects, /\/note\/new\/sn\/.*\/kinh-23-3-co-xe-dua-den-huu-bhavanettisu \/note\/new\/sn\/.*\/kinh-23-3-soi-day-dua-den-huu-bhavanetti 301/);
});

test('partial overlap is not reported as a fully labelled canonical range', () => {
  const catalog = { collections: [{ id: 'new', volumes: [{ id: 'sn', children: [
    { title: 'Kinh 1.2. Hai', route: 'new/sn/a', path: 'a' },
  ] }] }] };
  const canon = { samyuttas: [{ vaggas: [{ units: [{ uid: 'sn1.2-3', name: 'Group' }] }] }] };
  assert.ok(auditSn(catalog, canon).issues.some(x => x.kind === 'partially-labelled-canon-unit'));
});

test('SN 45.63 preserves the teaching on good friendship', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = n => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const volume = catalog.collections.find(c => c.id === 'new').volumes.find(v => v.id === 'sn');
  const page = walk(volume).find(n => n.title.startsWith('Kinh 45.63.'));
  assert.ok(page);
  const html = await readFile(new URL(`../public/data/${page.path}`, import.meta.url), 'utf8');
  const content = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  assert.match(content, /một pháp này giúp ích rất nhiều cho sự sanh khởi của Bát Thánh đạo/);
  assert.match(content, /Tức là có bạn lành/);
  assert.match(content, /tu tập chánh kiến y cứ vào viễn ly/);
  assert.match(content, /tu tập chánh định y cứ vào viễn ly/);
});

test('SN 45-47 content corrections stay in the built pages', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const vnVol = catalog.collections.find((c) => c.id === 'vn').volumes.find((v) => v.id === 'sn');
  const byTitle = (prefix) => walk(vol).find((n) => n.title.startsWith(prefix));
  const text = async (prefix) => {
    const node = byTitle(prefix);
    assert.ok(node, prefix);
    const html = await readFile(new URL(`../public/data/${node.path}`, import.meta.url), 'utf8');
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  };
  assert.match(await text('Kinh 45.41.'), /sáu mục đích còn lại của Phạm hạnh/);
  assert.doesNotMatch(await text('Kinh 45.41.'), /năm mục đích còn lại của Phạm hạnh/);
  for (const prefix of ['Kinh 46.2.', 'Kinh 46.51.']) {
    assert.match(await text(prefix), /tướng khả ái/);
    assert.doesNotMatch(await text(prefix), /tướng bất tịnh xinh đẹp/);
  }
  assert.match(await text('Kinh 46.3.'), /bậc nhập Niết-bàn khi vừa chạm cõi cao/);
  assert.ok(byTitle('Kinh 46.8. Ưu-ba-ma-na'));
  assert.match(await text('Kinh 46.8.'), /Ưu-ba-ma-na/);
  assert.match(await text('Kinh 46.11.'), /có lúc đi, có lúc đứng, có lúc ngồi, có lúc nằm/);
  assert.match(await text('Kinh 46.30.'), /đã giúp ích cho con biết bao/);
  assert.match(await text('Kinh 46.30.'), /không được Pháp giúp ích nhiều, không được Tăng chúng giúp ích nhiều/);
  assert.match(await text('Kinh 46.54.'), /nhờ bi có hư không vô biên xứ/);
  assert.match(await text('Kinh 46.54.'), /nhờ hỷ có thức vô biên xứ/);
  assert.match(await text('Kinh 46.54.'), /nhờ xả có vô sở hữu xứ/);
  assert.match(await text('Kinh 47.4.'), /tâm trong sáng/);
  assert.doesNotMatch(await text('Kinh 47.4.'), /tâm tịnh tín/);
  assert.match(await text('Kinh 47.8.'), /vị kiềm, vị không kiềm/);
  assert.match(await text('Kinh 47.19.'), /nghề biểu diễn sào tre/);
  assert.ok(byTitle('Kinh 47.48. Bạn Bè'));
  assert.doesNotMatch(byTitle('Kinh 47.48. Bạn Bè').title, /Cùng Cảm Thọ/);
  const vn = await readFile(new URL(`../public/data/${walk(vnVol).find((n) => n.title === 'IV. Phải Thời').path}`, import.meta.url), 'utf8');
  assert.match(vn, /bi tâm giải thoát lấy Không vô biên xứ/);
  assert.doesNotMatch(vn, /từ tâm giải thoát lấy Không vô biên xứ/);
  assert.doesNotMatch(vn, /Tỷ- kheo/);
  const redirects = await readFile(new URL('../public/_redirects', import.meta.url), 'utf8');
  assert.match(redirects, /\/kinh-46-8-u-ba-va-na-upavanasuttam \/new\/sn\/.*\/kinh-46-8-uu-ba-ma-na-upavanasuttam 301/);
  assert.match(redirects, /\/kinh-47-48-ban-be-cung-cam-tho-mittasutt \/new\/sn\/.*\/kinh-47-48-ban-be-mittasuttam 301/);
});

test('SN 48-51 content corrections stay in the built pages', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const byTitle = (prefix) => walk(vol).find((n) => n.title.startsWith(prefix));
  const text = async (prefix) => {
    const node = byTitle(prefix);
    assert.ok(node, prefix);
    const html = await readFile(new URL(`../public/data/${node.path}`, import.meta.url), 'utf8');
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  };
  assert.match(await text('Kinh 48.15.'), /bậc đi ngược dòng đến cõi Vô Phiền/);
  assert.doesNotMatch(await text('Kinh 48.15.'), /luồng nước/);
  assert.match(await text('Kinh 48.54.'), /bước tiến nào đưa đến giác ngộ/);
  assert.doesNotMatch(await text('Kinh 48.54.'), /dấu chân nào đưa đến giác ngộ/);
  assert.match(await text('Kinh 48.68.'), /cây san hô/);
  assert.doesNotMatch(await text('Kinh 48.68.'), /cây cây/);
  assert.match(await text('Kinh 51.26.'), /vị nhập Niết-bàn khi vừa chạm cõi cao/);
  assert.doesNotMatch(await text('Kinh 51.26.'), /Sanh Bát-niết-bàn/);
  assert.match(await text('Kinh 54.5.'), /vị nhập Niết-bàn khi vừa chạm cõi cao/);
  assert.doesNotMatch(await text('Kinh 54.5.'), /Sanh Bát-niết-bàn/);
  assert.match(await text('Kinh 56.11.'), /Câu-ly-nhã/);
  assert.doesNotMatch(await text('Kinh 56.11.'), /Câu- ly-nhã/);
  const vn48a = await readFile(new URL('../public/data/texts/vn/sn/48/ii.html', import.meta.url), 'utf8');
  assert.match(vn48a, /Với sự toàn diện/);
  assert.doesNotMatch(vn48a, /Với sự đoạn diệt/);
  assert.doesNotMatch(vn48a, /Tổn hại/);
  const vn48b = await readFile(new URL('../public/data/texts/vn/sn/48/iii.html', import.meta.url), 'utf8');
  assert.doesNotMatch(vn48b, /Tổn hại/);
});

test('SN 52-54 content corrections stay in the built pages', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const byTitle = (prefix) => walk(vol).find((n) => n.title.startsWith(prefix));
  const text = async (prefix) => {
    const node = byTitle(prefix);
    assert.ok(node, prefix);
    const html = await readFile(new URL(`../public/data/${node.path}`, import.meta.url), 'utf8');
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  };
  assert.match(await text('Kinh 52.12.'), /thân được tự tại đến cõi Phạm thiên/);
  assert.doesNotMatch(await text('Kinh 52.12.'), /lấy thân này bay/);
  assert.match(await text('Kinh 52.13.'), /thiên nhĩ thanh tịnh vượt hẳn nhĩ căn/);
  assert.doesNotMatch(await text('Kinh 52.13.'), /thiên nhãn thanh tịnh vượt hẳn nhĩ căn/);
});

test('SN 55-56 content corrections stay in the built pages', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const byTitle = (prefix) => walk(vol).find((n) => n.title.startsWith(prefix));
  const text = async (prefix) => {
    const node = byTitle(prefix);
    assert.ok(node, prefix);
    const html = await readFile(new URL(`../public/data/${node.path}`, import.meta.url), 'utf8');
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  };
  assert.ok(byTitle('Kinh 55.6. Thợ Mộc'));
  assert.match(await text('Kinh 55.6.'), /thợ mộc/);
  assert.doesNotMatch(await text('Kinh 55.6.'), /đô đốc/);
  assert.match(await text('Kinh 55.10.'), /Hơn chín mươi cư sĩ/);
  assert.match(await text('Kinh 55.10.'), /Hơn năm trăm cư sĩ/);
  assert.doesNotMatch(await text('Kinh 55.10.'), /Chín mươi hơn|Hơn năm trăm sáu/);
  for (const title of [
    'Kinh 55.23. Thích-ca Gô-đa',
    'Kinh 55.40. Thích-ca Nan-đi-da',
    'Kinh 55.47. Thích-ca Nan-đi-da',
    'Kinh 55.48. Thích-ca Ba-đi-da',
    'Kinh 55.49. Thích-ca Ma-ha-nam',
  ]) {
    const node = byTitle(title);
    assert.ok(node, title);
    assert.doesNotMatch(node.title, /Đế Thích/);
  }
  assert.match(await text('Kinh 55.24.'), /những cây sa-la lớn/);
  assert.match(await text('Kinh 55.24.'), /tuyên bố chúng/);
  assert.doesNotMatch(await text('Kinh 55.24.'), /nhà đại phú gia/);
  assert.match(await text('Kinh 56.95.'), /Cướp Giật/);
  const vn = await readFile(new URL('../public/data/texts/vn/sn/55/i.html', import.meta.url), 'utf8');
  assert.match(vn, /Hơn năm trăm nam cư sĩ ở Nàtika/);
  assert.doesNotMatch(vn, /Năm trăm lẻ sáu/);
  assert.doesNotMatch(vn, /này nanda/);
  const redirects = await readFile(new URL('../public/_redirects', import.meta.url), 'utf8');
  assert.match(redirects, /\/kinh-55-6-vi-do-doc-thapatisuttam \/new\/sn\/.*\/kinh-55-6-tho-moc-thapatisuttam 301/);
  assert.match(redirects, /\/kinh-55-23-de-thich-go-da-godhasakkasutt \/new\/sn\/.*\/kinh-55-23-thich-ca-go-da-godhasakkasutt 301/);
  assert.match(redirects, /\/kinh-55-40-de-thich-nan-di-da-nandiyasak \/new\/sn\/.*\/kinh-55-40-thich-ca-nan-di-da-nandiyasak 301/);
  assert.match(redirects, /\/kinh-55-47-de-thich-nan-di-da-nandiyasut \/new\/sn\/.*\/kinh-55-47-thich-ca-nan-di-da-nandiyasut 301/);
  assert.match(redirects, /\/kinh-55-48-de-thich-ba-di-da-bhaddiyasut \/new\/sn\/.*\/kinh-55-48-thich-ca-ba-di-da-bhaddiyasut 301/);
  assert.match(redirects, /\/kinh-55-49-de-thich-ma-ha-nam-mahanamasu \/new\/sn\/.*\/kinh-55-49-thich-ca-ma-ha-nam-mahanamasu 301/);
});

test('SN 46.42, 56.32 and open-note decisions stay in the built pages', async () => {
  const { readFile } = await import('node:fs/promises');
  const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url)));
  const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
  const vol = catalog.collections.find((c) => c.id === 'new').volumes.find((v) => v.id === 'sn');
  const byTitle = (prefix) => walk(vol).find((n) => n.title.startsWith(prefix));
  const text = async (prefix) => {
    const node = byTitle(prefix);
    assert.ok(node, prefix);
    const html = await readFile(new URL(`../public/data/${node.path}`, import.meta.url), 'utf8');
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  };
  assert.match(await text('Kinh 46.42.'), /bánh xe báu, voi báu, ngựa báu, ngọc báu, nữ báu, gia chủ báu, quan chủ binh báu/);
  assert.doesNotMatch(await text('Kinh 46.42.'), /báu vật xe báu/);
  assert.match(await text('Kinh 56.32.'), /lá cây xuyên lục \(āmalaka\)/);
  assert.match(await text('Kinh 56.32.'), /cái giỏ/);
  assert.doesNotMatch(await text('Kinh 56.32.'), /lá cây me rừng|cái đấu/);
  const vn = await readFile(new URL('../public/data/texts/vn/sn/48/vii.html', import.meta.url), 'utf8');
  assert.match(vn, /Pàricchattaka/);
  assert.doesNotMatch(vn, /Pàaricchattaka/);
  for (const [prefix, pattern] of [
    ['Kinh 56.61.', /tái sanh làm người/],
    ['Kinh 56.71.', /từ bỏ sự sát sanh/],
    ['Kinh 56.81.', /từ bỏ việc xem múa hát/],
    ['Kinh 56.95.', /hối lộ, lừa dối, gian trá, xảo trá/],
    ['Kinh 56.102.', /bị tái sanh vào địa ngục/],
    ['Kinh 56.131.', /tái sanh trở lại cõi ngạ quỷ/],
  ]) assert.match(await text(prefix), pattern);
});
