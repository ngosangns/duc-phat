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

const pali9 = readFileSync(new URL('../../kinh/tam-tang-pali-goc/tang-chi-bo-anguttaranikaya/navakanipata-chin-phap.typ', import.meta.url), 'utf8');
const pali10 = readFileSync(new URL('../../kinh/tam-tang-pali-goc/tang-chi-bo-anguttaranikaya/dasakanipata-muoi-phap.typ', import.meta.url), 'utf8');

test('Pali AN 9.13 giữ đúng thứ tự câu hỏi đời sau và hiện tại', () => {
  const passage = pali9.split('=== 3. Koṭṭhikasuttaṃ')[1].split('\n=== ')[0];
  assert.match(passage, /Kiṃ panāvuso, sāriputta, ‘yaṃ kammaṃ samparāyavedanīyaṃ, taṃ me\s+kammaṃ diṭṭhadhammavedanīyaṃ/);
  assert.equal((passage.match(/Kiṃ nu kho, āvuso sāriputta, ‘yaṃ kammaṃ sukhavedanīyaṃ/g) || []).length, 1);
});

test('Pali AN 10 sửa các lỗi chép công thức và số từ', () => {
  assert.match(pali10, /ākiñcaññāyatane/);
  assert.doesNotMatch(pali10, /ākiñcaññāyattane/);
  assert.doesNotMatch(pali10, /yathā pajānato doso hoti/);
  assert.match(pali10, /ayampi dhammo sāraṇīyo piyakaraṇo garukaraṇo/);
  assert.match(pali10, /Bhavataṇhampāhaṃ, bhikkhave, sāhāraṃ vadāmi/);
  assert.doesNotMatch(pali10, /Bhavataṇhāmpāhaṃ/);
  assert.doesNotMatch(pali10, /[Mm]uṭṭhasaccaṃ/);
  assert.match(pali10, /Muṭṭhassaccaṃ/);
  assert.match(pali10, /satisampajaññena/);
  assert.match(pali10, /tathā paṭipajjitabba'nti/);
  assert.doesNotMatch(pali10, /tathā paṭijjitabba'nti/);
  assert.doesNotMatch(pali10, /sammāvācā pahoti, sammākammanto pahoti/);
  assert.match(pali10, /sammāvācā pahoti, sammāvācassa sammākammanto pahoti/);
  assert.match(pali10, /pisuṇavācā hoti/);
  assert.doesNotMatch(pali10, /pisuṇāvācā hoti/);
});

test('Pali AN 10.168 không chèn câu hỏi lặp giữa danh sách', () => {
  const passage = pali10.split('=== 2. Ariyapaccorohaṇīsuttaṃ')[1].split('\n=== ')[0];
  assert.equal((passage.match(/Katamā ca, bhikkhave, ariyā paccorohaṇī/g) || []).length, 1);
  assert.match(passage, /Byāpādassa kho pāpako vipāko…pe… byāpādā paccorohati\.\n\n… ‘Micchādiṭṭhiyā kho pāpako vipāko/);
});

test('AN 9.35, 10.24, 10.116 và 10.217 sửa lỗi nghĩa và lặp từ', () => {
  const an935 = an9.split('=== AN 9.35.')[1].split('\n=== AN ')[0];
  assert.match(an935, /sinh vào thiện thú, thiên giới/);
  assert.doesNotMatch(an935, /cõi đời này/);
  const an1024 = an10.split('=== AN 10.24.')[1].split('\n=== AN ')[0];
  assert.match(an1024, /tiền bạc, lúa gạo, bạc hay vàng/);
  assert.doesNotMatch(an1024, /vàng bạc, lúa gạo/);
  const an10116 = an10.split('=== AN 10.116.')[1].split('\n=== AN ')[0];
  assert.match(an10116, /khi bị đánh bại biết rằng mình đã bị đánh bại/);
  assert.doesNotMatch(an10116, /bởi chúng tôi/);
  const an10217 = an10.split('=== AN 10.217.')[1].split('\n=== AN ')[0];
  assert.match(an10217, /viên ngọc không sai lệch/);
  assert.doesNotMatch(an10217, /viên ngọc tròn/);
});

test('AN 9.20 và peyyāla AN 10.156–166, 10.199–210 dịch đúng kính trọng và vâng lời', () => {
  const an920 = an9.split('=== AN 9.20.')[1].split('\n=== AN ')[0];
  assert.match(an920, /cơm tấm với cháo chua/);
  assert.doesNotMatch(an920, /nước tương/);
  for (const heading of ['AN 10.156–10.166', 'AN 10.199–10.210']) {
    const passage = an10.split(`=== ${heading}`)[1].split('\n=== ')[0];
    assert.match(passage, /không kính trọng, kính trọng/);
    assert.doesNotMatch(passage, /không đáng kính, đáng kính/);
    assert.match(passage, /không vâng lời, vâng lời/);
    assert.doesNotMatch(passage, /không thuận theo, thuận theo/);
  }
});

const an5 = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/pancakanipata-nam-phap.typ', import.meta.url), 'utf8');
const an6 = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/chakkanipata-sau-phap.typ', import.meta.url), 'utf8');
const an7 = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/sattakanipata-bay-phap.typ', import.meta.url), 'utf8');

test('AN 9.17 dịch manāpena là niềm nở', () => {
  const passage = an9.split('=== AN 9.17.')[1].split('\n=== AN ')[0];
  assert.match(passage, /Không niềm nở đứng dậy đón, không niềm nở chào hỏi, không niềm nở mời chỗ ngồi/);
  assert.match(passage, /Niềm nở đứng dậy đón, niềm nở chào hỏi, niềm nở mời chỗ ngồi/);
  assert.doesNotMatch(passage, /một cách dễ chịu/);
});

test('AN 9.7 dịch chandāgati là thiên lệch vì tham muốn', () => {
  const passage = an9.split('=== AN 9.7.')[1].split('\n=== AN ')[0];
  assert.match(passage, /không thể thiên lệch vì tham muốn/);
  assert.match(passage, /không thể thiên lệch vì sân/);
  assert.match(passage, /không thể thiên lệch vì si/);
  assert.match(passage, /không thể thiên lệch vì sợ hãi/);
  assert.doesNotMatch(passage, /hành động vì tham ái/);
});

test('AN 7.21–7.23 dịch sannipātabahulā là nhiều buổi tụ họp', () => {
  for (const s of ['7.21', '7.22', '7.23']) {
    const passage = an7.split(`=== AN ${s}.`)[1].split('\n=== AN ')[0];
    assert.match(passage, /nhiều buổi tụ họp/);
    assert.doesNotMatch(passage, /tụ họp đông đảo/);
  }
});

test('AN 6.41 dịch asubhadhātu là xấu, không phải bất tịnh', () => {
  const passage = an6.split('=== AN 6.41.')[1].split('\n=== AN ')[0];
  assert.match(passage, /có thể quyết định là đẹp; có thể quyết định là xấu/);
  assert.match(passage, /có giới xấu, nương giới xấu ấy/);
  assert.doesNotMatch(passage, /bất tịnh/);
});

test('AN 5.125 và 5.126 dịch apariṇatabhojī là chưa tiêu hóa', () => {
  for (const s of ['5.125', '5.126']) {
    const passage = an5.split(`=== AN ${s}.`)[1].split('\n=== AN ')[0];
    assert.match(passage, /ăn khi chưa tiêu hóa/);
    assert.match(passage, /ăn khi đã tiêu hóa/);
    assert.doesNotMatch(passage, /ăn khi chưa tiêu[;.]/);
    assert.doesNotMatch(passage, /ăn khi đã tiêu[;.]/);
  }
});

test('AN 5.139 dịch vimānito là thiếu phần cỏ nước, không phải bỏ đói', () => {
  const passage = an5.split('=== AN 5.139.')[1].split('\n=== AN ')[0];
  assert.match(passage, /bị thiếu một, hai, ba, bốn hay năm phần cỏ nước/);
  assert.match(passage, /bị thiếu một, hai, ba, bốn hay năm phần cỏ nước, hay bị tên bắn trúng/);
  assert.doesNotMatch(passage, /bị bỏ đói|đói khát/);
});
