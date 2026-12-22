import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const text = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/tuong-ung-bo-samyuttanikaya/khandhavagga-pham-uan.typ', import.meta.url), 'utf8');

function section(startHeading, nextHeading) {
  const start = text.indexOf(startHeading);
  assert.ok(start >= 0, `missing ${startHeading}`);
  const end = text.indexOf(nextHeading, start + startHeading.length);
  assert.ok(end > start, `missing ${nextHeading}`);
  return text.slice(start, end);
}

test('SN 22.3–4, 22.45, 22.53–55 dùng sắc giới/thọ giới/tưởng giới/hành giới/thức giới', () => {
  assert.doesNotMatch(text, /giới (?:sắc|thọ|tưởng|hành|thức)/u);
  for (const term of ['sắc giới', 'thọ giới', 'tưởng giới', 'hành giới', 'thức giới']) {
    assert.match(text, new RegExp(term, 'u'));
  }
  const s3 = section('==== Kinh 22.3.', '==== Kinh 22.4.').replace(/\s+/g, ' ');
  assert.match(s3, /sắc giới là nơi trú ẩn của thức/iu);
  assert.match(s3, /thọ giới là nơi trú ẩn của thức/iu);
});

test('SN 31.23–112: tổng 112 kinh tính chung cả tương ưng', () => {
  const s = section('#strong[Nhóm kinh 31.23–112', '#strong[(Tương Ưng Càn-thát-bà');
  const flat = s.replace(/\s+/g, ' ');
  assert.match(flat, /tính chung cả tương ưng này, có một trăm mười hai bài kinh/u);
});
