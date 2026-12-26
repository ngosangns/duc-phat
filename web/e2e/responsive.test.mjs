// Responsive checks at mobile (360x800), tablet (768x1024) and desktop
// (1280x800) against the production build in web/dist.
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { dirname, extname, join, resolve, sep } from "node:path";
import { test, before, after } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

const VIEWPORTS = [
  { name: "mobile", width: 360, height: 800 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1280, height: 800 },
];

const DN1_NEW = "/new/dn/silakkhandhavagga/gioi-uan-silakkhandhavaggo/1";

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

async function resolveFile(rel) {
  const target = resolve(root, rel);
  if (target !== root && !target.startsWith(root + sep)) return null;
  if (await isFile(target)) return target;
  if (!rel) return null;
  for (const suffix of [".html", "/index.html"]) {
    const candidate = target + suffix;
    if (await isFile(candidate)) return candidate;
  }
  return null;
}

let server;
let browser;
let base;

before(async () => {
  assert.ok(await isFile(join(root, "index.html")), "run npm run build first");
  server = createServer(async (req, res) => {
    try {
      const rel = decodeURIComponent(new URL(req.url, "http://localhost").pathname).replace(/^\/+/, "");
      const file = (await resolveFile(rel)) ?? join(root, "index.html");
      res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
      res.end(await readFile(file));
    } catch (err) {
      res.writeHead(500);
      res.end(String(err));
    }
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
});

after(async () => {
  await browser?.close();
  await new Promise((done) => server?.close(done));
});

async function newPage(viewport) {
  const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
  // The comments widget comes from another host; whether it loads in time must not decide our layout checks.
  await page.route("https://comments.gnas.dev/**", (route) => route.abort());
  return page;
}

async function openReader(page, path) {
  await page.goto(base + path, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('.edition-tabs [role="tab"]');
  await page.waitForSelector('#sutta[role="tabpanel"]');
  // ARIA in HTML: neither an article nor an aside may take another role.
  assert.equal(await page.locator("article[role], aside[role]").count(), 0);
  await page.waitForFunction(() => document.querySelector(".sutta-body")?.dataset.live === "1");
}

async function waitPath(page, path) {
  await page.waitForFunction((want) => location.pathname === want, path);
}

function layoutState(page) {
  return page.evaluate(() => {
    const rect = (selector) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return {
        left: r.left,
        right: r.right,
        top: r.top,
        bottom: r.bottom,
        width: r.width,
        height: r.height,
        display: style.display,
        visibility: style.visibility,
      };
    };
    const smallTargets = [];
    for (const el of document.querySelectorAll('a[href], button, input, [role="tab"]')) {
      const r = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || r.width === 0 || r.height === 0) continue;
      if (el.closest("#sutta") || el.classList.contains("toc-scrim") || el.hasAttribute("tabindex") && el.getAttribute("tabindex") === "-1") continue;
      if (el.classList.contains("rtoc-link")) continue;
      if (r.width < 43.5 || r.height < 43.5) {
        smallTargets.push({
          text: (el.textContent ?? "").trim().slice(0, 30),
          tag: el.tagName,
          width: Math.round(r.width * 10) / 10,
          height: Math.round(r.height * 10) / 10,
          cls: el.className?.toString().slice(0, 60),
        });
      }
    }
    return {
      width: window.innerWidth,
      height: window.innerHeight,
      docWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      top: rect(".top"),
      main: rect("main"),
      article: rect("#sutta"),
      nav: rect(".nav-sutta"),
      sidebar: rect(".reader-toc"),
      rtoc: rect("#reader-toc .rtoc"),
      drawerButton: rect(".toc-drawer"),
      cover: rect("a.cover"),
      tocList: rect("#toc-list"),
      filter: rect(".toc-filter"),
      smallTargets,
    };
  });
}

function within(rect, width) {
  assert.ok(rect, "element must exist");
  assert.ok(rect.left >= -1, `left ${rect.left.toFixed(1)} outside viewport`);
  assert.ok(rect.right <= width + 1, `right ${rect.right.toFixed(1)} exceeds ${width}`);
}

test("home shelf fits the viewport at every breakpoint with no horizontal scroll", async () => {
  for (const viewport of VIEWPORTS) {
    const page = await newPage(viewport);
    try {
      await page.goto(base + "/", { waitUntil: "domcontentloaded" });
      await page.waitForSelector("a.cover");
      const state = await layoutState(page);
      assert.ok(state.docWidth <= state.width + 1, `${viewport.name}: document scrollWidth ${state.docWidth} > ${state.width}`);
      assert.ok(state.bodyWidth <= state.width + 1, `${viewport.name}: body scrollWidth ${state.bodyWidth} > ${state.width}`);
      if (state.top) within(state.top, state.width);
      within(state.main, state.width);
      const covers = await page.evaluate(() =>
        [...document.querySelectorAll("a.cover")].map((el) => {
          const r = el.getBoundingClientRect();
          return { left: r.left, right: r.right, width: r.width, height: r.height };
        }),
      );
      assert.equal(covers.length, 6);
      for (const cover of covers) {
        assert.ok(cover.left >= -1 && cover.right <= viewport.width + 1, `${viewport.name}: cover overflows`);
        assert.ok(cover.width >= 44 && cover.height >= 44, `${viewport.name}: cover too small`);
      }
      assert.deepEqual(state.smallTargets, [], `${viewport.name}: tap targets under 44px`);
    } finally {
      await page.close();
    }
  }
});

test("volume toc page fits the viewport and the filter is tappable", async () => {
  for (const viewport of VIEWPORTS) {
    const page = await newPage(viewport);
    try {
      await page.goto(base + "/pali/dn", { waitUntil: "domcontentloaded" });
      await page.waitForSelector("#toc-list");
      const state = await layoutState(page);
      assert.ok(state.docWidth <= state.width + 1, `${viewport.name}: volume scrollWidth ${state.docWidth} > ${state.width}`);
      within(state.top, state.width);
      within(state.tocList, state.width);
      assert.ok(state.filter && state.filter.height >= 43.5, `${viewport.name}: filter target under 44px`);
      assert.deepEqual(state.smallTargets, [], `${viewport.name}: tap targets under 44px`);
    } finally {
      await page.close();
    }
  }
});

test("desktop shows the sticky sidebar and keeps the reader within the viewport", async () => {
  const viewport = VIEWPORTS[2];
  const page = await newPage(viewport);
  try {
    await openReader(page, DN1_NEW);
    const state = await layoutState(page);
    assert.ok(state.docWidth <= state.width + 1, `desktop scrollWidth ${state.docWidth} > ${state.width}`);
    within(state.top, state.width);
    within(state.article, state.width);
    within(state.nav, state.width);
    assert.ok(state.sidebar, "desktop sidebar exists");
    assert.notEqual(state.sidebar.display, "none");
    assert.notEqual(state.sidebar.visibility, "hidden");
    assert.ok(state.sidebar.width >= 200, `desktop sidebar width ${state.sidebar.width}`);
    assert.ok(state.sidebar.left >= -1 && state.sidebar.right <= viewport.width + 1);
    assert.ok(state.rtoc && state.rtoc.height > 100, "desktop sidebar list is visible");
    assert.equal(state.drawerButton?.display, "none", "drawer button is hidden on desktop");
    assert.deepEqual(state.smallTargets, [], "desktop: tap targets under 44px");
  } finally {
    await page.close();
  }
});

test("mobile and tablet use the drawer, return focus to its button and never overflow", async () => {
  for (const viewport of VIEWPORTS.slice(0, 2)) {
    const page = await newPage(viewport);
    try {
      await openReader(page, DN1_NEW);
      let state = await layoutState(page);
      assert.ok(state.docWidth <= state.width + 1, `${viewport.name}: scrollWidth ${state.docWidth} > ${state.width}`);
      within(state.top, state.width);
      within(state.article, state.width);
      within(state.nav, state.width);
      assert.ok(state.drawerButton && state.drawerButton.display !== "none", `${viewport.name}: drawer button visible`);
      assert.ok(state.drawerButton.width >= 43.5 && state.drawerButton.height >= 43.5, `${viewport.name}: drawer button under 44px`);
      assert.ok(
        state.sidebar.visibility === "hidden" || state.sidebar.left >= viewport.width - 1,
        `${viewport.name}: sidebar must start hidden`,
      );

      await page.locator(".toc-drawer").click();
      await page.waitForSelector(".reader-toc.open");
      assert.equal(await page.locator("article[role], aside[role]").count(), 0);
      // Let the slide-in finish before measuring.
      await page.waitForFunction(() => {
        const drawer = document.querySelector(".reader-toc");
        return drawer.getBoundingClientRect().right <= window.innerWidth + 1;
      });
      state = await layoutState(page);
      assert.equal(state.sidebar.visibility, "visible");
      assert.ok(state.sidebar.left >= -1 && state.sidebar.right <= viewport.width + 1, `${viewport.name}: open drawer overflows`);
      assert.ok(state.sidebar.width >= 280, `${viewport.name}: open drawer width ${state.sidebar.width}`);
      assert.ok(state.docWidth <= state.width + 1, `${viewport.name}: open drawer adds scrollWidth`);

      const nextHref = await page.evaluate(() => {
        const links = [...document.querySelectorAll("#reader-toc .rtoc a")];
        const target = links.find((el) => el.getAttribute("href") !== location.pathname && !el.classList.contains("is-missing"));
        return target?.getAttribute("href");
      });
      assert.ok(nextHref, `${viewport.name}: drawer has another entry`);
      await page.locator(`#reader-toc .rtoc a[href="${nextHref}"]`).click();
      await waitPath(page, nextHref);
      await page.waitForFunction(() => !document.querySelector(".reader-toc")?.classList.contains("open"));
      await page.waitForFunction(() => document.activeElement?.classList.contains("toc-drawer"));
      state = await layoutState(page);
      assert.ok(state.docWidth <= state.width + 1, `${viewport.name}: after navigation scrollWidth`);
      const focus = await page.evaluate(() => ({
        tag: document.activeElement?.tagName,
        cls: document.activeElement?.className?.toString() ?? "",
      }));
      assert.equal(focus.tag, "BUTTON");
      assert.match(focus.cls, /toc-drawer/);
    } finally {
      await page.close();
    }
  }
});
