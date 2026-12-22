import assert from "node:assert/strict";
import { test } from "node:test";
import { anInnerHeadings, auditAn, auditAnLinks, collectAn } from "../scripts/audit-toc.mjs";

function catalog(titles) {
  return { collections: ["pali", "vn", "new"].map((id) => ({ id, volumes: [{ id: "an", children: [{ id: id === "vn" ? "chapter" : "ekakanipata", title: "One", children: [{ title: "Vagga", children: (id === "new" ? titles : ["1. Text"]).map((title, i) => ({ title, route: `${id}/an/one/v/${i}`, path: `${id}/${i}` })) }] }] }] })) };
}

test("AN inventory keeps chapter-qualified numbers and ranges", () => {
  const result = collectAn(catalog(["AN 1.1. First", "AN 1.2–1.10 (group)"]));
  assert.deepEqual(result.new.map(({ chapter, start, end }) => [chapter, start, end]), [[1, 1, 1], [1, 2, 10]]);
  assert.equal(result.pali[0].start, null);
  assert.equal(result.vn[0].start, null);
});

test("AN audit reports overlaps and wrong chapter labels", () => {
  const { issues } = auditAn(catalog(["AN 1.1–1.3", "AN 1.3", "AN 2.4"]));
  assert.ok(issues.some((i) => i.kind === "overlap-or-order"));
  assert.ok(issues.some((i) => i.kind === "chapter"));
});

test("AN 7 tail uses SuttaCentral numbers after the abbreviated āhuneyya group", async () => {
  const { readFileSync } = await import("node:fs");
  const catalog = JSON.parse(readFileSync(new URL("../dist/data/catalog.json", import.meta.url), "utf8"));
  const items = collectAn(catalog).new.filter((item) => item.chapter === 7);
  for (const [start, end] of [[96, 614], [615, 615], [616, 616], [617, 617], [618, 644], [645, 1124]]) {
    assert.ok(items.some((item) => item.start === start && item.end === end), `AN 7.${start}–${end}`);
  }
});

test("AN 6, 8, 9 and 11 corrected references remain in the catalog", async () => {
  const { readFileSync } = await import("node:fs");
  const catalog = JSON.parse(readFileSync(new URL("../dist/data/catalog.json", import.meta.url), "utf8"));
  const items = collectAn(catalog).new;
  for (const [chapter, start, end] of [[6, 140, 140], [6, 141, 141], [6, 142, 142], [8, 91, 117], [8, 118, 118], [8, 119, 119], [8, 120, 120], [8, 121, 147], [8, 148, 627], [9, 82, 82], [9, 83, 83], [9, 92, 92], [9, 93, 93], [9, 94, 94], [11, 982, 982], [11, 983, 991], [11, 992, 1151]]) {
    assert.ok(items.some((item) => item.chapter === chapter && item.start === start && item.end === end), `AN ${chapter}.${start}–${end}`);
  }
});

test("AN 4 final discourses retain their verified numbering", async () => {
  const { readFileSync } = await import("node:fs");
  const catalog = JSON.parse(readFileSync(new URL("../dist/data/catalog.json", import.meta.url), "utf8"));
  const items = collectAn(catalog).new.filter((item) => item.chapter === 4);
  assert.ok(!items.some((item) => item.start === 106 && item.end === 106), "AN 4.106 is absent in the source edition");
  for (const [number, name] of [[107, "Mūsika"], [200, "Pema"], [201, "Sikkhāpada"], [249, "Bahukāra"], [250, "Paṭhamavohāra"], [253, "Catutthavohāra"], [264, "Pāṇātipātī"], [273, "Micchādiṭṭhi"], [274, "Satipaṭṭhāna"], [275, "Sammappadhāna"], [276, "Iddhipāda"]]) {
    assert.ok(items.some((item) => item.start === number && item.title.includes(name)), `AN 4.${number} ${name}`);
  }
});


