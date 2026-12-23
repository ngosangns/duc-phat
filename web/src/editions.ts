import type { Catalog, CatNode } from "./types";
import { leaves } from "./catalog";
import VN_SN_PAGES from "./vn-sn.json";

export type Edition = "new" | "vn" | "pali";

const AN_NIP: Record<string, number> = {
  ekakanipata: 1,
  dukanipata: 2,
  tikanipata: 3,
  catukkanipata: 4,
  pancakanipata: 5,
  chakkanipata: 6,
  sattakanipata: 7,
  atthakanipata: 8,
  navakanipata: 9,
  dasakanipata: 10,
  ekadasakanipata: 11,
};

const VN_AN: Record<string, number> = {
  "chuong-i-chuong-mot-phap": 1,
  "chuong-ii-chuong-hai-phap": 2,
  "chuong-iii-chuong-ba-phap": 3,
  "chuong-iv-chuong-bon-phap": 4,
  "chuong-v-chuong-nam-phap": 5,
  "chuong-vi-chuong-sau-phap": 6,
  "chuong-vii-chuong-bay-phap": 7,
  "chuong-viii-chuong-tam-phap": 8,
  "chuong-ix-chuong-chin-phap": 9,
  "chuong-x-chuong-muoi-phap": 10,
  "chuong-xi-chuong-muoi-mot-phap": 11,
};

/**
 * Canon AN vagga → collected phẩm, only where the two do not count alike
 * (read off both texts). The collected chapters fold the late peyyāla blocks
 * into their last phẩm and group the AN 1 vaggas differently.
 */
const VN_AN_PHAM: Record<number, Record<number, number>> = {
  1: { 14: 14, 15: 14, 16: 14, 17: 14, 18: 14, 19: 14, 20: 14, 21: 15, 22: 15, 23: 15, 24: 16, 25: 17, 26: 18, 27: 19, 28: 20, 29: 20, 30: 21, 31: 21 },
  2: { 17: 16, 18: 17, 19: 17 },
  3: { 17: 16, 18: 16 },
  5: { 27: 26, 28: 26, 29: 26 },
  6: { 13: 12 },
  7: { 10: 9, 11: 9 },
  8: { 10: 9, 11: 10 },
  10: { 23: 22 },
  11: { 4: 3 },
};

/**
 * Pali pages of AN rows whose peyyāla block shares a page under another name,
 * keyed by nipāta and first sutta number (or nipāta/vagga for a whole vagga),
 * read off the range markers in the Pali text.
 */
const AN_PALI: Record<string, string> = {
  "2/16": "dukanipata/kodhapeyyalam",
  "2/17": "dukanipata/2-akusalapeyyalam-191-200-dveme-bhikkhav",
  "2/18": "dukanipata/2-akusalapeyyalam-191-200-dveme-bhikkhav",
  "2/19": "dukanipata/2-akusalapeyyalam-191-200-dveme-bhikkhav",
  "3.47": "tikanipata/5/7",
  "3/16": "tikanipata/15/10",
  "3/17": "tikanipata/15/10",
  "3/18": "tikanipata/15/10",
  "4.277": "catukkanipata/27/3-iddhipadasuttam",
  "4.304": "catukkanipata/27/3-iddhipadasuttam",
  "5.257": "pancakanipata/26/6",
  "5.265": "pancakanipata/26/14",
  "5/27": "pancakanipata/sammutipeyyalam",
  "5.287": "pancakanipata/2-sikkhapadapeyyalam/1",
  "5.294": "pancakanipata/2-sikkhapadapeyyalam/8",
  "5/29": "pancakanipata/3-ragapeyyalam",
  "6.120": "chakkanipata/12/3",
  "8/10": "atthakanipata/9/10",
  "8/11": "atthakanipata/9/10",
  "9/10": "navakanipata/9",
};

const ROMAN: Record<string, number> = {
  i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10,
  xi: 11, xii: 12, xiii: 13, xiv: 14, xv: 15, xvi: 16, xvii: 17, xviii: 18,
  xix: 19, xx: 20, xxi: 21, xxii: 22, xxiii: 23, xxiv: 24, xxv: 25, xxvi: 26,
  xxvii: 27, xxviii: 28, xxix: 29, xxx: 30,
};

const VIN: Record<string, string> = {
  parajika: "parajika",
  pacittiya: "pacittiya",
  mahavagga: "mahavagga",
  culavagga: "culavagga",
  cullavagga: "culavagga",
};

/**
 * Verified cross-edition targets for SN pages whose edition page boundaries
 * differ. Keys come from the page's SN number (or "sam/N" / "N/pham/M" for
 * chapter-level pages). A null value means no page in that edition holds the
 * text, so the reader must not offer a misleading link.
 */
