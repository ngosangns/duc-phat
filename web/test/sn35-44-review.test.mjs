import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const text = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/tuong-ung-bo-samyuttanikaya/salayatanavagga-pham-sau-xu.typ', import.meta.url), 'utf8');

function section(startHeading, nextHeading) {
  const start = text.indexOf(startHeading);
  assert.ok(start >= 0, `missing ${startHeading}`);
  const end = text.indexOf(nextHeading, start + startHeading.length);
  assert.ok(end > start, `missing ${nextHeading}`);
  return text.slice(start, end);
}

test('SN 35.87: upavajjakulāni là gia đình thường lui tới', () => {
  const s = section('==== Kinh 35.87.', '==== Kinh 35.88.');
  assert.match(s, /thường lui tới của Tôn giả Channa/u);
  assert.doesNotMatch(s, /gây phiền hà/u);
});

test('SN 35.244: hai hay ba giọt nước', () => {
  const s = section('==== Kinh 35.244.', '==== Kinh 35.245.');
  assert.match(s, /hai hay ba giọt nước/u);
  assert.doesNotMatch(s, /vài giọt nước/u);
});

test('SN 35.248: byābhaṅgi là cây đập lúa', () => {
  const s = section('==== Kinh 35.248.', '#strong[Phẩm Rắn Độc');
  assert.match(s, /cây đập lúa/u);
  assert.doesNotMatch(s, /đòn gánh/u);
});

test('SN 36.15–18, 36.26: tuần tự đoạn diệt, lắng dịu, an tịnh', () => {
  const s15 = section('==== Kinh 36.15.', '==== Kinh 36.16.');
  const s16 = section('==== Kinh 36.16.', '==== Kinh 36.17.');
  const s17 = section('==== Kinh 36.17.', '==== Kinh 36.18.');
  const s18 = section('==== Kinh 36.18.', '==== Kinh 36.19.');
  const s26 = section('==== Kinh 36.26.', '==== Kinh 36.27.');
  assert.match(s15, /sự an tịnh/u);
  assert.match(s16, /sự an tịnh/u);
  assert.match(s17, /sáu sự an\s+tịnh/u);
  assert.match(s18, /sáu sự an\s+tịnh/u);
  assert.match(s26, /Ái là con đường đưa đến sự tập khởi cảm\s+thọ/u);
});

test('Sakka là Đế Thích; dòng họ là Sakya; không lặp Ni-kiền-tử', () => {
  assert.doesNotMatch(text, /Thiên chủ Thích-ca \(Sakka\)/u);
  assert.doesNotMatch(text, /dòng họ Sakka/u);
  assert.match(text, /Thiên chủ Đế Thích \(Sakka\)/u);
  assert.match(text, /dòng họ Thích-ca \(Sakya\)/u);
  assert.doesNotMatch(text, /Ni-kiền-tử Ni-kiền-tử/u);
  assert.doesNotMatch(text, /Ma- ha/u);
});

test('SN 42.7: ẩn dụ ba bình nước', () => {
  const s = section('==== Kinh 42.7.', '==== Kinh 42.8.');
  assert.match(s, /không nứt, không rò nước/u);
  assert.match(s, /không nứt nhưng rò nước/u);
  assert.match(s, /nứt và rò nước/u);
  assert.doesNotMatch(s, /không thể mang đi cũng không thể lấy lại/u);
  assert.doesNotMatch(s, /mặn chua/u);
});

test('SN 42.12: mười loại người hưởng thụ dục lạc và nijjarā', () => {
  const s = section('==== Kinh 42.12.', '==== Kinh 42.13.');
  assert.match(s, /mười loại người hưởng thụ/u);
  assert.match(s, /được khen trên hai phương diện và bị chê/u);
  assert.match(s, /sự mài mòn \(nijjarā\)/u);
  assert.doesNotMatch(s, /ba loại người hưởng thụ/u);
  assert.doesNotMatch(s, /cấu uế/u);
});

test('SN 42.13: lời Vacchagotta về ảo thuật', () => {
  const s = section('==== Kinh 42.13.', '== Tương ưng 43.');
  assert.match(s, /không tin những/u);
  assert.match(s, /Đúng vậy, bạch Thế Tôn! Đúng vậy, bạch Thiện Thệ!/u);
  assert.match(s, /sống vui thú với nữ sắc như một vị vua/u);
  assert.doesNotMatch(s, /Chính Thế Tôn cũng như vậy/u);
});

test('SN 43.13: nhóm kinh 43.14–43.43', () => {
  assert.match(text, /Nhóm kinh 43\.14–43\.43/u);
});

test('SN 44.2, 44.9: bậc thượng nhân, tối thượng nhân', () => {
  const s2 = section('==== Kinh 44.2.', '==== Kinh 44.3.');
  const s9 = section('==== Kinh 44.9.', '==== Kinh 44.10.');
  assert.match(s2, /bậc thượng nhân, tối thượng nhân/u);
  assert.match(s9, /bậc thượng nhân, tối thượng nhân/u);
  assert.doesNotMatch(s2, /bậc thượng nhân tối thượng/u);
  assert.doesNotMatch(s9, /hạng người thượng thủ/u);
});

test('SN 44.6: Sāriputta là người hỏi', () => {
  const s = section('==== Kinh 44.6.', '==== Kinh 44.7.');
  assert.match(s, /còn cách giải thích nào khác nữa không, này hiền giả\?"/u);
  assert.doesNotMatch(s, /còn cách giải thích nào khác nữa không, này hiền giả Sāriputta\?"/u);
});

test('SN 44.8: câu hỏi về thế gian và Như Lai', () => {
  const s = section('==== Kinh 44.8.', '==== Kinh 44.9.');
  assert.match(s, /về thế gian và về Như Lai sau khi chết/u);
});

test('SN 44.11: Sabhiya Kaccāna, không thêm Mahā', () => {
  const s = section('==== Kinh 44.11.', '#strong[(Tương Ưng Không Xác Định');
  assert.match(s, /Tôn giả Sabhiya Ca-chiên-diên/u);
  assert.doesNotMatch(s, /Sabhiya Ma- ha/u);
});
