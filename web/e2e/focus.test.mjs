// Browser checks for edition-switch focus, tab semantics and sidebar highlight
// against the production build in web/dist. Run `npm run build` first.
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
  browser = await chromium.launch({ channel: "chrome" });
});

after(async () => {
  await browser?.close();
  await new Promise((done) => server?.close(done));
});

async function open(path, viewport) {
  const page = await browser.newPage({ viewport: viewport ?? { width: 1280, height: 900 } });
  await page.goto(base + path, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('.edition-tabs [role="tab"]');
  await page.waitForSelector('#sutta[role="tabpanel"]');
  await page.waitForFunction(() => document.querySelector(".sutta-body")?.dataset.live === "1");
  return page;
}

async function waitPath(page, path) {
  await page.waitForFunction((want) => location.pathname === want, path);
}

function tabState(page) {
  return page.evaluate(() => {
    const tabs = [...document.querySelectorAll(".edition-tabs > *")];
    const selected = tabs.filter((el) => el.getAttribute("aria-selected") === "true");
    const active = document.activeElement;
    const sideActive = [...document.querySelectorAll("#reader-toc .rtoc a.active")];
    const sideCurrent = [...document.querySelectorAll('#reader-toc .rtoc a[aria-current="page"]')];
    const panel = document.getElementById("sutta");
    return {
      path: location.pathname,
      selected: selected.map((el) => el.textContent.trim()),
      tabs: tabs.map((el) => ({
        id: el.id,
        text: el.textContent.trim(),
        tag: el.tagName,
        role: el.getAttribute("role"),
        selected: el.getAttribute("aria-selected"),
        tabindex: el.getAttribute("tabindex"),
        controls: el.getAttribute("aria-controls"),
        href: el.getAttribute("href"),
      })),
      focus: active
        ? {
            tag: active.tagName,
            text: (active.textContent ?? "").trim(),
            role: active.getAttribute("role"),
            selected: active.getAttribute("aria-selected"),
            tabindex: active.getAttribute("tabindex"),
            href: active.getAttribute("href"),
            id: active.id,
            inTabs: !!active.closest(".edition-tabs"),
            focusVisible: active.matches(":focus-visible"),
          }
        : null,
      sideActive: sideActive.map((el) => ({ text: el.textContent.trim(), href: el.getAttribute("href") })),
      sideCurrent: sideCurrent.map((el) => ({ text: el.textContent.trim(), href: el.getAttribute("href") })),
      panel: panel
        ? {
            role: panel.getAttribute("role"),
            tabindex: panel.getAttribute("tabindex"),
            labelledby: panel.getAttribute("aria-labelledby"),
            tablist: document.querySelector(".edition-tabs")?.getAttribute("role"),
          }
        : null,
    };
  });
}

const DN1_NEW = "/new/dn/silakkhandhavagga/gioi-uan-silakkhandhavaggo/1";
const DN1_PALI = "/pali/dn/silakkhandhavagga/1";
const DN1_NOTE_PALI = "/note/pali/dn/silakkhandhavagga/1";
const DN2_NEW = "/new/dn/silakkhandhavagga/gioi-uan-silakkhandhavaggo/2";
const DN2_PALI = "/pali/dn/silakkhandhavagga/2";
const DN2_VN = "/vn/dn/2";

test("clicking an edition tab keeps focus on that tab and moves the sidebar current item", async () => {
  const page = await open(DN1_NEW);
  try {
    await page.locator('.edition-tabs [role="tab"]', { hasText: "Tiếng Pali gốc" }).click();
    await waitPath(page, DN1_PALI);
    let state = await tabState(page);
    assert.deepEqual(state.selected, ["Tiếng Pali gốc"]);
    assert.equal(state.focus?.tag, "A");
    assert.equal(state.focus?.role, "tab");
    assert.equal(state.focus?.selected, "true");
    assert.equal(state.focus?.text, "Tiếng Pali gốc");
    assert.equal(state.focus?.href, DN1_PALI);
    assert.equal(state.focus?.inTabs, true);
    assert.deepEqual(
      state.tabs.filter((tab) => tab.tabindex === "0").map((tab) => tab.text),
      ["Tiếng Pali gốc"],
    );
    assert.equal(state.sideActive.length, 1);
    assert.equal(state.sideActive[0].href, DN1_PALI);
    assert.deepEqual(state.sideCurrent.map((item) => item.href), [DN1_PALI]);

    await page.locator('.edition-tabs [role="tab"]', { hasText: "Giải nghĩa" }).click();
    await waitPath(page, DN1_NOTE_PALI);
    state = await tabState(page);
    assert.deepEqual(state.selected, ["Giải nghĩa"]);
    assert.equal(state.focus?.text, "Giải nghĩa");
    assert.equal(state.focus?.selected, "true");
    assert.equal(state.sideActive.length, 1);
    assert.equal(state.sideActive[0].href, DN1_NOTE_PALI);
    assert.deepEqual(state.sideCurrent.map((item) => item.href), [DN1_NOTE_PALI]);
  } finally {
    await page.close();
  }
});

test("keyboard arrows roam the tablist, Enter switches and Tab reaches the reading panel", async () => {
  const page = await open(DN2_NEW);
  try {
    let state = await tabState(page);
    assert.equal(state.panel?.tablist, "tablist");
    assert.equal(state.panel?.role, "tabpanel");
    assert.equal(state.panel?.tabindex, "0");
    assert.deepEqual(state.tabs.map((tab) => tab.tabindex), ["0", "-1", "-1", "-1"]);
    const selectedTab = state.tabs.find((tab) => tab.selected === "true");
    assert.equal(selectedTab?.controls, "sutta");
    assert.equal(selectedTab?.role, "tab");
    assert.equal(state.panel?.labelledby, selectedTab?.id);

    await page.locator('.edition-tabs [aria-selected="true"]').focus();
    await page.keyboard.press("ArrowRight");
    state = await tabState(page);
    assert.equal(state.path, DN2_NEW, "ArrowRight in the tablist must not change the sutta");
    assert.equal(state.focus?.text, "Bản dịch sưu tầm");
    assert.equal(state.tabs.find((tab) => tab.text === "Bản dịch sưu tầm")?.tabindex, "0");
    assert.deepEqual(state.selected, ["Bản dịch AI"]);

    await page.keyboard.press("ArrowRight");
    state = await tabState(page);
    assert.equal(state.focus?.text, "Tiếng Pali gốc");
    assert.equal(state.path, DN2_NEW);
    assert.equal(state.focus?.tabindex, "0");

    await page.keyboard.press("Enter");
    await waitPath(page, DN2_PALI);
    state = await tabState(page);
    assert.deepEqual(state.selected, ["Tiếng Pali gốc"]);
    assert.equal(state.focus?.text, "Tiếng Pali gốc");
    assert.equal(state.focus?.selected, "true");
    assert.equal(state.focus?.focusVisible, true);
    assert.equal(state.sideActive.length, 1);
    assert.equal(state.sideActive[0].href, DN2_PALI);

    await page.keyboard.press("Tab");
    state = await tabState(page);
    assert.equal(state.focus?.id, "sutta");
    assert.equal(state.focus?.role, "tabpanel");

    await page.keyboard.press("ArrowLeft");
    await waitPath(page, "/pali/dn/silakkhandhavagga/1");
    state = await tabState(page);
    assert.equal(state.focus?.id, "sutta", "ArrowLeft in the reading panel should turn the page, not move tab focus");
    assert.equal(state.sideActive.length, 1);
  } finally {
    await page.close();
  }
});

test("Space activates a focused tab and focus stays on the selected tab", async () => {
  const page = await open(DN2_NEW);
  try {
    await page.locator('.edition-tabs [aria-selected="true"]').focus();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Space");
    await waitPath(page, DN2_VN);
    const state = await tabState(page);
    assert.deepEqual(state.selected, ["Bản dịch sưu tầm"]);
    assert.equal(state.focus?.text, "Bản dịch sưu tầm");
    assert.equal(state.focus?.selected, "true");
    assert.equal(state.focus?.focusVisible, true);
    assert.equal(state.sideActive.length, 1);
    assert.equal(state.sideActive[0].href, DN2_VN);
  } finally {
    await page.close();
  }
});

test("grouped edition pages highlight one sidebar item and keep sidebar focus across navigation", async () => {
  const page = await open("/new/an/catukkanipata/1/an-4-1-chung-ngo-anubuddhasuttam");
  try {
    await page.locator('.edition-tabs [role="tab"]', { hasText: "Tiếng Pali gốc" }).click();
    await waitPath(page, "/pali/an/catukkanipata/1/1");
    let state = await tabState(page);
    assert.equal(state.focus?.text, "Tiếng Pali gốc");
    assert.equal(state.sideActive.length, 1, "only one sidebar link may be active");
    assert.equal(state.sideCurrent.length, 1, "only one sidebar link may carry aria-current");
    assert.equal(state.sideActive[0].href, "/pali/an/catukkanipata/1/1");
    assert.equal(state.sideCurrent[0].href, "/pali/an/catukkanipata/1/1");

    await page.goto(base + "/new/an/dukanipata/12/an-2-137", { waitUntil: "domcontentloaded" });
    await page.waitForSelector('#sutta[role="tabpanel"]');
    await page.waitForFunction(() => document.querySelector(".sutta-body")?.dataset.live === "1");
    await page.locator('.edition-tabs [role="tab"]', { hasText: "Tiếng Pali gốc" }).click();
    await waitPath(page, "/pali/an/dukanipata/12");
    state = await tabState(page);
    assert.equal(state.sideActive.length, 1, "grouped pali page must highlight one sidebar item");
    assert.equal(state.sideCurrent.length, 1);
    const visible = await page.evaluate(() => {
      const scroller = document.querySelector("#reader-toc .rtoc");
      const active = document.querySelector("#reader-toc .rtoc a.active");
      if (!scroller || !active) return false;
      const pane = scroller.getBoundingClientRect();
      const row = active.getBoundingClientRect();
      return row.top >= pane.top && row.bottom <= pane.bottom;
    });
    assert.equal(visible, true, "the single active sidebar item sits inside the sidebar viewport");

    await page.goto(base + "/new/an/catukkanipata/1/an-4-1-chung-ngo-anubuddhasuttam", { waitUntil: "domcontentloaded" });
    await page.waitForSelector('#sutta[role="tabpanel"]');
    await page.waitForFunction(() => document.querySelector(".sutta-body")?.dataset.live === "1");
    await page.locator("#reader-toc .rtoc a.active").focus();
    await page.keyboard.press("Tab");
    const focusedHref = await page.evaluate(() => document.activeElement?.getAttribute("href"));
    await page.keyboard.press("Enter");
    await waitPath(page, focusedHref);
    state = await tabState(page);
    assert.equal(state.focus?.href, focusedHref);
    assert.equal(
      await page.evaluate(() => !!document.activeElement?.closest("#reader-toc")),
      true,
    );
    const activeText = await page.evaluate(() => document.querySelector("#reader-toc .rtoc a.active")?.textContent.trim());
    assert.equal(state.focus?.text, activeText);
    assert.equal(state.sideActive.length, 1);
    assert.equal(state.sideCurrent.length, 1);
    assert.equal(state.sideActive[0].href, focusedHref);
  } finally {
    await page.close();
  }
});

test("mobile tab bar keeps focus after switching and updates one sidebar current item", async () => {
  const page = await open(DN1_NEW, { width: 390, height: 844 });
  try {
    await page.locator('.edition-tabs [role="tab"]', { hasText: "Tiếng Pali gốc" }).click();
    await waitPath(page, DN1_PALI);
    const state = await tabState(page);
    assert.deepEqual(state.selected, ["Tiếng Pali gốc"]);
    assert.equal(state.focus?.text, "Tiếng Pali gốc");
    assert.equal(state.focus?.selected, "true");
    assert.equal(state.sideActive.length, 1);
    assert.equal(state.sideActive[0].href, DN1_PALI);
    assert.deepEqual(state.sideCurrent.map((item) => item.href), [DN1_PALI]);
  } finally {
    await page.close();
  }
});

test("mobile drawer moves focus to the drawer button after keyboard navigation closes it", async () => {
  const page = await open(DN1_NEW, { width: 390, height: 844 });
  try {
    await page.locator(".toc-drawer").click();
    await page.waitForSelector(".reader-toc.open");
    await page.locator("#reader-toc .rtoc a").nth(1).focus();
    const nextHref = await page.evaluate(() => document.activeElement?.getAttribute("href"));
    await page.keyboard.press("Enter");
    await waitPath(page, nextHref);
    const state = await tabState(page);
    assert.equal(state.sideActive.length, 1);
    assert.equal(state.sideActive[0].href, nextHref);
    assert.equal(state.focus?.tag, "BUTTON");
    assert.equal(
      await page.evaluate(() => document.querySelector(".reader-toc")?.classList.contains("open")),
      false,
    );
  } finally {
    await page.close();
  }
});

test("home keeps one h1 after hydration and cover links name their visible text", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    await page.goto(base + "/", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("a.cover");
    const state = await page.evaluate(() => ({
      h1: [...document.querySelectorAll("h1")].map((el) => el.textContent.trim()),
      covers: [...document.querySelectorAll("a.cover")].map((el) => ({
        label: el.getAttribute("aria-label"),
        visible: [...el.querySelectorAll(".cover-pali, .cover-title, .cover-meta")]
          .map((part) => part.textContent.replace(/\s+/g, " ").trim())
          .filter(Boolean),
      })),
    }));
    assert.equal(state.h1.length, 1);
    assert.equal(state.h1[0], "Thư viện Kinh điển Nam Tông");
    assert.equal(state.covers.length, 6);
    for (const cover of state.covers) {
      assert.equal(cover.label, null, "cover links must take their name from visible text");
      assert.ok(cover.visible.length >= 2, "cover shows the volume title and count");
    }
  } finally {
    await page.close();
  }
});