const P_SN = "pali/sn/";
const V_SN = "vn/sn/";
const SN_FIXED: Record<string, Partial<Record<Edition, string | null>>> = {
  "23.23-33": { pali: P_SN + "khandhavagga/3-ayacanavaggo" },
  "23.34": { pali: P_SN + "khandhavagga/3-ayacanavaggo" },
  "23.35-45": { pali: P_SN + "khandhavagga/4-upanisinnavaggo" },
  "23.46": { pali: P_SN + "khandhavagga/4-upanisinnavaggo" },
  "24.8": { pali: P_SN + "khandhavagga/1-sotapattivaggo/8" },
  "24.9": { pali: P_SN + "khandhavagga/1-sotapattivaggo/9" },
  "24.10": { pali: P_SN + "khandhavagga/1-sotapattivaggo/10" },
  "24.17": { pali: P_SN + "khandhavagga/1-sotapattivaggo/17" },
  "24.18": { pali: P_SN + "khandhavagga/1-sotapattivaggo/18" },
  "24.19": { pali: P_SN + "khandhavagga/2-dutiyagamanavaggo/1" },
  "24.36": { pali: P_SN + "khandhavagga/2-dutiyagamanavaggo/18" },
  "24.37": { pali: P_SN + "khandhavagga/2-dutiyagamanavaggo/19" },
  "24.38": { pali: P_SN + "khandhavagga/2-dutiyagamanavaggo/20" },
  "24.39": { pali: P_SN + "khandhavagga/2-dutiyagamanavaggo/21" },
  "24.40": { pali: P_SN + "khandhavagga/2-dutiyagamanavaggo/22" },
  "24.41": { pali: P_SN + "khandhavagga/2-dutiyagamanavaggo/23" },
  "24.42": { pali: P_SN + "khandhavagga/2-dutiyagamanavaggo/24" },
  "24.43": { pali: P_SN + "khandhavagga/2-dutiyagamanavaggo/25" },
  "24.44": { pali: P_SN + "khandhavagga/2-dutiyagamanavaggo/26" },
  "24.45": { pali: P_SN + "khandhavagga/3-tatiyagamanavaggo" },
  "24.70": { pali: P_SN + "khandhavagga/3-tatiyagamanavaggo" },
  "24.71": { pali: P_SN + "khandhavagga/4-catutthagamanavaggo/1" },
  "24.96": { pali: P_SN + "khandhavagga/4-catutthagamanavaggo/1" },
  "39.1-15": { pali: P_SN + "salayatanavagga/3-balavaggo/1-samandakasuttam" },
  "39.16": { pali: P_SN + "salayatanavagga/3-balavaggo/2-dukkarasuttam" },
  "45.56": { pali: P_SN + "mahavagga/6/7" },
  "45.57-61": { pali: P_SN + "mahavagga/6/7" },
  "45.62": { pali: P_SN + "mahavagga/6/7" },
  "45.63": { pali: P_SN + "mahavagga/7" },
  "45.64-68": { pali: P_SN + "mahavagga/7" },
  "45.69": { pali: P_SN + "mahavagga/7" },
  "45.70": { pali: P_SN + "mahavagga/7" },
  "45.71-75": { pali: P_SN + "mahavagga/7" },
  "45.76": { pali: P_SN + "mahavagga/7" },
  "45.77": { pali: P_SN + "mahavagga/8" },
  "45.78-82": { pali: P_SN + "mahavagga/8" },
  "45.83": { pali: P_SN + "mahavagga/8" },
  "45.84": { pali: P_SN + "mahavagga/8" },
  "45.85-89": { pali: P_SN + "mahavagga/8" },
  "45.90": { pali: P_SN + "mahavagga/8" },
  "45.103": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.104-108": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.109": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.110-114": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.115": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.116-120": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.121": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.122-126": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.127": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.128-132": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.133": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.134-138": { pali: P_SN + "mahavagga/2-dutiyagangapeyyalavaggo" },
  "45.169": { pali: P_SN + "mahavagga/7-esanavaggo/8" },
  "45.170": { pali: P_SN + "mahavagga/7-esanavaggo/10" },
  "45.171": { pali: P_SN + "mahavagga/8-oghavaggo/1" },
  "45.180": { pali: P_SN + "mahavagga/8-oghavaggo/10" },
  "46.35": { pali: P_SN + "mahavagga/4-nivaranavaggo/5" },
  "46.38": { pali: P_SN + "mahavagga/4-nivaranavaggo/8" },
  "46.121-129": { pali: P_SN + "mahavagga/13" },
  "46.130": { pali: P_SN + "mahavagga/13" },
  "47.49": { pali: P_SN + "mahavagga/5-amatavaggo/8" },
  "47.50": { pali: P_SN + "mahavagga/5-amatavaggo/10" },
  "35.43-51": { pali: P_SN + "salayatanavagga/5" },
  "35.52": { pali: P_SN + "salayatanavagga/5" },
  "sam/49": { pali: P_SN + "mahavagga/2-appamadavaggo", vn: V_SN + "49" },
  "sam/50": { pali: P_SN + "mahavagga/58", vn: V_SN + "50" },
  "sam/53": { pali: P_SN + "mahavagga/2-dutiyavaggo/14", vn: V_SN + "53" },
  "46/pham/9": { pali: P_SN + "mahavagga/9", vn: V_SN + "46/ix" },
  "46/pham/10": { pali: P_SN + "mahavagga/10", vn: V_SN + "46/x" },
  "46/pham/11": { pali: P_SN + "mahavagga/11", vn: V_SN + "46/xi" },
  "46/pham/12": { pali: P_SN + "mahavagga/12", vn: V_SN + "46/xii" },
  "46/pham/13": { pali: P_SN + "mahavagga/13", vn: V_SN + "46/xiii" },
  "46/pham/14": { pali: P_SN + "mahavagga/14", vn: null },
  "46/pham/15": { pali: P_SN + "mahavagga/15", vn: V_SN + "46/xv" },
  "46/pham/16": { pali: P_SN + "mahavagga/16", vn: V_SN + "46/xvi" },
  "46/pham/17": { pali: P_SN + "mahavagga/17", vn: V_SN + "46/xvii" },
  "46/pham/18": { pali: P_SN + "mahavagga/18", vn: V_SN + "46/xviii" },
  "47/pham/6": { pali: P_SN + "mahavagga/6-gangapeyyalavaggo", vn: V_SN + "47/vi" },
  "47/pham/7": { pali: P_SN + "mahavagga/7-appamadavaggo", vn: V_SN + "47/vii" },
  "47/pham/8": { pali: P_SN + "mahavagga/8-balakaraniyavaggo", vn: V_SN + "47/viii" },
  "47/pham/9": { pali: P_SN + "mahavagga/9-esanavaggo", vn: V_SN + "47/ix" },
  "47/pham/10": { pali: P_SN + "mahavagga/10-oghavaggo", vn: V_SN + "47/x" },
  "48/pham/8": { pali: P_SN + "mahavagga/8-gangapeyyalavaggo", vn: V_SN + "48/viii" },
  "48/pham/9": { pali: P_SN + "mahavagga/8-gangapeyyalavaggo", vn: V_SN + "48/ix" },
  "48/pham/10": { pali: P_SN + "mahavagga/8-gangapeyyalavaggo", vn: V_SN + "48/x" },
  "48/pham/11": { pali: P_SN + "mahavagga/8-gangapeyyalavaggo", vn: V_SN + "48/xi" },
  "48/pham/12": { pali: P_SN + "mahavagga/12-oghavaggo", vn: V_SN + "48/xii" },
  "48/pham/13": { pali: P_SN + "mahavagga/13-gangapeyyalavaggo", vn: V_SN + "48/xiii" },
  "48/pham/14": { pali: P_SN + "mahavagga/13-gangapeyyalavaggo", vn: null },
  "48/pham/15": { pali: P_SN + "mahavagga/13-gangapeyyalavaggo", vn: null },
  "48/pham/16": { pali: P_SN + "mahavagga/13-gangapeyyalavaggo", vn: null },
  "48/pham/17": { pali: P_SN + "mahavagga/17-oghavaggo", vn: V_SN + "48/xvii" },
  "51/pham/4": { pali: P_SN + "mahavagga/4-gangapeyyalavaggo", vn: V_SN + "51/iv" },
  "51/pham/5": { pali: P_SN + "mahavagga/4-gangapeyyalavaggo", vn: null },
  "51/pham/6": { pali: P_SN + "mahavagga/4-gangapeyyalavaggo", vn: null },
  "51/pham/7": { pali: P_SN + "mahavagga/4-gangapeyyalavaggo", vn: null },
  "51/pham/8": { pali: P_SN + "mahavagga/66", vn: V_SN + "51/viii" },
};

const span = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const PALI_SEKHIYA = ["parimandala", "ujjagghika", "khambhakata", "sakkacca", "kabala", "surusuru", "paduka"];
const PALI_NUNS = ["lasuna", "andhakara", "nagga", "tuvatta", "cittagara", "arama", "gabbhini", "kumaribhuta", "chattupahana"];

/**
 * Verified Pali pages for vinaya rows whose section has no page of the same
 * name (read off the closing lines in the Pali text). Keys are the independent
 * route after `new/vinaya/`, with "pj-N" standing for a rule's slug.
 */