test("AN links flag a cross-chapter hreflang without equating same-chapter pages", async () => {
  const { mkdtempSync, mkdirSync, writeFileSync, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const dir = mkdtempSync(join(tmpdir(), "an-links-"));
  try {
    mkdirSync(join(dir, "new/an/a"), { recursive: true });
    mkdirSync(join(dir, "pali/an/b"), { recursive: true });
    writeFileSync(join(dir, "new/an/a/1.html"), '<link rel="alternate" hreflang="pi" href="https://phat.gnas.dev/pali/an/b/2">');
    writeFileSync(join(dir, "pali/an/b/2.html"), "");
    const eds = { new: [{ route: "new/an/a/1", chapter: 1 }], pali: [{ route: "pali/an/b/2", chapter: 2 }], vn: [] };
    assert.deepEqual(auditAnLinks(eds, dir).map((issue) => issue.kind), ["hreflang-chapter"]);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("AN 5 final discourses use the verified numbers and omit duplicated summaries", async () => {
  const { readFileSync } = await import("node:fs");
  const catalog = JSON.parse(readFileSync(new URL("../dist/data/catalog.json", import.meta.url), "utf8"));
  const items = collectAn(catalog).new.filter((item) => item.chapter === 5);
  for (const number of [264, 272, 286, 293, 303, 304, 305, 306, 307]) {
    assert.ok(items.some((item) => item.start === number && item.end === number), `AN 5.${number}`);
  }
  for (const [start, end] of [[7, 13], [15, 21], [2, 14], [2, 7], [9, 17]]) {
    assert.ok(!items.some((item) => item.start === start && item.end === end), `duplicate AN 5.${start}–${end}`);
  }
});

test("AN 10 Jāṇussoṇi chapter starts at 167", async () => {
  const { readFileSync } = await import("node:fs");
  const catalog = JSON.parse(readFileSync(new URL("../dist/data/catalog.json", import.meta.url), "utf8"));
  const items = collectAn(catalog).new.filter((item) => item.chapter === 10);
  for (const [n, name] of [[167, "Brāhmaṇapaccorohaṇī"], [168, "Ariyapaccorohaṇī"], [198, "Sacchikātabba"]])
    assert.ok(items.some((item) => item.start === n && item.title.includes(name)), `AN 10.${n}`);
  assert.ok(!items.some((item) => item.start === 2 && item.end === 12));
  for (const [start, end] of [[199, 210], [211, 211], [220, 220], [221, 221], [224, 224], [237, 237], [239, 239]])
    assert.ok(items.some((item) => item.start === start && item.end === end), `AN 10.${start}–${end}`);
});


test("AN inventory finds sutta headings inside a grouped page", () => {
  assert.deepEqual(anInnerHeadings('<h1>Vagga</h1><h4 id="loc-1">AN 2.11</h4><h4>AN 2.12–2.20</h4>'), ["AN 2.11", "AN 2.12–2.20"]);
});

test("AN 4 source keeps the SuttaCentral sequence after the empty AN 4.106", async () => {
  const { readFileSync } = await import("node:fs");
  const text = readFileSync(new URL("../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/catukkanipata-bon-phap.typ", import.meta.url), "utf8");
  const actual = [...text.matchAll(/^=== AN 4\.(\d+)\./gm)].map((m) => Number(m[1])).filter((n) => n >= 107 && n <= 276);
  assert.deepEqual(actual, Array.from({ length: 170 }, (_, i) => i + 107));
});

test("AN new branch covers the SuttaCentral canon and uses its vagga structure", async () => {
  const { readFileSync } = await import("node:fs");
  const catalog = JSON.parse(readFileSync(new URL("../dist/data/catalog.json", import.meta.url), "utf8"));
  const canon = JSON.parse(readFileSync(new URL("../audit/canon-an.json", import.meta.url), "utf8"));
  const { issues } = auditAn(catalog, () => "", canon);
  const toc = issues.filter((i) => i.kind !== "edition-missing");
  assert.deepEqual(toc, []);
});

test("AN 1 Pali has the 31 SuttaCentral vaggas after the Etadagga fix", async () => {
  const { readFileSync } = await import("node:fs");
  const catalog = JSON.parse(readFileSync(new URL("../dist/data/catalog.json", import.meta.url), "utf8"));
  const canon = JSON.parse(readFileSync(new URL("../audit/canon-an.json", import.meta.url), "utf8"));
  const { issues } = auditAn(catalog, () => "", canon);
  assert.deepEqual(issues.filter((i) => i.ed === "pali"), []);
});

test("AN 1, 2 and 3 use SuttaCentral vagga and unit ranges", async () => {
  const { readFileSync } = await import("node:fs");
  const catalog = JSON.parse(readFileSync(new URL("../dist/data/catalog.json", import.meta.url), "utf8"));
  const items = collectAn(catalog).new;
  for (const [chapter, start, end] of [[1, 297, 305], [1, 378, 393], [1, 394, 394], [1, 616, 616], [2, 20, 20], [2, 230, 279], [3, 47, 47], [3, 62, 62], [3, 156, 162], [3, 163, 182], [3, 183, 352], [11, 502, 981]]) {
    assert.ok(items.some((item) => item.chapter === chapter && item.start === start && item.end === end), `AN ${chapter}.${start}–${end}`);
  }
});

test("AN 1 and 2 reviewed passages keep corrected wording", async () => {
  const { readFileSync } = await import("node:fs");
  const one = readFileSync(new URL("../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/ekakanipata-mot-phap.typ", import.meta.url), "utf8");
  const two = readFileSync(new URL("../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/dukanipata-hai-phap.typ", import.meta.url), "utf8");
  assert.ok(one.includes("như tướng đẹp"));
  assert.ok(one.includes("như tướng bất tịnh"));
  assert.ok(one.includes("yếu tố phát khởi, yếu tố ra sức"));
  assert.ok(one.includes("chỉ hướng tâm đến cái đẹp — đó là giải thoát thứ ba"));
  assert.ok(one.includes("Diệt thọ tưởng định — đó là giải thoát thứ tám"));
  assert.ok(one.includes("hư không biến xứ"));
  assert.ok(one.includes("Sūra Ambaṭṭha"));
  assert.ok(one.includes("lòng tin do truyền khẩu"));
  assert.ok(one.includes("vị của ý nghĩa"));
  assert.ok(two.includes("loài cừu"));
  assert.ok(two.includes("sống chung với người xấu"));
  assert.ok(two.includes("sống chung với người tốt"));
  assert.ok(two.includes("bằng lời hoa mỹ, không phải bằng cách chất vấn"));
  assert.ok(two.includes("Không biết hổ thẹn, và không biết sợ hãi tội lỗi"));
  assert.ok(two.includes("Thành tựu về tài vật, và thành tựu về Pháp"));
  assert.ok(two.includes("bên bờ hồ Ca-đa-ma-đa-ha"));
  assert.ok(!two.includes("Ma- ha"));
});

test("AN 3-10 reviewed passages keep corrected wording", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const three = read("tikanipata-ba-phap.typ");
  const four = read("catukkanipata-bon-phap.typ");
  const six = read("chakkanipata-sau-phap.typ");
  const seven = read("sattakanipata-bay-phap.typ");
  const nine = read("navakanipata-chin-phap.typ");
  const ten = read("dasakanipata-muoi-phap.typ");
  assert.ok(three.includes("đã chiến thắng trận chiến, đánh bại kẻ thù"));
  assert.ok(!three.includes("đã làm lễ quán đảnh chiến thắng"));
  assert.ok(three.includes("khi không có vua"));
  assert.ok(!three.includes("không có ai làm chuẩn mực"));
  assert.ok(three.includes("chưa làm chỗ nương cho kẻ sợ hãi"));
  assert.ok(three.includes("hãy hướng tâm đến giới bất tử"));
  assert.ok(three.includes("Nigaṇṭha Ni-kiền-tử (Nāṭaputta)"));
  assert.ok(!three.includes("Ni kiền tử (Nigaṇṭha) Ni-kiền-tử"));
  assert.ok(three.includes("không giải thoát khỏi các lậu hoặc nhờ không chấp thủ"));
  assert.ok(three.includes("ta cũng sẽ do đoạn tận các lậu hoặc, tự mình chứng ngộ"));
  assert.ok(!three.includes("ta cũng sẽ..."));
  assert.ok(four.includes("tạo tác thân hành có tỉnh giác"));
  assert.ok(four.includes("tạo tác thân hành không có tỉnh giác"));
  assert.ok(!four.includes("với chánh tri"));
  assert.ok(six.includes("đi xem voi báu, đi xem ngựa báu, đi xem châu báu"));
  assert.ok(!six.includes("ngọc voi"));
  assert.ok(six.includes("Ma-ha Ca-chiên-diên"));
  assert.ok(!six.includes("Ma- ha"));
  assert.ok(seven.includes("bậc Trung Bát-niết-bàn"));
  assert.ok(seven.includes("bậc Sinh Bát-niết-bàn"));
  assert.ok(seven.includes("bậc Vô Hành Bát-niết-bàn"));
  assert.ok(seven.includes("bậc Hữu Hành Bát-niết-bàn"));
  assert.ok(!seven.includes("Tổn hại Niết-bàn"));
  assert.ok(nine.includes("Nigaṇṭha Ni-kiền-tử (Nāṭaputta)"));
  assert.ok(ten.includes("Ma-ha Ca-chiên-diên"));
  assert.ok(!ten.includes("Ma- ha"));
});

test("AN 4-10 reviewed passages keep corrected wording", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const four = read("catukkanipata-bon-phap.typ");
  const five = read("pancakanipata-nam-phap.typ");
  const six = read("chakkanipata-sau-phap.typ");
  const seven = read("sattakanipata-bay-phap.typ");
  const nine = read("navakanipata-chin-phap.typ");
  const ten = read("dasakanipata-muoi-phap.typ");
  const four234 = four.slice(four.indexOf("=== AN 4.234."), four.indexOf("=== AN 4.235."));
  assert.ok(four234.includes("nghiệp đen, quả đen? Ở đây, này Bà-la-môn"));
  assert.ok(!four234.includes("này các thầy"));
  assert.ok(four234.includes("— này Bà-la-môn, đây được gọi là nghiệp không đen không trắng"));
  assert.ok(five.includes("Sát-đế-lỵ, Vessa, Thủ-đà"));
  assert.ok(!five.includes("Vesya"));
  assert.ok(six.includes("tôn xưng một bậc đạo sư khác"));
  assert.ok(!six.includes("chỉ một đạo sư khác"));
  assert.ok(seven.includes("không phải không tán thán"));
  assert.ok(!seven.includes("không không tán thán"));
  assert.ok(nine.includes("bậc Trung Bát-niết-bàn"));
  assert.ok(nine.includes("bậc Sinh Bát-niết-bàn"));
  assert.ok(nine.includes("bậc Vô Hành Bát-niết-bàn"));
  assert.ok(nine.includes("bậc Hữu Hành Bát-niết-bàn"));
  assert.ok(!nine.includes("Tổn hại Bát-niết-bàn"));
  assert.ok(ten.includes("không tồn tại cũng không phải không tồn tại sau khi chết"));
  assert.ok(!ten.includes("không không tồn tại"));
});

test("AN 5 reviewed passages keep corrected wording", async () => {
  const { readFileSync } = await import("node:fs");
  const five = readFileSync(new URL("../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/pancakanipata-nam-phap.typ", import.meta.url), "utf8");
  assert.ok(five.includes("thì xúc phạm, nổi giận, sân hận, chống đối"));
  assert.ok(five.includes("thì không xúc phạm, không nổi giận, không sân hận, không chống đối"));
  assert.ok(five.includes("chiến sĩ cầm kiếm và khiên, mang theo cung và tên, xông vào trận"));
  assert.ok(!five.includes("đeo túi tên"));
  assert.ok(five.includes("xử tử, trói buộc, trục xuất, hay xử theo duyên cớ"));
  assert.ok(!five.includes("đánh đập, trói buộc"));
  assert.ok(five.includes("Người cấp y tắm: biết y tắm đã cấp và chưa cấp."));
  assert.ok(!five.includes("Người cấp y nội"));
});

test("AN 4 and 5 reviewed passages keep corrected wording", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const four = read("catukkanipata-bon-phap.typ");
  const five = read("pancakanipata-nam-phap.typ");
  const four63 = four.slice(four.indexOf("=== AN 4.63."), four.indexOf("=== AN 4.64."));
  assert.ok(four63.includes("bậc thầy thuở trước"));
  assert.ok(four63.includes("thiên thần thuở trước"));
  assert.ok(!four63.includes("đầu tiên"));
  const four121 = four.slice(four.indexOf("=== AN 4.121."), four.indexOf("=== AN 4.122."));
  assert.ok(four121.includes("Sợ tự trách, sợ người khác trách, sợ hình phạt, sợ đọa xứ"));
  assert.ok(four121.includes("thế nào là sợ đọa xứ"));
  assert.ok(!four121.includes("sợ ác thú"));
  const four131 = four.slice(four.indexOf("=== AN 4.131."), four.indexOf("=== AN 4.132."));
  assert.ok(four131.includes("Bậc Trung Bát-niết-bàn"));
  assert.ok(!four131.includes("Bậc nhập Niết-bàn giữa chừng"));
  const five143 = five.slice(five.indexOf("=== AN 5.143."), five.indexOf("=== AN 5.144."));
  assert.ok(five143.includes("câu chuyện khởi lên như vầy"));
  assert.ok(!five143.includes("câu chuyện phụ"));
});

test("AN 6 reviewed passages keep corrected wording", async () => {
  const { readFileSync } = await import("node:fs");
  const six = readFileSync(new URL("../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/chakkanipata-sau-phap.typ", import.meta.url), "utf8");
  const six55 = six.slice(six.indexOf("=== AN 6.55."), six.indexOf("=== AN 6.56."));
  assert.ok(six55.includes("chưa giải thoát khỏi các lậu hoặc nhờ không chấp thủ"));
  assert.ok(!six55.includes("lậu hoặc, không còn chấp thủ"));
  const six62 = six.slice(six.indexOf("=== AN 6.62."), six.indexOf("=== AN 6.63."));
  assert.ok(six62.includes("một người sẽ nhập Niết-bàn"));
  assert.ok(!six62.includes("một người có pháp nhập Niết-bàn"));
});

test("AN 4 and 7 anupadaya passages use instrumental phrasing", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const four = read("catukkanipata-bon-phap.typ");
  const seven = read("sattakanipata-bay-phap.typ");
  assert.ok(four.includes("giải thoát khỏi các lậu hoặc nhờ không chấp thủ"));
  assert.ok(!four.includes("lậu hoặc, không còn chấp thủ"));
  assert.ok(seven.includes("giải thoát khỏi các lậu hoặc nhờ không chấp thủ"));
  assert.ok(!seven.includes("lậu hoặc, không còn chấp thủ"));
});

