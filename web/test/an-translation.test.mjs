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

test("AN 4.12 and 4.15 put the downward direction below, not behind", () => {
  for (const [from, to] of [["4.12", "4.13"], ["4.15", "4.16"]]) {
    const passage = section(from, to);
    assert.match(passage, /Trên, ngang, phía dưới, \\/);
    assert.doesNotMatch(passage, /phía sau/);
  }
});

test("AN 4.21 says lack of respect and obedience brings suffering", () => {
  const passage = section("4.21", "4.22");
  assert.match(passage, /không kính trọng, không vâng lời thì khổ/);
  assert.doesNotMatch(passage, /không thuận theo thì khổ/);
});

test("AN 4.31 describes a four-wheeled carriage", () => {
  const passage = section("4.31", "4.32");
  assert.match(passage, /cỗ xe bốn bánh của chư thiên và loài người vận hành/);
  assert.doesNotMatch(passage, /bánh xe bốn phía/);
});

test("AN 4.37 food reflection sustains practice instead of promising longevity", () => {
  const passage = section("4.37", "4.38");
  assert.match(passage, /nhờ đó ta sẽ được duy trì, không lỗi lầm, sống thoải mái/);
  assert.doesNotMatch(passage, /sẽ được sống lâu/);
});

test("AN 4.40 includes offerings to ancestral spirits", () => {
  const passage = section("4.40", "4.41");
  assert.match(passage, /lễ cúng hương linh/);
  assert.doesNotMatch(passage, /trong đức tin/);
});

test("AN 4.85 names the Caṇḍāla family and a one-eyed person", () => {
  const passage = section("4.85", "4.86");
  assert.match(passage, /gia đình Chiên-đà-la/);
  assert.match(passage, /hoặc chột, hoặc cụt tay/);
  assert.doesNotMatch(passage, /caṇḍāla|hoặc mù/);
});

test("AN 4.178 swamp breaks its bank, not its mud", () => {
  const passage = section("4.178", "4.179");
  assert.match(passage, /vũng lầy ấy vỡ bờ/);
  assert.doesNotMatch(passage, /vỡ bùn/);
});
