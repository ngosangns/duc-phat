import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/ekadasakanipata-muoi-mot-phap.typ', import.meta.url), 'utf8');

test('AN 11.9 hỏi cách thiền khiến chư thiên đảnh lễ', () => {
  const passage = source.split('=== AN 11.9.')[1].split('=== AN 11.10.')[0];
  assert.match(passage, /bậc thuần chủng hiền thiện thiền như thế nào mà chư thiên cùng với Indra, cùng với Phạm thiên, cùng với Pajāpati, từ xa đảnh lễ như vậy\?/);
  assert.doesNotMatch(passage, /chư thiên cùng với Indra, cùng với Phạm thiên, cùng với Pajāpati, từ xa đảnh lễ như thế nào\?/);
});

const an8 = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/atthakanipata-tam-phap.typ', import.meta.url), 'utf8');
const vn = readFileSync(new URL('../../kinh/kinh-tieng-viet-suu-tam/kinh-tang-chi-bo-tron-bo-11-chuong.typ', import.meta.url), 'utf8');

test('AN 8.35 bố thí mong hưởng quả', () => {
  const passage = an8.split('=== AN 8.35.')[1].split('=== AN 8.36.')[0];
  assert.match(passage, /mong hưởng quả của điều mình bố thí/);
  assert.doesNotMatch(passage, /mong đợi điều mình bố thí/);
});

test('AN 8.62 bản tính ghi nhớ và phủ định đúng chỗ', () => {
  const passage = an8.split('=== AN 8.62.')[1].split('=== AN 8.63.')[0];
  assert.match(passage, /có bản tính ghi nhớ những pháp đã nghe/);
  assert.doesNotMatch(passage, /thuộc tính/);
  assert.match(passage, /không hiểu nghĩa, không hiểu pháp, không thực hành pháp tùy pháp/);
  assert.doesNotMatch(passage, /không sau khi hiểu nghĩa/);
});

test('vn chương 8 không còn lỗi số hóa tên riêng và gạch nối', () => {
  const chapter8 = vn.split('== CHƯƠNG VIII:')[1].split('== CHƯƠNG IX:')[0];
  for (const bad of ['Sàvavatthì', 'Jetavanna', 'Jetanava', 'Tỷ- kheo', 'Sa- môn', 'Tỷ kheo', 'Tỳ kheo', 'A- la-hán', 'Tỷ-kheo-Ni', 'Chánh Ðẳng Chánh Giác', 'Anurudha', 'Thế tôn']) {
    assert.ok(!chapter8.includes(bad), bad);
  }
  assert.match(chapter8, /Sàvatthi/);
  assert.match(chapter8, /Tỷ-kheo-ni/);
  assert.match(chapter8, /Anuruddha/);
});

test('vn chương 9-11 không còn lỗi số hóa tên riêng và gạch nối', () => {
  const rest = vn.split('== CHƯƠNG IX:')[1];
  for (const bad of ['Tỷ- kheo', 'Tỷ kheo', 'Tỳ kheo', 'Ty-kheo', 'Tỷ-Kheo', 'Sàvathi', 'Anàthapindikam', 'Aụnanda', 'Sariputta', 'Tôn gia', 'Savatthi', 'Jeta-vana', 'Thế tôn', 'Tôn giả Anàthapindika']) {
    assert.ok(!rest.includes(bad), bad);
  }
  assert.match(rest, /Anàthapindika/);
  assert.match(rest, /Sàriputta/);
});

const an9 = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/navakanipata-chin-phap.typ', import.meta.url), 'utf8');
const an10 = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/dasakanipata-muoi-phap.typ', import.meta.url), 'utf8');

test('AN 9.21 đủ ba sự của người Uttarakuru', () => {
  const passage = an9.split('=== AN 9.21.')[1].split('\n=== AN ')[0];
  assert.match(passage, /không chiếm hữu; thọ mạng nhất định; có phẩm chất đặc biệt/);
  assert.doesNotMatch(passage, /Không có tâm 'của tôi', không chiếm hữu, thọ mạng nhất định/);
});

test('AN 9.72, 9.82, 9.92 sửa passasukha thành nằm nghiêng', () => {
  for (const s of ['9.72', '9.82', '9.92']) {
    const passage = an9.split(`=== AN ${s}`)[1].split('\n=== AN ')[0];
    assert.match(passage, /lạc của nằm nghiêng/);
    assert.doesNotMatch(passage, /lạc của xúc chạm/);
  }
});

test('AN 10.77 và 10.79 sửa necayiko và āghātaṃ bandhati', () => {
  const kaka = an10.split('=== AN 10.77.')[1].split('\n=== AN ')[0];
  assert.match(kaka, /ưa tích trữ/);
  assert.doesNotMatch(kaka, /sống nhờ đồ thừa/);
  const aghata = an10.split('=== AN 10.79.')[1].split('\n=== AN ')[0];
  assert.match(aghata, /khởi lên hiềm hận/);
  assert.doesNotMatch(aghata, /cột hiềm hận/);
});

test('AN 8.10, 8.14 và 8.64 sửa paraputta, lời lấp lửng và santiṭṭhāmi', () => {
  const an810 = an8.split('=== AN 8.10.')[1].split('\n=== AN ')[0];
  assert.match(an810, /kẻ ngoài cuộc/);
  assert.doesNotMatch(an810, /kẻ con nhà người/);
  const an814 = an8.split('=== AN 8.14.')[1].split('\n=== AN ')[0];
  assert.match(an814, /Tôi không phạm, nhưng cũng không phải không phạm/);
  assert.doesNotMatch(an814, /Tôi không phạm, tôi không phạm/);
  const an864 = an8.split('=== AN 8.64.')[1].split('\n=== AN ')[0];
  assert.match(an864, /đứng cùng, nói chuyện, thảo luận/);
  assert.doesNotMatch(an864, /đứng lại, nói chuyện, thảo luận/);
});