const VIN_PALI: Record<string, string> = Object.fromEntries([
  ["parajika/1", "parajika/mo-dau/1"],
  ...span(2, 4).map((n) => [`parajika/2/pj-${n}`, "parajika/mo-dau/1"]),
  ["parajika/2/pj-5", "parajika/mo-dau/2"],
  ...span(6, 13).map((n) => [`parajika/3/pj-${n}`, "parajika/mo-dau/2"]),
  ...span(14, 18).map((n) => [`parajika/3/pj-${n}`, "parajika/mo-dau/3"]),
  ["parajika/4", "parajika/mo-dau/3"],
  ...span(1, 3).map((n) => [`parajika/5/${n}`, `parajika/${n}`]),
  ...span(1, 9).map((n) => [`pacittiya/1/${n}`, `pacittiya/${n}`]),
  ["pacittiya/2", "pacittiya/9"],
  ...PALI_SEKHIYA.map((name, i) => [`pacittiya/3/${i + 1}`, `pacittiya/${i + 1}-${name}vaggo`]),
  ["pacittiya/5", "pacittiya/7-padukavaggo"],
  ["pacittiya/6", "pacittiya/7-padukavaggo"],
  ["pacittiya/7", "pacittiya/1-pattavaggo"],
  ...PALI_NUNS.map((name, i) => [`pacittiya/8/${i + 1}`, `pacittiya/${i + 1}-${name}vaggo`]),
  ["pacittiya/9", "pacittiya/9-chattupahanavaggo"],
  ["pacittiya/10/1", "pacittiya/27"],
  ["pacittiya/10/7", "pacittiya/28"],
  ["mahavagga/8", "mahavagga/133/95"],
  ["mahavagga/9", "mahavagga/133/121"],
  ["mahavagga/10", "mahavagga/133/145"],
  ["mahavagga/5", "mahavagga/133/70"],
  ["mahavagga/6", "mahavagga/133/73"],
]);

const V_VIN = "vn/vinaya/";
const V_PJ = V_VIN + "tap-01-phan-tich-gioi-ty-khuu-i-parajika/";
const V_PC = V_VIN + "tap-02-phan-tich-gioi-ty-khuu-ii-pacitti/mo-dau/";

/**
 * Collected page holding the heading of each monks' rule or rule group, keyed
 * like VIN_PALI. Volumes 1 and 2 fold many rules into one page. The nuns' rules
 * (volume 3) are not collected, so they have no entry.
 */
const VIN_VN: Record<string, string> = Object.fromEntries([
  ["parajika/1", V_PJ + "mo-dau/1"],
  ...span(2, 4).map((n) => [`parajika/2/pj-${n}`, V_PJ + "mo-dau/1"]),
  ["parajika/2/pj-5", V_PJ + "mo-dau/2"],
  ...span(6, 7).map((n) => [`parajika/3/pj-${n}`, V_PJ + "mo-dau/2"]),
  ...span(8, 10).map((n) => [`parajika/3/pj-${n}`, V_PJ + "mo-dau/3"]),
  ...span(11, 18).map((n) => [`parajika/3/pj-${n}`, V_PJ + "phan-muoi-nhan-to/1"]),
  ["parajika/4", V_PJ + "phan-muoi-nhan-to/1"],
  ["parajika/5/1", V_PJ + "phan-muoi-nhan-to/1"],
  ["parajika/5/2", V_PJ + "phan-muoi-nhan-to/2"],
  ["parajika/5/3", V_PJ + "phan-muoi-nhan-to/2"],
  ...span(1, 3).map((n) => [`pacittiya/1/${n}`, V_PC + "1"]),
  ...span(4, 8).map((n) => [`pacittiya/1/${n}`, V_PC + "2"]),
  ["pacittiya/1/9", V_PC + "3"],
  ["pacittiya/2", V_PC + "3"],
  ...span(1, 7).map((n) => [`pacittiya/3/${n}`, V_PC + "3"]),
]);

/**
 * Collected Tương Ưng page of every independent SN sutta, keyed like SN_FIXED
 * and matched by number and heading (the collected source folds many suttas
 * into one page, so a page's position says nothing). A null value means the
 * collected edition does not hold that sutta.
 */
const VN_SN: Record<string, string | null> = VN_SN_PAGES;

/**
 * Pages that only continue the sutta whose heading closes the previous page.
 * They have no row of their own, so reading one keeps that sutta current.
 */
const VN_SN_CONTINUED: Record<string, string> = Object.fromEntries(
  [
    ["46/vi", ["46/i-mon-an-cua-cac-trien-cai-1-2", "46/ii-mon-an-cho-cac-giac-chi", "46/iii-khong-phai-mon-an-cho-cac-trien-cai", "46/iv-khong-phai-la-mon-an-cho-cac-giac-chi"]],
    ["46/i-nam-tro-thanh-muoi", ["46/ii-bay-tro-thanh-muoi-bon"]],
    ["46/i-phi-thoi", ["46/ii-phai-thoi", "46/iii-khong-phai-thoi"]],
    ["46/i-qua-lon-loi-ich-lon", ["46/vii", "46/ii-tri-va-bat-hoan-annasativa", "46/iii-nghia-loi-lon", "46/iv-an-on-lon-khoi-kho-ach", "46/v-hung-khoi-lon-samvega-s-v-130-nhu-tren"]],
    ["46/viii", ["46/i-qua-lon-loi-ich-lon-s-v-133", "46/ii-tri-va-bat-hoan", "46/iii-iv-v-vi-nghia-loi-lon-an-on-lon-khoi"]],
    ["12/viii-sa-mon-ba-la-mon-pham-thu-tam", ["12/xi-s-ii-130"]],
    ["12/i-ao-su-s-ii-130", ["12/ii-hoc-tap-tap-15-4-tu-tap-ai-2-101b-s-i", "12/iii-tu-tap-yoga-tap-15-5-tam-ma-de-ai-2-", "12/iv-duc-s-ii-132", "12/v-no-luc-s-ii-132", "12/vi-bat-thoi-chuyen-s-ii-132", "12/vii-nhiet-tam-s-ii-132", "12/viii-tinh-tan-s-ii-132", "12/ix-kien-tri-s-ii-132", "12/x-chanh-niem-s-ii-132", "12/xi-chanh-tri-s-ii-132", "12/xii"]],
    ["18/i", ["18/ii-sac-s-ii-250", "18/iii-thuc-s-ii-251-3-20", "18/iv-xuc-s-ii-251-3-20", "18/v-tho-s-ii-251-3-20", "18/vi-tuong-s-ii-251-3-20", "18/vii-tu-s-ii-251-3-20", "18/viii-ai-s-ii-251-3-20", "18/ix-gioi-s-ii-251-3-20", "18/x-uan-s-ii-252-3-17"]],
    ["phan-hai-pham-hai/i-chi-s-iv-362", ["iii", "iv", "v", "vi", "vii", "viii", "ix", "x-xii-bon-niem-xu-2-4-1-2", "xiii", "xiv-xvi-bon-chanh-can-2-4", "xvii", "xxi"].map((id) => `phan-hai-pham-hai/${id}`)],
    ["46/xv", ["46/xv-pham-khong-phong-dat-nhiep-phuc-tham-"]],
    ["46/xvi", ["46/xvi-pham-can-dung-suc-manh-nhiep-phuc-th"]],
    ["46/xvii", ["46/xvii-pham-tam-cau-nhiep-phuc-tham-155-16"]],
    ["46/xviii", ["46/xviii-pham-boc-luu-165-174-i-ix-s-v-139"]],
  ].flatMap(([owner, pages]) => (pages as string[]).map((page) => [V_SN + page, V_SN + (owner as string)])),
);