test("reader pages without a fragment h1 keep exactly one h1 after hydration", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    await page.goto(base + "/new/dn/mahavagga/mo-dau", { waitUntil: "domcontentloaded" });
    await page.waitForSelector('#sutta[role="tabpanel"]');
    await page.waitForFunction(() => document.querySelector(".sutta-body")?.dataset.live === "1");
    const h1 = await page.evaluate(() =>
      [...document.querySelectorAll("h1")].map((el) => el.textContent.trim()),
    );
    assert.deepEqual(h1, ["Mở đầu"]);
  } finally {
    await page.close();
  }
});

test("comments mount the native giscusflare module instead of an iframe", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    await page.route("https://comments.sang.id.vn/native.css", (route) =>
      route.fulfill({ status: 200, contentType: "text/css", body: "" }),
    );
    await page.route("https://comments.sang.id.vn/native.js", (route) =>
      route.fulfill({
        status: 200,
        contentType: "text/javascript",
        body: `export function mountComments(target, options) {
          window.__comments = { service: options.service, page: options.page, appearance: options.appearance };
          target.textContent = "native comments";
          return { updateAppearance(next) { window.__comments.appearance = { ...window.__comments.appearance, ...next }; }, replacePage(next) { window.__comments.page = next; }, dispose() {} };
        }`,
      }),
    );
    await page.goto(base + DN1_NOTE_PALI, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => window.__comments && window.__comments.page);
    const state = await page.evaluate(() => ({
      comments: window.__comments,
      slot: document.getElementById("phat-comments")?.textContent,
      iframe: Boolean(document.querySelector("iframe.giscus-frame")),
      loader: Boolean(document.querySelector('script[data-repo]')),
    }));
    assert.equal(state.comments.service, "https://comments.sang.id.vn");
    assert.equal(state.comments.page.repo, "ngosangns/phat.gnas.dev-comments");
    assert.equal(state.comments.page.term, "note/pali/dn/silakkhandhavagga/1");
    assert.equal(state.comments.page.strict, true);
    assert.equal(state.comments.page.origin, `${base}${DN1_NOTE_PALI}`);
    assert.equal(state.slot, "native comments");
    assert.equal(state.iframe, false);
    assert.equal(state.loader, false);
  } finally {
    await page.close();
  }
});

