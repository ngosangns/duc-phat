// Runs against the output of `npm run build` (web/dist).
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const SITE = "https://phat.gnas.dev";
const page = (route) => readFileSync(join(dist, route ? `${route}.html` : "index.html"), "utf8");
const tag = (html, re) => html.match(re)?.[1];
const title = (html) => tag(html, /<title>([^<]*)<\/title>/);
const canonical = (html) => tag(html, /<link rel="canonical" href="([^"]*)"/);
const description = (html) => tag(html, /<meta name="description" content="([^"]*)"/);

const SAMPLES = [
  "pali/an/pancakanipata/15/8",
  "pali/kn/dhammapada/5",
  "vn/dn/3",
  "new/dn/silakkhandhavagga/gioi-uan-silakkhandhavaggo/1",
];

test("build output exists", () => {
  assert.ok(existsSync(join(dist, "index.html")), "run npm run build first");
});

test("each sample reader page has its own title, description, self canonical and text", () => {
  const seen = new Set();
  for (const route of SAMPLES) {
    const html = page(route);
    assert.ok(title(html) && title(html) !== "Thư viện Kinh điển", `${route} title`);
    assert.ok(!seen.has(title(html)), `${route} title is unique`);
    seen.add(title(html));
    assert.equal(canonical(html), `${SITE}/${route}`);
    assert.ok(description(html).length > 30, `${route} description`);
    assert.match(html, /<html lang="vi">/);
    const body = html.slice(html.indexOf("<!--sutta-->"), html.indexOf("<!--/sutta-->"));
    assert.ok(body.replace(/<[^>]+>/g, "").trim().length > 80, `${route} has text without JS`);
  }
});

test("pali pages mark their text as Pali and link the translation with hreflang", () => {
  const html = page("pali/kn/dhammapada/5");
  assert.match(html, /<article class="paper sutta" id="sutta" lang="pi">/);
  assert.match(html, /<link rel="alternate" hreflang="pi" href="https:\/\/phat\.gnas\.dev\/pali\/kn\/dhammapada\/5"/);
  assert.match(html, /<link rel="alternate" hreflang="vi" href="https:\/\/phat\.gnas\.dev\/new\/kn\/dhammapada\/5"/);
});

test("volume pages and the home page are prerendered with a canonical", () => {
  assert.equal(canonical(page("vn/dn")), `${SITE}/vn/dn`);
  assert.match(page("vn/dn"), /<h1>[^<]+<\/h1>/);
  const home = readFileSync(join(dist, "index.html"), "utf8");
  assert.equal(canonical(home), `${SITE}/`);
  assert.match(home, /<h1>Thư viện Kinh điển Nam Tông<\/h1>/);
});

test("robots.txt is plain text and names the sitemap", () => {
  const robots = readFileSync(join(dist, "robots.txt"), "utf8");
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, new RegExp(`^Sitemap: ${SITE}/sitemap.xml$`, "m"));
  assert.ok(!robots.includes("<"));
});

test("sitemap.xml lists canonical URLs, none duplicated, under the 50,000 limit", () => {
  const xml = readFileSync(join(dist, "sitemap.xml"), "utf8");
  assert.match(xml, /<urlset /);
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(urls.length > 9000 && urls.length <= 50000, `${urls.length} urls`);
  assert.equal(new Set(urls).size, urls.length);
  for (const route of SAMPLES) assert.ok(urls.includes(`${SITE}/${route}`), route);
  assert.ok(urls.every((u) => u.startsWith(`${SITE}/`) && !u.includes("/note/")));
  // every listed URL has a prerendered page that names itself canonical
  for (const url of urls.filter((_, i) => i % 97 === 0)) {
    const route = url.slice(SITE.length + 1);
    assert.equal(canonical(page(route)), url);
  }
});

test("404.html is a real not-found page and there is no catch-all rewrite", () => {
  const html = readFileSync(join(dist, "404.html"), "utf8");
  assert.match(html, /noindex/);
  assert.ok(!html.includes("<script"));
  const redirects = readFileSync(join(dist, "_redirects"), "utf8");
  assert.ok(!/^\/\*\s/m.test(redirects), "a /* rewrite would turn every URL into 200");
});

test("sutta fragments are not shipped (file-count limit) but pages carry the text", () => {
  assert.ok(!existsSync(join(dist, "data/texts")));
  assert.ok(existsSync(join(dist, "data/catalog.json")));
});

test("/note/* worker: known note is 200 noindex, fake routes are 404", async () => {
  const { default: worker } = await import(pathToFileURL(join(dist, "_worker.js")).href);
  const get = (path) => worker.fetch(new Request(`${SITE}${path}`));
  const ok = await get("/note/pali/an/navakanipata/8");
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get("x-robots-tag"), "noindex");
  assert.equal((await get("/note/pali/an/navakanipata/99999")).status, 404);
  assert.equal((await get("/note/not-real-xyz")).status, 404);
  const slash = await get("/note/pali/an/navakanipata/8/");
  assert.equal(slash.status, 301);
  const routes = JSON.parse(readFileSync(join(dist, "_routes.json"), "utf8"));
  assert.deepEqual(routes.include, ["/note/*"]);
});