function snSpan(node: CatNode): [number, number, number] | null {
  const m = node.title.match(/^(?:Kinh|Nhóm kinh)\s+(\d+)\.(\d+)(?:\s*[–-]\s*(\d+))?/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3] ?? m[2])];
}

function snFixedKey(node: CatNode): string | null {
  const span = snSpan(node);
  if (span) return span[1] === span[2] ? `${span[0]}.${span[1]}` : `${span[0]}.${span[1]}-${span[2]}`;
  const sam = node.title.match(/^Tương ưng\s+(\d+)/);
  if (sam) return `sam/${sam[1]}`;
  const parts = node.route.split("/");
  const samSeg = parts.find((p) => /^tuong-ung-\d+-/.test(p));
  const pham = parts.find((p) => /^pham-\d+-nguon-ghi-/.test(p));
  if (samSeg && pham) {
    const s = samSeg.match(/^tuong-ung-(\d+)-/)?.[1];
    const p = pham.match(/^pham-(\d+)-/)?.[1];
    if (s && p) return `${s}/pham/${p}`;
  }
  return null;
}

/** vn KN "Chương ..." titles count in Vietnamese words, not digits. */
const VN_NUM: Record<string, number> = {
  mot: 1, hai: 2, ba: 3, bon: 4, nam: 5, sau: 6, bay: 7, tam: 8, chin: 9, muoi: 10,
};

/** Canon order of the books inside each nikāya. Folder names sort alphabetically, which is not this order. */
const CANON_GROUPS: Record<string, string[]> = {
  dn: ["silakkhandhavagga", "mahavagga", "pathikavagga"],
  mn: ["mulapannasa", "majjhimapannasa", "uparipannasa"],
  sn: ["sagathavagga", "nidanavagga", "khandhavagga", "salayatanavagga", "mahavagga"],
  an: [
    "ekakanipata",
    "dukanipata",
    "tikanipata",
    "catukkanipata",
    "pancakanipata",
    "chakkanipata",
    "sattakanipata",
    "atthakanipata",
    "navakanipata",
    "dasakanipata",
    "ekadasakanipata",
  ],
  kn: [
    "khuddakapatha",
    "dhammapada",
    "udana",
    "itivuttaka",
    "suttanipata",
    "vimanavatthu",
    "petavatthu",
    "buddhavamsa",
    "cariyapitaka",
  ],
  vinaya: ["parajika", "pacittiya", "mahavagga", "culavagga"],
};

type Bridge = Map<string, Partial<Record<Edition, string>>>;

type Index = {
  bridge: Bridge;
  /** Keys that actually stored this route. */
  keysOf: Map<string, string[]>;
  /** Every independent sutta covered by a grouped key, in reading order. */
  covered: Map<string, string[]>;
  /** new ↔ pali pages paired by reading order; wins over any name or number key. */
  aligned: Map<string, Partial<Record<Edition, string>>>;
  /** Pali page → the independent rows aligned to it. */
  alignedRows: Map<string, string[]>;
};

const cache = new WeakMap<Catalog, Index>();

function fold(raw: string): string {
  const s = raw
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
  for (const suf of ["suttam", "sutta", "vaggo", "vagga"]) {
    if (s.endsWith(suf) && s.length > suf.length + 2) return s.slice(0, -suf.length);
  }
  return s;
}

function parens(title: string): string[] {
  const out: string[] = [];
  for (const m of title.matchAll(/\(([^)]+)\)/g)) {
    const f = fold(m[1]);
    if (f.length >= 3) out.push(f);
  }
  return out;
}

function lead(node: CatNode): number | null {
  const m = node.title.match(/^\s*(\d+)\b/);
  if (m) return Number(m[1]);
  if (/^\d+$/.test(node.id)) return Number(node.id);
  return null;
}

function parts(node: CatNode): string[] {
  return node.route.split("/");
}

export function isFrontMatter(node: CatNode): boolean {
  return parts(node).includes("mo-dau") || /^mở đầu\b/i.test(node.title);
}

function put(index: Index, key: string, ed: Edition, route: string) {
  const row = index.bridge.get(key) ?? {};
  if (!row[ed]) {
    row[ed] = route;
    index.bridge.set(key, row);
  }
  // Record the key on the route even when a same-edition sibling already
  // claimed the slot: keysOf describes which keys this leaf was filed under,
  // which is what parallelEdition needs to reach chapter-level fallbacks.
  const keys = index.keysOf.get(route) ?? [];
  if (!keys.includes(key)) keys.push(key);
  index.keysOf.set(route, keys);
}

function cover(index: Index, key: string, route: string) {
  const list = index.covered.get(key) ?? [];
  if (!list.includes(route)) list.push(route);
  index.covered.set(key, list);
}

function discourseStem(title: string): string {
  return fold(title.replace(/^\s*\d+[.)\s]*/, ""));
}

/** Pair equal stems in order so a gap does not shift every later sutta. */
function alignStems(a: string[], b: string[]): [number, number][] {
  const n = a.length;
  const m = b.length;
  if (!n || !m) return [];
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  // Four letters still name a sutta ("Amba", "Ogha", "Yoga").
  const usable = (s: string) => s.length >= 4;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      dp[i][j] =
        usable(a[i - 1]) && a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1] + 1
          : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  const pairs: [number, number][] = [];
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    if (usable(a[i - 1]) && a[i - 1] === b[j - 1] && dp[i][j] === dp[i - 1][j - 1] + 1) {
      pairs.push([i - 1, j - 1]);
      i -= 1;
      j -= 1;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) i -= 1;
    else j -= 1;
  }
  pairs.reverse();
  return pairs;
}

function bareTitle(title: string): string {
  return fold(title.replace(/^\s*(kinh\s+)?\d+(\.\d+)*\.?\s*/i, "").replace(/\s*\([^)]*\)\s*/g, " "));
}

/**
 * Pali names repeat across vaggas and saṃyuttas ("Aniccasuttaṃ"), so a name
 * lookup sends many rows to the first page of that name. The independent outline
 * and the Pali files run in the same order: pair them in sequence, book by book.
 */
