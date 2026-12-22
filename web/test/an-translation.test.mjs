import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("AN 4.150 describes the four essentials without adding a tree", () => {
  const source = readFileSync(new URL("../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/catukkanipata-bon-phap.typ", import.meta.url), "utf8");
  const passage = source.split("=== AN 4.150.")[1].split("#strong[Đây là")[0];
  assert.match(passage, /Tinh túy của giới, tinh túy của định, tinh túy của tuệ, tinh túy của giải thoát/);
  assert.doesNotMatch(passage, /lõi cây/i);
});