function visibleSidebarLinks(page) {
  return page.evaluate(() =>
    [...document.querySelectorAll("#reader-toc .rtoc a")]
      .filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      })
      .map((el) => ({
        href: el.getAttribute("href"),
        text: el.textContent.replace(/\s+/g, " ").trim(),
      })),
  );
}

async function pickSecondSidebarItem(page) {
  const path = await page.evaluate(() => location.pathname);
  const links = await visibleSidebarLinks(page);
  assert.ok(links.length >= 3, "sidebar has at least three visible items");
  const target = links[1];
  assert.ok(target.href, "second sidebar item links to a page");
  assert.notEqual(target.href, path, "second sidebar item points at its own page, not the current page");
  const before = await page.evaluate(() => ({
    title: document.title,
    heading: document.querySelector("#sutta h1")?.textContent.trim(),
  }));
  await page.locator(`#reader-toc .rtoc a[href="${target.href}"]`).first().click();
  await waitPath(page, target.href);
  await page.waitForFunction(
    ([href, oldHeading]) => {
      const active = [...document.querySelectorAll('#reader-toc .rtoc a[aria-current="page"]')];
      const heading = document.querySelector("#sutta h1")?.textContent.trim();
      return active.length === 1 && active[0]?.getAttribute("href") === href && !!heading && heading !== oldHeading;
    },
    [target.href, before.heading],
  );
  const state = await tabState(page);
  const after = await page.evaluate(() => ({
    title: document.title,
    heading: document.querySelector("#sutta h1")?.textContent.trim(),
  }));
  assert.notEqual(after.title, before.title, "page title changes with the selected sidebar item");
  assert.notEqual(after.heading, before.heading, "article heading changes with the selected sidebar item");
  assert.deepEqual(state.sideActive.map((el) => el.href), [target.href]);
  assert.deepEqual(state.sideCurrent.map((el) => el.href), [target.href]);
  assert.equal(state.focus?.tag !== "BODY", true, "sidebar click does not drop focus to body");
}