function alignPali(cat: Catalog, index: Index): void {
  const pali = cat.collections.find((col) => col.id === "pali");
  const paired = new Map<string, string>();
  for (const nik of ["sn", "an", "vinaya"]) {
    const outline = canonVolume(cat, nik);
    const vol = pali?.volumes.find((item) => item.id === nik);
    if (!outline || !vol) continue;
    const rows = leaves(outline);
    const pages = leaves(vol).filter((n) => !isFrontMatter(n));
    for (const book of CANON_GROUPS[nik]) {
      const r = rows.filter((n) => parts(n)[2] === book);
      const p = pages.filter((n) => parts(n)[2] === book);
      const pairs = alignStems(
        r.map((n) => parens(n.title).pop() ?? ""),
        p.map((n) => discourseStem(n.title)),
      );
      const match = new Map<number, number>(pairs);
      // Between two matches, equal runs pair one to one (spelling variants).
      // A saṃyutta or vinaya section without a same-named page is on the pages
      // there, or continues the page before. AN pages hold a whole vagga, so an
      // uneven AN gap is left to the vagga key.
      for (let k = 0; k + 1 < pairs.length; k++) {
        const [i0, j0] = pairs[k];
        const [i1, j1] = pairs[k + 1];
        const nr = i1 - i0 - 1;
        const np = j1 - j0 - 1;
        if (nr !== np && nik === "an") continue;
        for (let n = 0; n < nr; n++) match.set(i0 + 1 + n, np ? j0 + 1 + Math.min(n, np - 1) : j0);
      }
      for (const [i, j] of match) paired.set(r[i].route, p[j].route);
    }
    for (const row of rows) {
      if (nik === "vinaya") {
        const key = row.route.slice("new/vinaya/".length).replace(/(\/pj-\d+)-[^/]*$/, "$1");
        if (VIN_PALI[key]) paired.set(row.route, `pali/vinaya/${VIN_PALI[key]}`);
      }
      if (nik === "an") {
        const m = row.title.match(/AN\s*(\d+)\.(\d+)/i);
        const page = m && (AN_PALI[`${m[1]}.${m[2]}`] ?? AN_PALI[`${m[1]}/${Number(parts(row)[3])}`]);
        if (page) paired.set(row.route, `pali/an/${page}`);
      }
      const to = paired.get(row.route);
      if (!to) continue;
      index.aligned.set(row.route, { pali: to });
      if (!index.aligned.has(to)) index.aligned.set(to, { new: row.route });
      index.alignedRows.set(to, [...(index.alignedRows.get(to) ?? []), row.route]);
    }
  }
}

/** Collected page of an independent SN row, or null when the edition lacks it. */
function vnSnPage(node: CatNode): string | null {
  const key = snFixedKey(node);
  if (!key) return null;
  if (Object.prototype.hasOwnProperty.call(VN_SN, key)) return VN_SN[key] && V_SN + VN_SN[key];
  return SN_FIXED[key]?.vn ?? null;
}

/** Both directions between the independent rows and the collected SN pages. */
function linkVnVinaya(cat: Catalog, index: Index): void {
  const outline = canonVolume(cat, "vinaya");
  if (!outline) return;
  for (const row of leaves(outline)) {
    const key = row.route.slice("new/vinaya/".length).replace(/(\/pj-\d+)-[^/]*$/, "$1");
    const page = VIN_VN[key];
    if (!page) continue;
    const here = index.aligned.get(row.route) ?? {};
    index.aligned.set(row.route, { ...here, vn: page });
    index.alignedRows.set(page, [...(index.alignedRows.get(page) ?? []), row.route]);
    const back = index.aligned.get(page) ?? { new: row.route };
    index.aligned.set(page, back);
    if (!here.pali) continue;
    back.pali ??= here.pali;
    const pali = index.aligned.get(here.pali) ?? { new: row.route };
    pali.vn ??= page;
    index.aligned.set(here.pali, pali);
  }
}

function linkVnSn(cat: Catalog, index: Index): void {
  const outline = canonVolume(cat, "sn");
  if (!outline) return;
  const linked: { row: string; page: string; fixed: string | null | undefined }[] = [];
  for (const row of leaves(outline)) {
    const page = vnSnPage(row);
    if (!page) continue;
    const key = snFixedKey(row);
    linked.push({ row: row.route, page, fixed: key ? SN_FIXED[key]?.pali : undefined });
    index.alignedRows.set(page, [...(index.alignedRows.get(page) ?? []), row.route]);
  }
  const join = (row: string, page: string, pali: string | null | undefined) => {
    const here = index.aligned.get(page) ?? { new: row };
    index.aligned.set(page, here);
    if (!pali) return;
    here.pali ??= pali;
    const back = index.aligned.get(pali) ?? { new: row };
    back.vn ??= page;
    index.aligned.set(pali, back);
  };
  // A Pali page's own rows claim it before rows that only borrow it.
  for (const { row, page, fixed } of linked) {
    join(row, page, fixed === undefined ? index.aligned.get(row)?.pali : null);
  }
  for (const { row, page, fixed } of linked) join(row, page, fixed);
  const inherit = (page: string, owner: string) => {
    const rows = index.alignedRows.get(owner);
    if (!rows) return;
    const last = rows[rows.length - 1];
    index.alignedRows.set(page, [last]);
    index.aligned.set(page, { new: last, pali: index.aligned.get(owner)?.pali });
  };
  for (const [page, owner] of Object.entries(VN_SN_CONTINUED)) inherit(page, owner);
  // SN 49, 50 and 53 are one chapter list each; every page inside belongs to it.
  const vn = cat.collections.find((col) => col.id === "vn")?.volumes.find((item) => item.id === "sn");
  for (const leaf of vn ? leaves(vn) : []) {
    const owner = leaf.route.match(/^vn\/sn\/(49|50|53)(?=\/)/)?.[0];
    if (owner) inherit(leaf.route, owner);
  }
}

export function buildBridges(cat: Catalog): Bridge {
  return buildIndex(cat).bridge;
}

