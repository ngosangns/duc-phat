import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const first = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/trung-bo-majjhimanikaya/mulapannasa-50-kinh-dau.typ', import.meta.url), 'utf8');
const last = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/trung-bo-majjhimanikaya/uparipannasa-50-kinh-cuoi.typ', import.meta.url), 'utf8');

function section(text, startHeading, nextHeading) {
  const start = text.indexOf(startHeading);
  assert.ok(start >= 0, `missing ${startHeading}`);
  const end = text.indexOf(nextHeading, start + startHeading.length);
  assert.ok(end > start, `missing ${nextHeading}`);
  return text.slice(start, end).replace(/\s+/g, ' ');
}

test('MN 9: bổ sung câu hỏi khổ và già chết ở các đoạn lặp', () => {
  const s = section(first, '=== 9. KINH CHÁNH TRI KIẾN', '=== 10. ĐẠI KINH NIỆM XỨ');
  const dukkha = s.match(/Chư Hiền giả, thế nào là khổ, thế nào là khổ tập khởi, thế nào là khổ diệt, thế nào là con đường đưa đến khổ diệt\?/gu) ?? [];
  const jaramarana = s.match(/Chư Hiền giả, thế nào là già chết, thế nào là già chết tập khởi, thế nào là già chết diệt, thế nào là con đường đưa đến già chết diệt\?/gu) ?? [];
  assert.equal(dukkha.length, 1);
  assert.equal(jaramarana.length, 1);
  assert.match(s, /con đường đưa đến khổ diệt\? Sanh là khổ/u);
  assert.match(s, /con đường đưa đến già chết diệt\? Đối với các loài hữu tình/u);
});

test('MN 18: Yatonidānaṃ là câu kể, không phải câu hỏi', () => {
  const s = section(first, '=== 18. KINH MẬT HOÀN', '=== 19. KINH HAI LOẠI TẦM');
  assert.doesNotMatch(s, /duyên nào các tưởng hý luận chi phối tràn đến người ấy\?/u);
  const statements = s.match(/do bất cứ duyên nào các tưởng hý luận chi phối tràn đến người ấy\./giu) ?? [];
  assert.equal(statements.length, 6);
});

test('MN 28: tālavaṇṭa là quạt làm từ lá thốt nốt', () => {
  const s = section(first, '=== 28. ĐẠI KINH VÍ DỤ DẤU CHÂN VOI', '=== 29. ĐẠI KINH VÍ DỤ LÕI CÂY');
  assert.match(s, /bằng quạt làm từ lá thốt nốt và bằng quạt/u);
  assert.doesNotMatch(s, /bằng quạt lá thốt nốt/u);
});

test('MN 125–126: seyyathāpi bhagavantaṃ là như Thế Tôn', () => {
  const s125 = section(last, '=== 125. KINH ĐẤT ĐƯỢC HUẤN LUYỆN', '=== 126. KINH PHÙ-DI');
  const s126 = section(last, '=== 126. KINH PHÙ-DI', '=== 127. KINH A-NA-LUẬT-ĐÀ');
  for (const [label, s] of [['MN 125', s125], ['MN 126', s126]]) {
    assert.match(s, /lại khởi lên cho con đối với Hoàng tử Jayasena được, như Thế Tôn\?/u, label);
    assert.doesNotMatch(s, /trừ phi là từ Thế Tôn/u, label);
  }
});