test("AN 3.31 uses pubbacariya wording aligned with AN 4.63", async () => {
  const { readFileSync } = await import("node:fs");
  const three = readFileSync(new URL("../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/tikanipata-ba-phap.typ", import.meta.url), "utf8");
  const three31 = three.slice(three.indexOf("=== AN 3.31."), three.indexOf("=== AN 3.32."));
  assert.ok(three31.includes("bậc thầy thuở trước"));
  assert.ok(!three31.includes("bậc thầy đầu tiên"));
});

test("AN anupadaya verses use instrumental phrasing", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const three = read("tikanipata-ba-phap.typ");
  const five = read("pancakanipata-nam-phap.typ");
  const six = read("chakkanipata-sau-phap.typ");
  assert.ok(three.includes("nhờ không chấp thủ, đã tịch diệt"));
  assert.ok(five.includes("nhờ không chấp thủ, đã tịch diệt"));
  assert.ok(six.includes("hoàn toàn nhờ không chấp thủ"));
  assert.ok(!three.includes("pháp, không chấp thủ, đã tịch diệt"));
});

test("AN 4 and 5 musical instrument list matches Pali", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const four = read("catukkanipata-bon-phap.typ");
  const five = read("pancakanipata-nam-phap.typ");
  assert.ok(four.includes("tiếng trống, tiếng thanh la, tiếng ốc, tiếng trống nhỏ vang dội"));
  assert.ok(five.includes("tiếng trống, chập chõa, tù và, trống nhỏ vang dội"));
  assert.ok(!four.includes("tiếng reo hò"));
  assert.ok(!five.includes("tiếng reo hò"));
});