export function buildIndex(cat: Catalog): Index {
  const hit = cache.get(cat);
  if (hit) return hit;
  const index: Index = {
    bridge: new Map(),
    keysOf: new Map(),
    covered: new Map(),
    aligned: new Map(),
    alignedRows: new Map(),
  };
  const anNew = new Map<string, { num: number; stem: string; route: string }[]>();
  const anPali = new Map<string, CatNode[]>();
  for (const col of cat.collections) {
    const ed = col.id as Edition;
    if (ed !== "new" && ed !== "vn" && ed !== "pali") continue;
    for (const vol of col.volumes) {
      const nik = vol.id;
      const ls = leaves(vol).filter((n) => !isFrontMatter(n));
      if (nik === "sn" && ed === "new") {
        // Canon saṃyutta → vagga position so collected editions that keep
        // chapter-level pages (vn "Phần ..." groups) still resolve.
        for (const bookNode of vol.children ?? []) {
          for (const samNode of bookNode.children ?? []) {
            const m = samNode.id.match(/(\d+)/);
            if (!m) continue;
            const sam = Number(m[1]);
            if (samNode.path) put(index, `sn-sam/${sam}`, ed, samNode.route);
            let ord = 0;
            for (const ch of samNode.children ?? []) {
              if (isFrontMatter(ch)) continue;
              ord += 1;
              for (const leaf of leaves(ch)) {
                put(index, `sn-pham/${sam}/${ord}`, ed, leaf.route);
                put(index, `sn-sam/${sam}`, ed, leaf.route);
              }
            }
          }
        }
      }
      if (nik === "sn" && ed === "pali") {
        // A pali leaf whose own name doesn't match can still land on the
        // canon page for its vagga (e.g. Navātasuttaṃ → Catutthagamanavaggo).
        for (const bookNode of vol.children ?? []) {
          for (const grp of bookNode.children ?? []) {
            const stem = bareTitle(grp.title ?? "");
            if (stem.length < 4) continue;
            for (const leaf of leaves(grp)) {
              if (isFrontMatter(leaf)) continue;
              put(index, `sn-name/${bookNode.id}/${stem}`, ed, leaf.route);
            }
          }
        }
      }
      if (nik === "kn") {
        if (ed === "vn") {
          // Collected volumes: Khp roman numerals, Dhp "Phẩm", Ud "Chương N",
          // Iti "Chương N - N Pháp", Snip "Chương N - Phẩm X".
          for (const n of ls) {
            const t = n.title;
            const storyBook = parts(n).find((part) => part === "vimanavatthu" || part === "petavatthu");
            const storyNumber = lead(n);
            if (storyBook && storyNumber && !isFrontMatter(n)) {
              put(index, `kn/${storyBook}/${storyNumber}`, ed, n.route);
              if (storyBook === "vimanavatthu" && /^25–26\./.test(t)) {
                put(index, "kn/vimanavatthu/26", ed, n.route);
              }
              continue;
            }
            const rm = t.match(/^([ivxlcdm]+)[.\s)]/i);
            if (rm) {
              const roman = ROMAN[rm[1].toLowerCase()];
              if (roman) {
                if (/phẩm/i.test(t)) put(index, `kn-vagga/dhammapada/${roman}`, ed, n.route);
                else put(index, `kn/khuddakapatha/${roman}`, ed, n.route);
                continue;
              }
            }
            const cm = t.match(/^chương\s+(\S+)/i);
            if (cm) {
              const w = fold(cm[1]);
              const num2 = VN_NUM[w];
              if (!num2) continue;
              if (/phẩm/i.test(t)) put(index, `kn-vagga/suttanipata/${num2}`, ed, n.route);
              else if (/pháp/i.test(t)) put(index, `kn-nipata/itivuttaka/${num2}`, ed, n.route);
              else put(index, `kn-vagga/udana/${num2}`, ed, n.route);
            }
          }
        } else {
          for (const bookNode of vol.children ?? []) {
            const book = bookNode.id;
            if (!(CANON_GROUPS.kn ?? []).includes(book)) continue;
            let ord = 0;
            for (const ch of bookNode.children ?? []) {
              if (isFrontMatter(ch)) continue;
              ord += 1;
              const key =
                book === "itivuttaka"
                  ? `kn-nipata/${book}/${ord}`
                  : `kn-vagga/${book}/${ord}`;
              for (const leaf of leaves(ch)) put(index, key, ed, leaf.route);
            }
          }
        }
      }
      if (nik === "vinaya") {
        if (ed === "vn") {
          // Collected volumes: tap-NN-...-<book>; "N. CHƯƠNG ..." leaves map
          // to khandhaka ordinals. The rule volumes are linked by VIN_VN.
          for (const ch of vol.children ?? []) {
            const fam = Object.entries(VIN).find(([token]) => ch.id.includes(token))?.[1];
            if (!fam) continue;
            for (const n of leaves(ch)) {
              if (isFrontMatter(n)) continue;
              const rm = n.title.match(/^([ivxlcdm]+)[.\s]/i);
              const roman = rm ? ROMAN[rm[1].toLowerCase()] : undefined;
              if (roman) put(index, `vin-kh/${fam}/${roman}`, ed, n.route);
            }
          }
        } else {
          for (const bookNode of vol.children ?? []) {
            const fam = VIN[bookNode.id];
            if (!fam) continue;
            let ord = 0;
            let khOrd = 0;
            let prevGid = 0;
            for (const ch of bookNode.children ?? []) {
              if (isFrontMatter(ch)) continue;
              ord += 1;
              if (ed === "pali") {
                // Pali children are section groups: a "kkhandhaka" title opens
                // a khandhaka, a gap in numeric ids marks an absorbed heading,
                // and pacittiya vagga groups restart numbering per division.
                const gid = Number(ch.id.match(/^\d+/)?.[0] ?? 0);
                if (/kkhandhak/i.test(ch.title)) khOrd += 1;
                else if (fam === "pacittiya" && gid && gid <= prevGid) khOrd += 1;
                else if (khOrd === 0) khOrd = 1;
                else if (gid > prevGid + 1) khOrd += gid - prevGid - 1;
                if (gid) prevGid = gid;
              }
              const kh = ed === "new" ? lead(ch) ?? ord : ed === "pali" ? khOrd : undefined;
              for (const leaf of leaves(ch)) {
                if (kh != null) put(index, `vin-kh/${fam}/${kh}`, ed, leaf.route);
                // Book-level fallback: resolves to the edition's first page of
                // the book when no finer mapping exists.
                put(index, `vin-kh/${fam}/0`, ed, leaf.route);
              }
            }
          }
        }
      }
      if (ed === "vn" && nik === "an") {
        for (const ch of vol.children ?? []) {
          const nip = VN_AN[ch.id];
          if (!nip) continue;
          // The number is in the id ("xiv", "x-pham-asura"), not the position:
          // AN 5 has two extra continuation files ("ii-92-ay-du-2"). The plain
          // id goes first so it claims the phẩm.
          const phams = (ch.children ?? []).slice().sort((a, b) => a.id.indexOf("-") - b.id.indexOf("-"));
          const moved = VN_AN_PHAM[nip] ?? {};
          const last = Math.max(phams.length, ...Object.keys(moved).map(Number));
          for (const ph of phams) {
            const number = ROMAN[ph.id.split("-")[0]];
            const first = leaves(ph)[0];
            if (!number || !first) continue;
            for (let vagga = 1; vagga <= last; vagga++) {
              if ((moved[vagga] ?? vagga) === number) put(index, `an-vagga/${nip}/${vagga}`, ed, first.route);
            }
          }
        }
      }
      for (const n of ls) {
        const book = parts(n)[2] ?? "";
        const num = lead(n);
        if (nik === "dn") {
          if (num) put(index, `dn/${num}`, ed, n.route);
        } else if (nik === "mn") {
          if (num) put(index, `mn/${num}`, ed, n.route);
        } else if (nik === "sn") {
          // Collected pages are linked by the VN_SN table, never by their titles.
          if (ed === "vn") continue;
          const m = n.title.match(/(\d+)\.(\d+)/);
          if (m) put(index, `sn/${Number(m[1])}.${Number(m[2])}`, ed, n.route);
          const names = parens(n.title);
          const bare = bareTitle(n.title);
          for (const p of names.concat(bare && bare.length >= 3 ? [bare] : [])) {
            put(index, `sn-name/${book}/${p}`, ed, n.route);
            put(index, `sn-name/*/${p}`, ed, n.route);
          }
        } else if (nik === "an" && ed === "new") {
          const m = n.title.match(/AN\s*(\d+)\.(\d+)/i);
          const isRange = /AN\s*\d+\.\d+\s*[–-]/.test(n.title);
          if (m && !isRange) {
            const nip = Number(m[1]);
            const sutta = Number(m[2]);
            put(index, `an/${nip}.${sutta}`, ed, n.route);
            const stem = parens(n.title)[0] || bareTitle(n.title);
            const list = anNew.get(book) ?? [];
            list.push({ num: sutta, stem, route: n.route });
            anNew.set(book, list);
            const vag = parts(n)[3];
            if (/^\d+$/.test(vag)) {
              const gkey = `an-vagga/${nip}/${Number(vag)}`;
              cover(index, gkey, n.route);
              put(index, gkey, "new", n.route);
            }
          } else if (m) {
            const vag = parts(n)[3];
            if (/^\d+$/.test(vag)) {
              const gkey = `an-vagga/${Number(m[1])}/${Number(vag)}`;
              cover(index, gkey, n.route);
              put(index, gkey, "new", n.route);
            }
          } else {
            // Vagga-level leaf ("3. Kẻ Ngu (Bālavaggo)") — collected editions
            // and pali keep one page per vagga.
            const vag = parts(n)[3];
            const nip = AN_NIP[book];
            if (nip && /^\d+$/.test(vag)) {
              const gkey = `an-vagga/${nip}/${Number(vag)}`;
              cover(index, gkey, n.route);
              put(index, gkey, "new", n.route);
            }
          }
          for (const p of parens(n.title)) put(index, `an-name/${book}/${p}`, ed, n.route);
        } else if (nik === "an" && ed === "pali") {
          const list = anPali.get(book) ?? [];
          list.push(n);
          anPali.set(book, list);
          // Pali leaves sit inside vagga groups; the group ordinal matches the
          // canon vagga position. Slugged ids ("1-pathamavaggo") are sub-vagga
          // pages — only pure numeric groups carry the canon ordinal.
          const nip = AN_NIP[book];
          const vag = parts(n)[3];
          if (nip && vag && /^\d+$/.test(vag)) {
            put(index, `an-vagga/${nip}/${Number(vag)}`, "pali", n.route);
          }
          // AN1 vaggas 15–16 (Aṭṭhānapāḷi, Ekadhammapāḷi) are folded into the
          // Etadagga peyyāla block in `new` — their pages belong under
          // canon vagga 14.
          if (book === "ekakanipata" && (/^1[56]$/.test(vag ?? "") || n.id === "4-catutthavaggo")) {
            put(index, "an-vagga/1/14", "pali", n.route);
          }
          const bare = bareTitle(n.title);
          for (const p of parens(n.title).concat(bare.length >= 3 ? [bare] : [])) {
            put(index, `an-name/${book}/${p}`, ed, n.route);
          }
        } else if (nik === "kn" && book && (num || bareTitle(n.title).length >= 3)) {
          if (num) put(index, `kn/${book}/${num}`, ed, n.route);
          const names = parens(n.title);
          const bare = bareTitle(n.title);
          for (const p of names.concat(bare.length >= 3 ? [bare] : [])) {
            put(index, `kn-name/${book}/${p}`, ed, n.route);
          }
        } else if (nik === "vinaya") {
          const fam = Object.entries(VIN).find(([token]) => n.route.includes(token))?.[1];
          if (fam) {
            // Only plain-numbered titles carry a cross-edition section number;
            // "Mv 54." counts differently than the pali source's "54.", and
            // pali leaf numbers are local section ordinals that would collide.
            if (ed !== "pali" && num && /^\s*\d/.test(n.title)) put(index, `vin/${fam}/${num}`, ed, n.route);
            const bare = bareTitle(n.title);
            for (const p of parens(n.title).concat(bare.length >= 3 ? [bare] : [])) {
              put(index, `vin-name/${fam}/${p}`, ed, n.route);
            }
          }
        }
      }
    }
  }
  for (const [book, group] of anPali) {
    const nip = AN_NIP[book];
    const news = (anNew.get(book) ?? []).slice().sort((a, b) => a.num - b.num);
    if (!nip || !news.length) continue;
    const pairs = alignStems(
      news.map((item) => item.stem),
      group.map((n) => discourseStem(n.title)),
    );
    for (const [i, j] of pairs) put(index, `an/${nip}.${news[i].num}`, "pali", group[j].route);
  }
  alignPali(cat, index);
  linkVnSn(cat, index);
  linkVnVinaya(cat, index);
  cache.set(cat, index);
  return index;
}

