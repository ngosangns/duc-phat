import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const text = readFileSync(new URL('../../kinh/ban-dich-doc-lap-tu-pali-goc/tuong-ung-bo-samyuttanikaya/salayatanavagga-pham-sau-xu.typ', import.meta.url), 'utf8');

test('SN 40.1–9: Mục-kiền-liên kể với các hiền giả bằng ngôi tôi', () => {
  for (let n = 1; n <= 9; n++) {
    const start = text.indexOf(`==== Kinh 40.${n}.`);
    const end = text.indexOf(`==== Kinh 40.${n + 1}.`, start + 1);
    assert.ok(start >= 0 && end > start, `missing SN 40.${n}`);
    const passage = text.slice(start, end);
    assert.match(passage, /\b(?:tôi|Tôi)\b/u);
    assert.doesNotMatch(passage, /\b(?:con|Con)\b/u);
  }
});