test("AN 9.20 and 9.25-9.26 keep corrected Pali terminology", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const nine = read("navakanipata-chin-phap.typ");
  assert.ok(nine.includes("tri kiến về quả sẽ đến"));
  assert.ok(!nine.includes("kiến chấp về sự đến lại"));
  assert.ok(nine.includes("tuệ khéo củng cố"));
  assert.ok(nine.includes("tâm khéo củng cố"));
  assert.ok(!nine.includes("khéo quán sát"));
  const ten = read("dasakanipata-muoi-phap.typ");
  assert.ok(ten.includes("Vị Trung Bát-niết-bàn, vị Sinh Bát-niết-bàn, vị Vô Hành Bát-niết-bàn, vị Hữu Hành Bát-niết-bàn"));
  assert.ok(!ten.includes("diệt giữa chừng"));
  assert.ok(ten.includes("nhân một Tỷ-kheo đã chết"));
  assert.ok(!ten.includes("Tỷ-kheo Kālaṅkata"));
});

test("AN 4-6 reviewed passages keep corrected Pali terminology", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const four = read("catukkanipata-bon-phap.typ");
  const five = read("pancakanipata-nam-phap.typ");
  const six = read("chakkanipata-sau-phap.typ");
  const four33 = four.slice(four.indexOf("=== AN 4.33."), four.indexOf("=== AN 4.34."));
  assert.ok(four33.includes("Đây là hữu thân, đây là tập khởi của hữu thân"));
  assert.ok(!four33.includes("thân kiến"));
  const four42 = four.slice(four.indexOf("=== AN 4.42."), four.indexOf("=== AN 4.43."));
  assert.ok(four42.includes("Nghĩa và phi nghĩa"));
  assert.ok(!four42.includes("Lợi ích và không lợi ích"));
  const four47 = four.slice(four.indexOf("=== AN 4.47."), four.indexOf("=== AN 4.48."));
  assert.ok(four47.includes("Nơi mặt trời lặn"));
  assert.ok(four47.includes("bền vững"));
  assert.ok(!four47.includes("Bậc làm ánh sáng lặn"));
  const four61 = four.slice(four.indexOf("=== AN 4.61."), four.indexOf("=== AN 4.62."));
  assert.ok(four61.includes("cùng thầy tế độ"));
  assert.ok(!four61.includes("cùng thầy tế'"));
  const five3 = five.slice(five.indexOf("=== AN 5.3."), five.indexOf("=== AN 5.4."));
  assert.ok(five3.includes("có tổn hại, có ưu phiền, có nhiệt não"));
  assert.ok(five3.includes("có thể trông đợi đọa xứ"));
  assert.ok(!five3.includes("chờ đợi ác thú"));
  const five7 = five.slice(five.indexOf("=== AN 5.7."), five.indexOf("=== AN 5.8."));
  assert.ok(five7.includes("liềm và đòn gánh"));
  assert.ok(!five7.includes("hành trang hết sức đơn sơ"));
  const five27 = five.slice(five.indexOf("=== AN 5.27."), five.indexOf("=== AN 5.28."));
  assert.ok(five27.includes("không thuộc vật chất"));
  assert.ok(!five27.includes("không còn dục vọng"));
  const five55 = five.slice(five.indexOf("=== AN 5.55."), five.indexOf("=== AN 5.56."));
  assert.ok(five55.includes("đang bị thương"));
  assert.ok(!five55.includes("đang trương lên"));
  const five61 = five.slice(five.indexOf("=== AN 5.61."), five.indexOf("=== AN 5.62."));
  assert.ok(five61.includes("tưởng quá họa"));
  assert.ok(!five61.includes("tưởng quá hoạn"));
  assert.ok(five.includes("chẳng khác nào bị quăng thẳng vào địa ngục"));
  assert.ok(!five.includes("như bị quăng vào, như vậy ở địa ngục"));
  assert.ok(six.includes("hữu thân"));
  assert.ok(!six.includes("thân kiến"));
  assert.ok(six.includes("trói buộc"));
  assert.ok(!six.includes("móc dính"));
  assert.ok(six.includes("đọa xứ là điều có thể trông đợi"));
  assert.ok(!six.includes("ác thú là điều có thể trông đợi"));
});