function lookupKeys(node: CatNode, nik: string): string[] {
  const s = parts(node);
  const book = s[2] ?? "";
  const num = lead(node);
  const keys: string[] = [];
  if (nik === "dn" && num) keys.push(`dn/${num}`);
  if (nik === "mn" && num) keys.push(`mn/${num}`);
  if (nik === "sn") {
    const m = node.route.startsWith("vn/") ? null : node.title.match(/(\d+)\.(\d+)/);
    if (m) {
      keys.push(`sn/${Number(m[1])}.${Number(m[2])}`);
      keys.push(`sn-sam/${Number(m[1])}`);
    }
    const bare = bareTitle(node.title);
    for (const p of parens(node.title).concat(bare && bare.length >= 3 ? [bare] : [])) {
      keys.push(`sn-name/${book}/${p}`, `sn-name/*/${p}`);
    }
  }
  if (nik === "an") {
    const m = node.title.match(/AN\s*(\d+)\.(\d+)/i);
    if (m) {
      if (!/AN\s*\d+\.\d+\s*[–-]/.test(node.title)) {
        keys.push(`an/${Number(m[1])}.${Number(m[2])}`);
      }
      const vag = s[3];
      if (vag && /^\d+$/.test(vag)) keys.push(`an-vagga/${Number(m[1])}/${Number(vag)}`);
    }
    for (const p of parens(node.title)) keys.push(`an-name/${book}/${p}`);
  }
  if (nik === "kn" && book) {
    if (num) keys.push(`kn/${book}/${num}`);
    const bare = bareTitle(node.title);
    for (const p of parens(node.title).concat(bare.length >= 3 ? [bare] : [])) {
      keys.push(`kn-name/${book}/${p}`);
    }
  }
  if (nik === "vinaya") {
    const fam = Object.entries(VIN).find(([token]) => node.route.includes(token))?.[1];
    if (fam) {
      if (num && /^\s*\d/.test(node.title) && !node.route.startsWith("pali/"))
        keys.push(`vin/${fam}/${num}`);
      const bare = bareTitle(node.title);
      for (const p of parens(node.title).concat(bare && bare.length >= 3 ? [bare] : [])) {
        keys.push(`vin-name/${fam}/${p}`);
      }
      // A collected page without its own link must not open a book's first page.
      if (!node.route.startsWith("vn/")) keys.push(`vin-kh/${fam}/0`);
    }
  }
  return keys;
}