test("grouped Pali edition page keeps an own-page sidebar and selects another item", async () => {
  const page = await open("/new/an/ekakanipata/1/an-1-5");
  try {
    await page.locator('.edition-tabs [role="tab"]', { hasText: "Tiếng Pali gốc" }).click();
    await waitPath(page, "/pali/an/ekakanipata/1");
    let state = await tabState(page);
    assert.deepEqual(state.selected, ["Tiếng Pali gốc"]);
    assert.deepEqual(state.sideActive.map((el) => el.href), ["/pali/an/ekakanipata/1"]);
    assert.deepEqual(state.sideCurrent.map((el) => el.href), ["/pali/an/ekakanipata/1"]);
    await pickSecondSidebarItem(page);
    state = await tabState(page);
    assert.deepEqual(state.selected, ["Tiếng Pali gốc"]);
  } finally {
    await page.close();
  }
});

test("grouped collected edition page keeps an own-page sidebar and selects another item", async () => {
  const page = await open("/new/an/ekakanipata/1/an-1-5");
  try {
    await page.locator('.edition-tabs [role="tab"]', { hasText: "Bản dịch sưu tầm" }).click();
    await waitPath(page, "/vn/an/chuong-i-chuong-mot-phap/i");
    let state = await tabState(page);
    assert.deepEqual(state.selected, ["Bản dịch sưu tầm"]);
    assert.deepEqual(state.sideActive.map((el) => el.href), ["/vn/an/chuong-i-chuong-mot-phap/i"]);
    assert.deepEqual(state.sideCurrent.map((el) => el.href), ["/vn/an/chuong-i-chuong-mot-phap/i"]);
    await pickSecondSidebarItem(page);
    state = await tabState(page);
    assert.deepEqual(state.selected, ["Bản dịch sưu tầm"]);
  } finally {
    await page.close();
  }
});