test("AN 4, 8 and 9 reviewed passages keep corrected saṅgaha and related wording", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const two = read("dukanipata-hai-phap.typ");
  const four = read("catukkanipata-bon-phap.typ");
  const eight = read("atthakanipata-tam-phap.typ");
  const nine = read("navakanipata-chin-phap.typ");
  const ten = read("dasakanipata-muoi-phap.typ");
  const one = read("ekakanipata-mot-phap.typ");
  assert.ok(two.includes("hai loại thu nhiếp"));
  assert.ok(!two.includes("hai loại nhiếp phục"));
  assert.ok(one.includes("vị hạng nhất về thu nhiếp hội chúng"));
  const four153 = four.slice(four.indexOf("=== AN 4.153."), four.indexOf("=== AN 4.156."));
  assert.ok(four153.includes("lực thu nhiếp"));
  assert.ok(!four153.includes("lực nhiếp phục"));
  const four187 = four.slice(four.indexOf("=== AN 4.187."), four.indexOf("=== AN 4.188."));
  assert.ok(four187.includes("còn trí tuệ hơn"));
  assert.ok(!four187.includes("vốn đã trí"));
  const four195 = four.slice(four.indexOf("=== AN 4.195."), four.indexOf("=== AN 4.196."));
  assert.ok(four195.includes("do vô minh ly tham, do minh sinh khởi"));
  assert.ok(!four195.includes("ly tham đối với vô minh"));
  const four196 = four.slice(four.indexOf("=== AN 4.196."), four.indexOf("=== AN 4.197."));
  assert.ok(four196.includes("khổ hạnh ghê tởm"));
  assert.ok(!four196.includes("khổ hạnh nhàm chán"));
  const four197 = four.slice(four.indexOf("=== AN 4.197."), four.indexOf("=== AN 4.198."));
  assert.ok(four197.includes("chống đối, bày tỏ"));
  assert.ok(!four197.includes("cố chấp, bày tỏ"));
  const four244 = four.slice(four.indexOf("=== AN 4.244."), four.indexOf("=== AN 4.245."));
  assert.ok(four244.includes("đánh trống rền rĩ"));
  assert.ok(!four244.includes("đánh trống thét gào"));
  assert.ok(four244.includes("Vì rằng người ấy mặc áo đen"));
  const eight10 = eight.slice(eight.indexOf("=== AN 8.10."), eight.indexOf("=== AN 8.11."));
  assert.ok(eight10.includes("hãy trục xuất người ấy"));
  assert.ok(!eight10.includes("hãy đãi bỏ người ấy"));
  const eight17 = eight.slice(eight.indexOf("=== AN 8.17."), eight.indexOf("=== AN 8.18."));
  assert.ok(eight17.includes("bằng hoa rừng"));
  assert.ok(!eight17.includes("bằng lễ vật"));
  const eight24 = eight.slice(eight.indexOf("=== AN 8.24."), eight.indexOf("=== AN 8.25."));
  assert.ok(eight24.includes("ông thu nhiếp hội chúng lớn này"));
  assert.ok(!eight24.includes("nhiếp phục hội chúng"));
  const eight49 = eight.slice(eight.indexOf("=== AN 8.49."), eight.indexOf("=== AN 8.50."));
  assert.ok(eight49.includes("thu nhiếp người nhà"));
  assert.ok(!eight49.includes("nhiếp phục người nhà"));
  const nine5 = nine.slice(nine.indexOf("=== AN 9.5."), nine.indexOf("=== AN 9.6."));
  assert.ok(nine5.includes("sức mạnh thu nhiếp"));
  assert.ok(!nine5.includes("sức mạnh nhiếp phục"));
  assert.ok(ten.includes("nhà lửa"));
  assert.ok(!ten.includes("nhà thờ lửa"));
});

