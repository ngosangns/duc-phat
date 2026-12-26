// Runs against the output of `npm run build` (web/dist).
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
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
  assert.match(html, /<article class="paper sutta[^"]*" id="sutta" lang="pi">/);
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

test("every prerendered HTML page has exactly one h1", () => {
  let checked = 0;
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!["assets", "data"].includes(entry.name)) walk(p);
      } else if (p.endsWith(".html")) {
        const html = readFileSync(p, "utf8");
        const count = (html.match(/<h1[\s>]/gi) ?? []).length;
        assert.equal(count, 1, `${p}: ${count} h1 elements`);
        checked++;
      }
    }
  };
  walk(dist);
  assert.ok(checked > 10000, `${checked} pages`);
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
  // No app on a not-found page: only the small inline script that picks the paper.
  assert.ok(!/<script[\s>][^>]*(src|type)=/.test(html), "404 loads no app script");
  assert.equal(html.match(/<script/g)?.length, 1);
  const redirects = readFileSync(join(dist, "_redirects"), "utf8");
  assert.ok(html.includes("tvk-settings"), "404 is painted in the reader's own paper");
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

const sitemapEntries = () => {
  const xml = readFileSync(join(dist, "sitemap.xml"), "utf8");
  return [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]*)<\/lastmod>)?<\/url>/g)].map((m) => ({
    url: m[1],
    lastmod: m[2],
  }));
};

test("every sitemap URL has a real W3C-date lastmod that matches the committed manifest", () => {
  const manifest = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "lastmod.json"), "utf8"));
  const today = new Date().toISOString().slice(0, 10);
  const entries = sitemapEntries();
  for (const { url, lastmod } of entries) {
    assert.match(lastmod ?? "", /^\d{4}-\d{2}-\d{2}$/, url);
    assert.ok(lastmod <= today && lastmod >= "2026-01-01", `${url} lastmod ${lastmod}`);
    const route = url.slice(SITE.length + 1);
    assert.equal(manifest[route]?.[1], lastmod, `${url} lastmod follows the manifest`);
  }
  // dates come from content, not from the build clock: more than one distinct value is not required,
  // but the manifest must hold a content hash for each page
  assert.ok(entries.every(({ url }) => manifest[url.slice(SITE.length + 1)]?.[0]?.length === 12));
});

const hrefs = (html) =>
  [...html.matchAll(/<a\b[^>]*?\shref="(\/[^"#?]*)"/g)].map((m) => decodeURI(m[1]).replace(/^\/+|\/+$/g, ""));

test("every sitemap URL is reachable from the home page through <a href> links in prerendered HTML", () => {
  const targets = new Set(sitemapEntries().map((e) => e.url.slice(SITE.length + 1)));
  const seen = new Set([""]);
  const queue = [""];
  while (queue.length) {
    const route = queue.pop();
    const file = join(dist, route ? `${route}.html` : "index.html");
    if (!existsSync(file)) continue;
    for (const next of hrefs(readFileSync(file, "utf8"))) {
      if (next.startsWith("note/") || seen.has(next)) continue;
      seen.add(next);
      queue.push(next);
    }
  }
  const missing = [...targets].filter((r) => !seen.has(r));
  assert.deepEqual(missing.slice(0, 5), [], `${missing.length} sitemap URLs unreachable`);
});

test("the chain is hierarchical: home -> each volume -> its entries, and sutta pages link up via breadcrumb", () => {
  const home = hrefs(page(""));
  for (const vol of ["pali/dn", "pali/kn", "new/an", "vn/sn"]) assert.ok(home.includes(vol), `home links ${vol}`);
  assert.ok(hrefs(page("pali/kn")).includes("pali/kn/dhammapada"));
  assert.ok(hrefs(page("pali/kn/dhammapada")).includes("pali/kn/dhammapada/5"));
  const up = hrefs(page("pali/kn/dhammapada/5"));
  for (const r of ["", "pali/kn", "pali/kn/dhammapada"]) assert.ok(up.includes(r), `breadcrumb ${r}`);
});

test("reader pages have unique title and description, and state which edition they are", () => {
  const titles = new Map();
  const descriptions = new Map();
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!["assets", "data"].includes(entry.name)) walk(p);
      } else if (p.endsWith(".html") && !["404.html"].includes(entry.name)) {
        const html = readFileSync(p, "utf8");
        if (!html.includes("<!--sutta-->")) continue;
        const t = title(html);
        const d = description(html);
        assert.ok(!titles.has(t), `duplicate title ${t}: ${p} / ${titles.get(t)}`);
        titles.set(t, p);
        // descriptions may repeat only between a page and itself
        assert.ok(!descriptions.has(d), `duplicate description ${d}: ${p} / ${descriptions.get(d)}`);
        descriptions.set(d, p);
        assert.match(html, /<p class="edition-note[^"]*"><strong>(Bản dịch AI|Bản dịch sưu tầm|Pāli gốc)\./, p);
        const text = html.slice(html.indexOf("<!--sutta-->"), html.indexOf("<!--/sutta-->")).replace(/<[^>]+>/g, "").trim();
        assert.ok(text.length > 10, `${p} has sutta text`);
      }
    }
  };
  walk(dist);
  assert.ok(titles.size > 9000);
});

test("Pali, AI and collected editions of one text are separate pages with distinct text", () => {
  const body = (route) => {
    const h = page(route);
    return h.slice(h.indexOf("<!--sutta-->"), h.indexOf("<!--/sutta-->")).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  };
  const pali = body("pali/kn/dhammapada/5");
  const ai = body("new/kn/dhammapada/5");
  assert.notEqual(pali, ai);
  assert.match(pali, /Bālavaggo/);
  assert.match(page("pali/kn/dhammapada/5"), /<strong>Pāli gốc\./);
  assert.match(page("new/kn/dhammapada/5"), /<strong>Bản dịch AI\./);
  assert.match(page("new/kn/dhammapada/5"), /<link rel="canonical" href="https:\/\/phat\.gnas\.dev\/new\/kn\/dhammapada\/5"/);
});

test("every page carries the icons and a social preview, and the files exist", () => {
  for (const route of ["", ...SAMPLES, "vn/dn"]) {
    const html = page(route);
    for (const href of ["/favicon.svg", "/favicon.ico", "/apple-touch-icon.png", "/site.webmanifest"]) {
      assert.ok(html.includes(`href="${href}"`), `${route || "home"} links ${href}`);
    }
    assert.ok(html.includes(`<meta property="og:image" content="${SITE}/og-image.png" />`), `${route || "home"} og:image`);
  }
  assert.ok(readFileSync(join(dist, "404.html"), "utf8").includes('href="/favicon.svg"'), "404 has the icon");
  const manifest = JSON.parse(readFileSync(join(dist, "site.webmanifest"), "utf8"));
  assert.deepEqual(manifest.icons.map((icon) => icon.purpose ?? "any"), ["any", "any", "maskable"]);
  for (const file of ["favicon.svg", "favicon.ico", "apple-touch-icon.png", "og-image.png", ...manifest.icons.map((icon) => icon.src)]) {
    assert.ok(existsSync(join(dist, file)), `dist has ${file}`);
  }
});
