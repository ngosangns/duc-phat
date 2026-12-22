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
  for (const bad of ['Sàvavatthì', 'Jetavanna', 'Jetanava', 'Tỷ- kheo', 'Sa- môn', 'Tỷ kheo', 'Tỳ kheo', 'A- la-hán', 'Tỷ-kheo-Ni', 'Chánh Ðẳng Chánh Giác']) {
    assert.ok(!chapter8.includes(bad), bad);
  }
  assert.match(chapter8, /Sàvatthi/);
  assert.match(chapter8, /Tỷ-kheo-ni/);
});