test("AN 4-11 repeated formulas keep corrected Pali terminology", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const four = read("catukkanipata-bon-phap.typ");
  const five = read("pancakanipata-nam-phap.typ");
  const six = read("chakkanipata-sau-phap.typ");
  const seven = read("sattakanipata-bay-phap.typ");
  const eight = read("atthakanipata-tam-phap.typ");
  const nine = read("navakanipata-chin-phap.typ");
  const ten = read("dasakanipata-muoi-phap.typ");
  const eleven = read("ekadasakanipata-muoi-mot-phap.typ");
  for (const text of [four, five, six, seven, eight, nine, ten, eleven]) {
    assert.ok(text.includes("cõi dữ, đọa xứ, đọa lạc, địa ngục"));
    assert.ok(!text.includes("như bị quăng vào, phải sinh vào địa ngục"));
    assert.ok(!text.includes("như được đặt để, được sinh lên cõi trời"));
    assert.ok(!text.includes("cõi dữ, ác thú, đọa xứ, địa ngục"));
    assert.ok(!text.includes("đọa xứ, ác thú, đọa lạc"));
    assert.ok(!text.includes("đọa xứ, ác thú, địa ngục"));
  }
  for (const text of [four, five, six, ten]) {
    assert.ok(text.includes("chẳng khác nào bị quăng thẳng vào địa ngục"));
    assert.ok(text.includes("chẳng khác nào được đưa thẳng lên cõi trời"));
  }
  assert.ok(four.includes("tổn hại, nhiệt não"));
  assert.ok(five.includes("tổn hại, nhiệt não"));
  assert.ok(eight.includes("tổn hại, nhiệt não"));
  assert.ok(!four.includes("ưu não, nhiệt não"));
  assert.ok(!five.includes("ưu não, nhiệt não"));
  assert.ok(!eight.includes("bức bách, nhiệt não"));
  assert.ok(five.includes("loài bàng sinh đã đoạn tận"));
  assert.ok(ten.includes("loài bàng sinh đã tận"));
  assert.ok(eight.includes("loài bàng sinh"));
  assert.ok(!five.includes("thai sanh súc sanh"));
  assert.ok(!eight.includes("thai súc sinh"));
  assert.ok(!ten.includes("thai sanh súc sanh"));
  assert.ok(!ten.includes("cặp vải gai mới"));
  assert.ok(ten.includes("cặp vải lanh mới"));
  assert.ok(!five.includes("sinh vào thiện thú, không sinh vào ác thú"));
  assert.ok(five.includes("sinh vào thiện thú, không sinh vào đọa xứ"));
  assert.ok(!six.includes("bất cứ ác thú nào khác"));
  assert.ok(six.includes("bất cứ đọa xứ nào khác"));
  assert.ok(!seven.includes("tìm đường ác thú"));
  assert.ok(seven.includes("tìm đường đọa xứ"));
  assert.ok(seven.includes("sự nhập Niết-bàn nhờ không chấp thủ"));
  assert.ok(!seven.includes("sự nhập Niết-bàn không còn chấp thủ"));
  assert.ok(eleven.includes("không biết sự thỏa mãn"));
  assert.ok(eleven.includes("biết sự thỏa mãn"));
  assert.ok(!eleven.includes("chỗ uống"));
});

test("AN 4-11 nikamalabhi and anupada formulas match Pali and Sujato", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const four = read("catukkanipata-bon-phap.typ");
  const five = read("pancakanipata-nam-phap.typ");
  const six = read("chakkanipata-sau-phap.typ");
  const seven = read("sattakanipata-bay-phap.typ");
  const eight = read("atthakanipata-tam-phap.typ");
  const nine = read("navakanipata-chin-phap.typ");
  const ten = read("dasakanipata-muoi-phap.typ");
  assert.ok(four.includes("không bỏ sót, không trì hoãn"));
  assert.ok(!four.includes("không thiếu, không kéo dài"));
  assert.ok(five.includes("tùy ý chứng được, không khó khăn, không mệt nhọc"));
  assert.ok(five.includes("không thể tùy ý chứng được, không thể chứng được không khó khăn, không thể chứng được không mệt nhọc"));
  assert.ok(!five.includes("không phí sức"));
  assert.ok(six.includes("không thể tùy ý có được lạc xuất ly"));
  assert.ok(!six.includes("không dễ dàng, không khó nhọc"));
  assert.ok(seven.includes("tùy ý có được bốn thiền thuộc tăng thượng tâm"));
  assert.ok(seven.includes("tùy ý có được bốn loại lương thực"));
  assert.ok(!seven.includes("dễ dàng có được, không khó, không thiếu"));
  assert.ok(!seven.includes("không thiếu bốn"));
  assert.ok(eight.includes("không thể tùy ý chứng được bốn thiền"));
  assert.ok(eight.includes("tùy ý chứng được bốn thiền"));
  assert.ok(!eight.includes("không dễ dàng, không khó nhọc"));
  assert.ok(!eight.includes("dễ dàng, không khó nhọc, không mệt sức"));
  assert.ok(eight.includes("không thể tùy ý có được lạc xuất ly"));
  assert.ok(nine.includes("tùy ý có được, không khó có được, không mệt nhọc"));
  assert.ok(!nine.includes("dễ được, không khó được"));
  assert.ok(ten.includes("không thể tùy ý chứng được bốn thiền"));
  assert.ok(ten.includes("giải thoát nhờ không chấp thủ"));
  assert.ok(ten.includes("Niết-bàn nhờ không chấp thủ"));
  assert.ok(!ten.includes("không phí sức"));
});