/** Route of the same sutta in another edition, when that text exists. */
export function parallelEdition(
  cat: Catalog,
  node: CatNode,
  nikaya: string,
  target: Edition,
): string | null {
  const index = buildIndex(cat);
  if (nikaya === "sn") {
    // Never guess by position or name between SN and the collected edition: an
    // unknown page has no parallel rather than a neighbouring sutta.
    if (node.route.startsWith("vn/")) return index.aligned.get(node.route)?.[target] ?? null;
    if (target === "vn") {
      if (node.route.startsWith("new/")) return vnSnPage(node);
      return index.aligned.get(node.route)?.vn ?? null;
    }
    const key = snFixedKey(node);
    const fixed = key ? SN_FIXED[key] : undefined;
    if (fixed && Object.prototype.hasOwnProperty.call(fixed, target)) {
      return fixed[target] ?? null;
    }
  }
  const paired = index.aligned.get(node.route)?.[target];
  if (paired) return paired;
  // Keys this route actually owns in the bridge carry the right offsets for
  // editions that number locally (pali DN/MN vagga numbering, aligned pali AN).
  const owned = (index.keysOf.get(node.route) ?? [])
    .slice()
    .sort((a, b) => keyRank(a) - keyRank(b));
  const keys = owned.length
    ? owned.concat(
        // Drop inferred book-level numbers: editions that number locally
        // (pali DN/MN) already recorded the correct numeric key at index
        // time, so the inferred one would point at the wrong text.
        lookupKeys(node, nikaya).filter((k) => keyRank(k) >= 2 && !owned.includes(k)),
      )
    : lookupKeys(node, nikaya);
  for (const key of keys) {
    const hit = index.bridge.get(key)?.[target];
    if (hit && hit !== node.route) return hit;
  }
  return null;
}

function keyRank(key: string): number {
  if (/^(dn|mn)\/\d+$/.test(key)) return 0;
  if (/^(sn|an)\/\d+\.\d+$/.test(key)) return 0;
  if (key.startsWith("kn/") || key.startsWith("vin/")) return 1;
  if (key.startsWith("vin-kh/") && key.endsWith("/0")) return 6;
  if (
    key.startsWith("an-vagga/") ||
    key.startsWith("sn-pham/") ||
    key.startsWith("kn-vagga/") ||
    key.startsWith("kn-nipata/") ||
    key.startsWith("vin-kh/")
  )
    return 2;
  if (key.startsWith("sn-sam/")) return 3;
  return 5;
}

/** Independent routes that this page covers. A collected phẩm covers every sutta inside it. */
export function canonRoutesFor(cat: Catalog, route: string): string[] {
  // An independent page is its own sidebar row. Name or vagga keys must not
  // pull in other rows: reading position and the current row follow this.
  if (route.startsWith("new/")) return [route];
  const index = buildIndex(cat);
  const rows = index.alignedRows.get(route);
  if (rows) return rows;
  // Unlinked collected pages (SN extras, the colophon of vinaya volume 1) have no row.
  if (route.startsWith(V_SN) || route.startsWith(V_PJ)) return [];
  const keys = [...(index.keysOf.get(route) ?? [])].sort((a, b) => keyRank(a) - keyRank(b));
  const specific = keys.filter((key) => keyRank(key) === 0);
  const out: string[] = [];
  // Specific keys first; fall back to group-level keys when the edition splits
  // a section differently and no exact canon slot exists.
  for (const chosen of specific.length ? [specific, keys] : [keys]) {
    for (const key of chosen) {
      const members = keyRank(key) > 0 ? index.covered.get(key) : undefined;
      if (members?.length) {
        for (const member of members) if (!out.includes(member)) out.push(member);
        continue;
      }
      const canon = index.bridge.get(key)?.new;
      if (canon && !out.includes(canon)) out.push(canon);
    }
    if (out.length) break;
  }
  return out;
}

export function canonOrder<T extends { id: string }>(nikaya: string, nodes: T[]): T[] {
  const order = CANON_GROUPS[nikaya];
  if (!order) return nodes;
  const rank = new Map(order.map((id, i) => [id, i]));
  if (nodes.filter((node) => rank.has(node.id)).length < 2) return nodes;
  return [...nodes].sort((a, b) => {
    const ra = rank.get(a.id);
    const rb = rank.get(b.id);
    if (ra == null && rb == null) return 0;
    if (ra == null) return 1;
    if (rb == null) return -1;
    return ra - rb;
  });
}

/** "Phẩm Giới Uẩn" and "Giới Uẩn (Sīlakkhandhavaggo)" name one section. */
function sectionKey(title: string): string {
  let s = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase();
  s = s.replace(/\([^)]*\)/g, " ");
  s = s.replace(/^\s*\d+[.)]?\s*/, "");
  s = s.replace(/^(pham|chuong|tap|thien|phan|quyen)\s+/, "");
  s = s.replace(/^(pham|chuong|tap|thien|phan|quyen)\s+/, "");
  return s.replace(/[^a-z0-9]+/g, "");
}

function sameSection(a: CatNode, b: CatNode): boolean {
  const left = sectionKey(a.title);
  const right = sectionKey(b.title);
  return left.length >= 4 && left === right;
}

/**
 * A vagga file repeats its own title as the first heading, so the outline
 * has two groups for one section. Keep the outer group and lift the suttas.
 */
export function collapseEcho(node: CatNode): CatNode {
  let children = node.children?.map(collapseEcho) ?? node.children;
  let changed = !!node.children && children!.some((child, i) => child !== node.children![i]);
  for (let guard = 0; guard < 6; guard++) {
    const real = (children ?? []).filter((child) => !isFrontMatter(child));
    const only = real.length === 1 ? real[0] : undefined;
    if (!only || only.path || !only.children?.length || !sameSection(node, only)) break;
    const front = (children ?? []).filter(isFrontMatter);
    children = [...front, ...only.children];
    changed = true;
  }
  if (!changed) return node;
  return { ...node, children, leafCount: undefined };
}

function pruneFront(node: CatNode): CatNode | null {
  if (isFrontMatter(node)) return null;
  const kids = node.children;
  if (!kids?.length) return node;
  const next = kids.map(pruneFront).filter((child): child is CatNode => child !== null);
  if (next.length === kids.length && next.every((child, i) => child === kids[i])) return node;
  if (!next.length && !node.path) return null;
  return { ...node, children: next, leafCount: undefined };
}

/** Independent outline in canon order, without book introductions. */
export function canonVolume(cat: Catalog, nikaya: string): CatNode | null {
  const vol = cat.collections.find((col) => col.id === "new")?.volumes.find((item) => item.id === nikaya);
  if (!vol) return null;
  const children = canonOrder(nikaya, vol.children ?? [])
    .map(pruneFront)
    .filter((child): child is CatNode => child !== null)
    .map(collapseEcho);
  return { ...vol, children, leafCount: undefined };
}
