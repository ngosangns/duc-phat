import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const source = readFileSync(new URL("../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/catukkanipata-bon-phap.typ", import.meta.url), "utf8");
const section = (from, to) => source.split(`=== AN ${from}.`)[1].split(`=== AN ${to}.`)[0];

test("AN 4.150 describes the four essentials without adding a tree", () => {
  const passage = source.split("=== AN 4.150.")[1].split("#strong[Đây là")[0];
  assert.match(passage, /Tinh túy của giới, tinh túy của định, tinh túy của tuệ, tinh túy của giải thoát/);
  assert.doesNotMatch(passage, /lõi cây/i);
});

test("AN 4.246 calls the first lying posture a corpse, not a hungry ghost", () => {
  const passage = section("4.246", "4.247");
  assert.match(passage, /Thế nằm của xác chết/);
  assert.doesNotMatch(passage, /ngạ quỷ/);
});

test("AN 4.79 describes giving what was requested", () => {
  const passage = section("4.79", "4.80");
  assert.match(passage, /điều đã được thỉnh cầu/);
  assert.doesNotMatch(passage, /điều mình đã thỉnh/);
});

test("AN 4.245 keeps the unblemished training formula", () => {
  const passage = section("4.245", "4.246");
  assert.match(passage, /không bể, không thủng, không đốm, không vết/);
  assert.doesNotMatch(passage, /không lẫn lộn/);
});

test("AN 4.26 describes the wise monk with a proper adjective", () => {
  const passage = section("4.26", "4.27");
  assert.match(passage, /không tâng bốc, có trí tuệ, không cứng cỏi/);
  assert.doesNotMatch(passage, /không tâng bốc, trí tuệ/);
});