test("AN 1, 2, 3, 5, 6, 9 and 10 root sweep fixes keep corrected wording", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const one = read("ekakanipata-mot-phap.typ");
  const two = read("dukanipata-hai-phap.typ");
  const three = read("tikanipata-ba-phap.typ");
  const five = read("pancakanipata-nam-phap.typ");
  const six = read("chakkanipata-sau-phap.typ");
  const nine = read("navakanipata-chin-phap.typ");
  const ten = read("dasakanipata-muoi-phap.typ");
  assert.ok(one.includes("chẳng khác nào bị quăng thẳng vào địa ngục"));
  assert.ok(one.includes("chẳng khác nào được đưa thẳng lên cõi trời"));
  assert.ok(one.includes("Niết-bàn nhờ không chấp thủ"));
  assert.ok(!one.includes("như bị đem quăng vào"));
  assert.ok(!one.includes("Niết-bàn không còn chấp thủ"));
  assert.ok(two.includes("chẳng khác nào bị quăng thẳng vào địa ngục"));
  assert.ok(two.includes("chẳng khác nào được đưa thẳng lên cõi trời"));
  assert.ok(!two.includes("như bị mang đi đặt vào"));
  assert.ok(three.includes("chẳng khác nào bị quăng thẳng vào địa ngục"));
  assert.ok(three.includes("đọa xứ là điều có thể trông đợi"));
  assert.ok(three.includes("bỏ hết mọi đọa xứ"));
  assert.ok(three.includes("nhờ không chấp thủ, được giải thoát"));
  assert.ok(three.includes("tâm giải thoát nhờ không chấp thủ"));
  assert.ok(!three.includes("như bị mang đặt xuống"));
  assert.ok(!three.includes("cõi dữ là điều đáng mong đợi"));
  assert.ok(!three.includes("không thủ nên được giải thoát"));
  assert.ok(five.includes("mọi mệt nhọc, nóng bức"));
  assert.ok(!five.includes("mệt nhọc, nóng nảy"));
  assert.ok(six.includes("nhờ không chấp thủ, được giải thoát"));
  assert.ok(six.includes("sự trói của loài bàng sinh"));
  assert.ok(!six.includes("sự trói của súc sinh"));
  assert.ok(nine.includes("Địa ngục, loài bàng sinh, ngạ quỷ"));
  assert.ok(!nine.includes("Địa ngục, súc sinh, ngạ quỷ"));
  assert.ok(ten.includes("bỏ qua thân cây"));
  assert.ok(ten.includes("mọi đọa xứ khác"));
  assert.ok(!ten.includes("bỏ qua thân,"));
  assert.ok(!ten.includes("mọi cõi dữ khác"));
});

test("AN 4 aggañña, sense-faculty restraint and tiracchānagata wording match Pali and Sujato", async () => {
  const { readFileSync } = await import("node:fs");
  const four = readFileSync(new URL("../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/catukkanipata-bon-phap.typ", import.meta.url), "utf8");
  assert.ok(four.includes("có bốn dòng Thánh này, tối sơ"));
  assert.ok(four.includes("dòng Thánh tối sơ, cổ xưa"));
  assert.ok(!four.includes("dòng Thánh này, tối thượng"));
  assert.ok(four.includes("có bốn pháp cú này, tối sơ"));
  assert.ok(four.includes("không tham là pháp cú tối sơ"));
  assert.ok(!four.includes("pháp cú tối thượng"));
  assert.ok(four.includes("chính pháp mà Ta đã chứng ngộ"));
  assert.ok(!four.includes("chính pháp mà Ta đã chứng ngộ Chánh Đẳng Giác"));
  assert.ok(four.includes("thế gian đã được Như Lai giác ngộ"));
  assert.ok(!four.includes("thế gian đã được Như Lai chứng ngộ Chánh Đẳng Giác"));
  assert.ok(four.includes("Không sân là pháp cú tối sơ"));
  assert.ok(four.includes("Chánh niệm là pháp cú tối sơ"));
  assert.ok(!four.includes("Không sân là pháp cú; chánh niệm là pháp cú;"));
  assert.ok(four.includes("không chế ngự các căn ấy"));
  assert.ok(!four.includes("không chế ngự ý căn thì các pháp ác"));
  assert.ok(four.includes("những loài bàng sinh nào nghe tiếng sư tử"));
  assert.ok(four.includes("đối với các loài bàng sinh"));
  assert.ok(!four.includes("loài thú đi trên bụng"));
});

test("AN 5-7 manual review fixes keep corrected Pali wording", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const five = read("pancakanipata-nam-phap.typ");
  const six = read("chakkanipata-sau-phap.typ");
  const seven = read("sattakanipata-bay-phap.typ");
  for (const text of [five, six, seven]) {
    assert.ok(!text.includes("tùy thuận"));
    assert.ok(!text.includes("không Phạm hạnh"));
  }
  assert.ok(five.includes("không vâng lời đối với bậc Đạo Sư"));
  assert.ok(five.includes("bằng sự hòa nhã"));
  assert.ok(!five.includes("bằng sự thuần thục"));
  assert.ok(five.includes("tưởng quá họa"));
  assert.ok(!five.includes("tưởng tai hại"));
  assert.ok(five.includes("thu nhiếp người nhà"));
  assert.ok(!five.includes("nhiếp hộ người trong nhà"));
  assert.ok(five.includes("Sau khi có con"));
  assert.ok(!five.includes("Sau khi sinh con"));
  assert.ok(five.includes("những câu chuyện tầm thường"));
  assert.ok(!five.includes("chuyện súc sinh"));
  assert.ok(five.includes("Ly-xa tử"));
  assert.ok(five.includes("Bà-ma-đề-bà"));
  assert.ok(five.includes("làm cho kiến ngay thẳng"));
  assert.ok(!five.includes("làm ngay thẳng tà kiến"));
  assert.ok(six.includes("sự đoạn tận tối thượng mọi sanh y"));
  assert.ok(!six.includes("các chấp thủ"));
  assert.ok(six.includes("gia đình Chiên-đà-la"));
  assert.ok(six.includes("loài bàng sinh"));
  assert.ok(!six.includes("bàng sanh"));
  assert.ok(six.includes("khéo biết chải sợi bông"));
  assert.ok(!six.includes("khéo biết chải tóc"));
  assert.ok(six.includes("gặp Sakka, vua chư thiên"));
  assert.ok(!six.includes("Thích-ca (Sakka), vua chư thiên"));
  assert.ok(seven.includes("đốt lửa tế"));
  assert.ok(!seven.includes("thọ nhận lửa"));
  assert.ok(seven.includes("bằng kiềm chế"));
  assert.ok(!seven.includes("bằng nhiếp phục"));
  assert.ok(seven.includes("Dễ Dạy (1)"));
  assert.ok(seven.includes("Dễ Dạy (2)"));
  assert.ok(seven.includes("Bạn lành, dễ dạy bảo"));
  assert.ok(!seven.includes("dễ nói"));
  assert.ok(seven.includes("Thích-ca (Sakka), chúa tể chư thiên"));
  assert.ok(!seven.includes("Thích-ca (Sakka), Đế Thích chư thiên"));
  assert.ok(seven.includes("Diệm-mâu-na"));
  assert.ok(!seven.includes("Diệm-mâu- na"));
  assert.ok(five.includes("khuyến khích, khiến phấn chấn"));
  assert.ok(!five.includes("khiến thọ trì, khiến phấn chấn"));
  assert.ok(five.includes("hướng đến quả A-la-hán"));
  assert.ok(!five.includes("hướng đến chỗ đã đi đến"));
  assert.ok(six.includes("thường an trú theo cách nào?"));
  assert.ok(six.includes("thường an trú theo cách này"));
  assert.ok(!six.includes("thường an trú với trú xứ"));
  assert.ok(six.includes("sự tìm thấy lối mở ngay giữa chỗ chật hẹp"));
  assert.ok(!six.includes("sự chứng đắc khoảng trống ngay"));
  assert.ok(six.includes("tướng mà nương vào đó, tác ý đến đó thì các lậu hoặc được diệt tận ngay lập tức"));
  assert.ok(!six.includes("nương tướng ấy, tác ý tướng ấy thì liền diệt tận các lậu hoặc"));
});