test("commentary tab keeps its sidebar items clickable and marks the chosen item", async () => {
  const page = await open("/new/an/ekakanipata/1/an-1-5");
  try {
    await page.locator('.edition-tabs [role="tab"]', { hasText: "Giải nghĩa" }).click();
    await waitPath(page, "/note/new/an/ekakanipata/1/an-1-5");
    let state = await tabState(page);
    assert.deepEqual(state.selected, ["Giải nghĩa"]);
    assert.deepEqual(state.sideActive.map((el) => el.href), ["/note/new/an/ekakanipata/1/an-1-5"]);
    assert.deepEqual(state.sideCurrent.map((el) => el.href), ["/note/new/an/ekakanipata/1/an-1-5"]);
    const path = await page.evaluate(() => location.pathname);
    const links = await visibleSidebarLinks(page);
    assert.ok(links.length >= 3);
    assert.notEqual(links[1].href, path);
    const beforeTitle = await page.evaluate(() => document.title);
    await page.locator(`#reader-toc .rtoc a[href="${links[1].href}"]`).first().click();
    await waitPath(page, links[1].href);
    await page.waitForFunction(
      ([href, oldTitle]) => location.pathname === href && document.title !== oldTitle,
      [links[1].href, beforeTitle],
    );
    state = await tabState(page);
    assert.deepEqual(state.selected, ["Giải nghĩa"]);
    assert.deepEqual(state.sideActive.map((el) => el.href), [links[1].href]);
    assert.deepEqual(state.sideCurrent.map((el) => el.href), [links[1].href]);
  } finally {
    await page.close();
  }
});