test("AN 5-7 long-sutta and peyyala review keeps corrected Pali wording", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const five = read("pancakanipata-nam-phap.typ");
  const six = read("chakkanipata-sau-phap.typ");
  const seven = read("sattakanipata-bay-phap.typ");
  const titles = readFileSync(new URL("../../scripts/an-titles.tsv", import.meta.url), "utf8");
  assert.ok(five.includes("Cục bột tắm ấy thấm nước, ngậm nước, trong ngoài đều thấm nước, nhưng không chảy nhỏ giọt."));
  assert.ok(!five.includes("thấm dầu"));
  assert.ok(!five.includes("kham nhẫn tinh cần"));
  assert.ok(five.includes("gặp những thanh niên đã phạm tội hay chưa phạm tội"));
  assert.ok(!five.includes("đã làm việc hay chưa làm việc"));
  assert.ok(five.includes("Vị ấy nhận được y, đồ ăn khất thực, sàng tọa, thuốc men trị bệnh;"));
  assert.ok(!five.includes("được tôn kính với y"));
  assert.ok(six.includes("quyết định là đẹp;"));
  assert.ok(!six.includes("quyết định là tịnh;"));
  assert.ok(six.includes("niệm là cổ, đầu là tuệ,"));
  assert.ok(six.includes("xét nghiệm và suy tư pháp;"));
  assert.ok(six.includes("viễn ly là đuôi của long tượng ấy."));
  assert.ok(!six.includes("viễn ly là đầu"));
  assert.ok(six.includes("Không còn hôi hám"));
  assert.ok(!six.includes("hơi hám sân"));
  assert.ok(seven.includes("=== AN 7.20. Sự Thù Diệu"));
  assert.ok(seven.includes("=== AN 7.42. Sự Thù Diệu (1)"));
  assert.ok(seven.includes("=== AN 7.43. Sự Thù Diệu (2)"));
  assert.ok(seven.includes("bảy sự thù diệu"));
  assert.ok(!seven.includes("chỗ dựa của bậc không tỳ vết"));
  assert.ok(seven.includes("Tỷ-kheo đáng được tán thán"));
  assert.ok(!seven.includes("Tỷ-kheo không tỳ vết"));
  assert.ok(seven.includes("Niết-bàn, sự thù diệu."));
  assert.ok(seven.includes("hai sự thù diệu."));
  assert.ok(seven.includes("tắm rửa, xức dầu"));
  assert.ok(!seven.includes("chải đầu"));
  assert.ok(seven.includes("đã phản bội chồng dù chỉ trong ý"));
  assert.ok(!seven.includes("ngoại tình với chồng"));
  assert.ok(titles.includes("7\t20\tSự Thù Diệu"));
  assert.ok(titles.includes("7\t42\tSự Thù Diệu (1)"));
  assert.ok(titles.includes("7\t43\tSự Thù Diệu (2)"));
});

test("AN 5-7 remaining short units and Pali sweep fixes keep corrected wording", async () => {
  const { readFileSync } = await import("node:fs");
  const read = (name) => readFileSync(new URL(`../../kinh/ban-dich-doc-lap-tu-pali-goc/tang-chi-bo-anguttaranikaya/${name}`, import.meta.url), "utf8");
  const five = read("pancakanipata-nam-phap.typ");
  const six = read("chakkanipata-sau-phap.typ");
  const seven = read("sattakanipata-bay-phap.typ");
  assert.ok(five.includes("Nghe pháp với tâm chê bai, bị chê bai chi phối"));
  assert.ok(five.includes("Nghe pháp không với tâm chê bai, không bị chê bai chi phối"));
  assert.ok(!five.includes("tâm che giấu"));
  assert.ok(six.includes("Chồi non của nó không được viên mãn, vỏ cây không được viên mãn, giác cây không được viên mãn, lõi cây không được viên mãn."));
  assert.ok(six.includes("Chồi non của nó được viên mãn, vỏ cây được viên mãn, giác cây được viên mãn, lõi cây được viên mãn."));
  assert.ok(!six.includes("Vỏ cây của nó không được viên mãn, giác cây không được viên mãn, lõi cây không được viên mãn."));
  assert.ok(seven.includes("dự phần đen hay dự phần trắng"));
  assert.equal(seven.split("dự phần đen hay dự phần trắng").length - 1, 2);
  assert.ok(!seven.includes("đen và trắng tương đối"));
});
