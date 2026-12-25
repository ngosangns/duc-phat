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
  browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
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

async function waitFocus(page, text) {
  await page.waitForFunction((want) => document.activeElement?.textContent.trim() === want, text);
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
    await waitFocus(page, "Bản dịch sưu tầm");
    state = await tabState(page);
    assert.equal(state.path, DN2_NEW, "ArrowRight in the tablist must not change the sutta");
    assert.equal(state.focus?.text, "Bản dịch sưu tầm");
    assert.equal(state.tabs.find((tab) => tab.text === "Bản dịch sưu tầm")?.tabindex, "0");
    assert.deepEqual(state.selected, ["Bản dịch AI"]);

    await page.keyboard.press("ArrowRight");
    await waitFocus(page, "Tiếng Pali gốc");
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
    await waitFocus(page, "Bản dịch sưu tầm");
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
    // The sidebar scrolls to the row one frame after the route changes.
    await page.waitForFunction(() => {
      const scroller = document.querySelector("#reader-toc .rtoc");
      const active = document.querySelector("#reader-toc .rtoc a.active");
      if (!scroller || !active) return false;
      const pane = scroller.getBoundingClientRect();
      const row = active.getBoundingClientRect();
      return row.top >= pane.top && row.bottom <= pane.bottom;
    }, undefined, { timeout: 5000 });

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
    // The drawer closes and hands focus back after the route has changed.
    await waitClosed(page);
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

const WIDGET_STUB = `(() => {
  const slot = document.getElementById("garrul");
  window.__mounts = [...(window.__mounts || []), { ...slot.dataset }];
  slot.textContent = "bình luận";
})();`;

test("comments load only when reached and follow the page", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    let requests = 0;
    await page.route("https://comments.gnas.dev/embed.js", (route) => {
      requests += 1;
      return route.fulfill({ status: 200, contentType: "text/javascript", body: WIDGET_STUB });
    });
    await page.goto(base + DN1_PALI, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#comments #garrul", { state: "attached" });
    await page.waitForFunction(() => document.querySelector(".sutta-body")?.dataset.live === "1");
    assert.equal(requests, 0, "nothing is fetched before the reader reaches the comments");
    await page.locator("#comments").scrollIntoViewIfNeeded();
    await page.waitForFunction(() => window.__mounts?.length === 1);
    const [first] = await page.evaluate(() => window.__mounts);
    assert.equal(first.slug, `phat${DN1_PALI}`);
    assert.equal(first.lang, "vi");
    assert.equal(first.api, "https://comments.gnas.dev");
    assert.equal(first.url, `${base}${DN1_PALI}`);
    await page.locator('#comments a[href="/quyen-rieng-tu"]').waitFor();
    await page.locator('a[rel="next"]').last().click();
    await page.waitForFunction((from) => location.pathname !== from, DN1_PALI);
    await page.waitForFunction(() => `/${document.querySelector(".sutta-body")?.dataset.page}` === location.pathname);
    assert.equal(requests, 1, "the next sutta does not load comments before they are reached");
    await page.locator("#comments").scrollIntoViewIfNeeded();
    await page.waitForFunction(() => window.__mounts?.length === 2);
    const second = await page.evaluate(() => ({ slug: window.__mounts[1].slug, path: location.pathname }));
    assert.equal(second.slug, `phat${second.path}`);
    assert.equal(await page.locator("#garrul").count(), 1);
  } finally {
    await page.close();
  }
});

test("the page works and says so when the comment service is down", async () => {
  const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
  try {
    await page.route("https://comments.gnas.dev/**", (route) => route.abort());
    await page.goto(base + DN1_NOTE_PALI, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.querySelector(".sutta-body")?.dataset.live === "1");
    await page.locator("#comments").scrollIntoViewIfNeeded();
    await page.getByText("Không tải được phần bình luận.").waitFor();
    await page.getByRole("button", { name: "Thử lại" }).waitFor();
  } finally {
    await page.close();
  }
});

function sidebarRows(page) {
  return page.evaluate(() =>
    [...document.querySelectorAll("#reader-toc .rtoc a, #reader-toc .rtoc .rtoc-link")]
      .filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      })
      .map((el) => ({
        href: el.getAttribute("href"),
        text: el.querySelector(".rtoc-title")?.textContent.replace(/\s+/g, " ").trim(),
        current: el.getAttribute("aria-current") === "page",
      })),
  );
}

const AN_NEW = "/new/an/ekakanipata/1/an-1-5";

async function switchTab(page, label) {
  await page.locator('.edition-tabs [role="tab"]', { hasText: label }).click();
}

async function sidebarTitles(page) {
  return (await sidebarRows(page)).map((row) => row.text);
}

test("sidebar keeps the AI outline in every edition and points rows at the edition's own pages", async () => {
  const page = await open(AN_NEW);
  try {
    const ai = await sidebarRows(page);
    assert.ok(ai.length >= 3, "AI sidebar has at least three visible rows");
    const aiTitles = ai.map((row) => row.text);
    for (const [label, prefix] of [
      ["Tiếng Pali gốc", "/pali/"],
      ["Bản dịch sưu tầm", "/vn/"],
      ["Giải nghĩa", "/note/"],
      ["Bản dịch AI", "/new/"],
    ]) {
      await switchTab(page, label);
      await page.waitForFunction((want) => location.pathname.startsWith(want), prefix);
      const rows = await sidebarRows(page);
      assert.deepEqual(rows.map((row) => row.text), aiTitles, `${label}: same sidebar titles and order`);
      for (const row of rows.filter((item) => item.href)) {
        assert.ok(row.href.startsWith(prefix), `${label}: row ${row.href} targets this edition`);
      }
      const state = await tabState(page);
      assert.equal(state.sideActive.length, 1, `${label}: one active row`);
      assert.equal(state.sideCurrent.length, 1, `${label}: one aria-current row`);
    }
  } finally {
    await page.close();
  }
});

test("switching edition keeps the current outline item and the sidebar item stays put", async () => {
  const page = await open(AN_NEW);
  try {
    const before = (await sidebarRows(page)).find((row) => row.current);
    assert.ok(before, "AI page marks a current row");
    for (const label of ["Tiếng Pali gốc", "Bản dịch sưu tầm", "Giải nghĩa", "Bản dịch AI"]) {
      await switchTab(page, label);
      await page.waitForFunction(
        (want) => document.querySelector('#reader-toc .rtoc [aria-current="page"] .rtoc-title')?.textContent.trim() === want,
        before.text,
      );
      const state = await tabState(page);
      assert.deepEqual(state.selected, [label]);
      assert.equal(state.focus?.text, label, "focus stays on the chosen tab");
      assert.deepEqual(
        state.tabs.filter((tab) => tab.tabindex === "0").map((tab) => tab.text),
        [label],
        "roving tabindex follows the chosen tab",
      );
      assert.equal(state.sideCurrent.length, 1);
    }
  } finally {
    await page.close();
  }
});

async function pickSidebarItem(page, index) {
  const path = await page.evaluate(() => location.pathname);
  const rows = (await sidebarRows(page)).filter((row) => row.href);
  assert.ok(rows.length > index, "sidebar has enough linked rows");
  const target = rows[index];
  assert.notEqual(target.href, path, "target row points at another page");
  const before = await page.evaluate(() => document.querySelector("#sutta h1")?.textContent.trim());
  await page.locator(`#reader-toc .rtoc a[href="${target.href}"]`).first().click();
  await waitPath(page, target.href);
  await page.waitForFunction(
    ([title, oldHeading]) => {
      const cur = [...document.querySelectorAll('#reader-toc .rtoc a[aria-current="page"] .rtoc-title')];
      const heading = document.querySelector("#sutta h1")?.textContent.trim();
      // Commentary pages share one heading, so only the row and path identify the page.
      const note = location.pathname.startsWith("/note/");
      return cur.length === 1 && cur[0].textContent.trim() === title && !!heading && (note || heading !== oldHeading);
    },
    [target.text, before],
  );
  const state = await tabState(page);
  assert.equal(state.sideActive.length, 1);
  assert.equal(state.sideCurrent.length, 1);
  assert.notEqual(state.focus?.tag, "BODY", "sidebar click does not drop focus to body");
  return target;
}

for (const [label, prefix, edition] of [
  ["Tiếng Pali gốc", "/pali/", "Tiếng Pali gốc"],
  ["Bản dịch sưu tầm", "/vn/", "Bản dịch sưu tầm"],
  ["Giải nghĩa", "/note/", "Giải nghĩa"],
]) {
  test(`${label}: sidebar rows open their own page, highlight that row and keep the tab`, async () => {
    const page = await open("/new/dn/silakkhandhavagga/gioi-uan-silakkhandhavaggo/1");
    try {
      await switchTab(page, label);
      await page.waitForFunction((want) => location.pathname.startsWith(want), prefix);
      for (const index of [1, 2]) {
        const target = await pickSidebarItem(page, index);
        assert.ok(target.href.startsWith(prefix));
        const state = await tabState(page);
        assert.deepEqual(state.selected, [edition]);
        assert.equal((await sidebarRows(page)).find((row) => row.current)?.text, target.text);
      }
      // Switching edition afterwards keeps this item.
      const kept = (await sidebarRows(page)).find((row) => row.current).text;
      await switchTab(page, "Bản dịch AI");
      await page.waitForFunction(() => location.pathname.startsWith("/new/"));
      assert.equal((await sidebarRows(page)).find((row) => row.current)?.text, kept);
    } finally {
      await page.close();
    }
  });
}

test("grouped pali page: picked sidebar row stays current across edition switches and the counter matches the outline", async () => {
  const page = await open(AN_NEW);
  try {
    const titles = await sidebarTitles(page);
    await switchTab(page, "Tiếng Pali gốc");
    await page.waitForFunction(() => location.pathname.startsWith("/pali/"));
    const rows = (await sidebarRows(page)).filter((row) => row.href);
    const grouped = rows.find((row, i) => i > 0 && rows.slice(0, i).some((prev) => prev.href === row.href));
    if (grouped) {
      await page.locator(`#reader-toc .rtoc a[href="${grouped.href}"]`, { hasText: grouped.text }).first().click();
      await page.waitForFunction(
        (want) => document.querySelector('#reader-toc .rtoc [aria-current="page"] .rtoc-title')?.textContent.trim() === want,
        grouped.text,
      );
      await switchTab(page, "Bản dịch AI");
      await page.waitForFunction(() => location.pathname.startsWith("/new/"));
      assert.equal((await sidebarRows(page)).find((row) => row.current)?.text, grouped.text);
    }
    const pos = await page.evaluate(() => document.querySelector(".nav-sutta .pos")?.textContent ?? "");
    const leafCount = await page.evaluate(
      () => document.querySelectorAll("#reader-toc .rtoc li > a, #reader-toc .rtoc li > .rtoc-link").length,
    );
    assert.match(pos, /^\d+(–\d+)? \/ \d+$/);
    assert.equal(Number(pos.split("/")[1]), leafCount, "counter total equals the sidebar's leaf rows");
    assert.ok(titles.length >= 3);
  } finally {
    await page.close();
  }
});

const drawerState = (page) =>
  page.evaluate(() => {
    const aside = document.getElementById("reader-toc");
    const active = document.activeElement;
    return {
      open: aside.classList.contains("open"),
      role: aside.getAttribute("role"),
      modal: aside.getAttribute("aria-modal"),
      label: aside.getAttribute("aria-label"),
      expanded: document.querySelector(".toc-drawer").getAttribute("aria-expanded"),
      focusInDrawer: aside.contains(active),
      focusIsToggle: active.classList.contains("toc-drawer"),
      focusCurrent: active.getAttribute("aria-current"),
      scrollLocked: getComputedStyle(document.body).overflow === "hidden" || getComputedStyle(document.documentElement).overflow === "hidden",
    };
  });

async function openDrawer(page) {
  await page.locator(".toc-drawer").click();
  await page.waitForFunction(() => document.getElementById("reader-toc").contains(document.activeElement));
}

async function waitClosed(page) {
  await page.waitForFunction(() => !document.getElementById("reader-toc").classList.contains("open"));
  await page.waitForFunction(() => document.activeElement?.classList.contains("toc-drawer"));
}

test("mobile drawer is a modal dialog: current row focused, focus trapped, Escape and close button return focus", async () => {
  const page = await open(DN2_NEW, { width: 390, height: 844 });
  try {
    await openDrawer(page);
    let state = await drawerState(page);
    assert.equal(state.role, "dialog");
    assert.equal(state.modal, "true");
    assert.equal(state.label, "Mục lục");
    assert.equal(state.expanded, "true");
    assert.equal(state.focusCurrent, "page", "focus starts on the row being read");
    assert.equal(state.scrollLocked, true);

    for (let i = 0; i < 20; i++) await page.keyboard.press("Tab");
    assert.equal((await drawerState(page)).focusInDrawer, true, "Tab stays inside the drawer");

    await page.keyboard.press("Escape");
    await waitClosed(page);
    state = await drawerState(page);
    assert.equal(state.role, null);
    assert.equal(state.expanded, "false");
    assert.equal(state.scrollLocked, false);

    await openDrawer(page);
    await page.locator(".toc-close").click();
    await waitClosed(page);

    await openDrawer(page);
    await page.mouse.click(20, 500);
    await page.waitForFunction(() => !document.getElementById("reader-toc").classList.contains("open"));

    // The top bar stays usable above the open drawer, including its toggle.
    await openDrawer(page);
    await page.locator(".appearance-toggle").click();
    await page.locator('.top button[aria-label="Chữ lớn hơn"]').click();
    assert.equal((await drawerState(page)).open, true);
    await page.keyboard.press("Escape");
    await page.locator(".appearance [data-part=content]").waitFor({ state: "hidden" });
    assert.equal((await drawerState(page)).open, true, "Escape closes the popover first");
    await page.locator(".toc-drawer").click();
    await page.waitForFunction(() => !document.getElementById("reader-toc").classList.contains("open"));
  } finally {
    await page.close();
  }
});

test("reading shortcuts keep working after the display popover closes", async () => {
  const page = await open(DN2_NEW);
  try {
    await page.locator(".appearance-toggle").click();
    await page.getByRole("button", { name: "Đêm" }).click();
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => document.activeElement?.classList.contains("appearance-toggle"));
    assert.equal(await page.evaluate(() => document.documentElement.dataset.paper), "night");
    await page.keyboard.press("1");
    await page.waitForFunction(() => document.documentElement.dataset.paper === "paper");
    await page.keyboard.press("b");
    await page.waitForFunction(() => document.querySelector(".mark-toggle").getAttribute("aria-pressed") === "true");
  } finally {
    await page.close();
  }
});

test("desktop sidebar is a plain sidebar: the T key opens no dialog and locks no scroll", async () => {
  const page = await open(DN2_NEW);
  try {
    await page.keyboard.press("t");
    const state = await drawerState(page);
    assert.equal(state.open, false);
    assert.equal(state.role, null);
    assert.equal(state.scrollLocked, false);
  } finally {
    await page.close();
  }
});

test("edition tabs answer to both arrow pairs, Home and End, and the tab stop returns to the selected tab", async () => {
  const page = await open(DN2_NEW);
  const focused = (text) =>
    page.waitForFunction(
      (want) => document.activeElement?.textContent.trim() === want && document.activeElement.getAttribute("tabindex") === "0",
      text,
    );
  try {
    await page.locator('.edition-tabs [aria-selected="true"]').focus();
    for (const [key, text] of [
      ["ArrowDown", "Bản dịch sưu tầm"],
      ["ArrowRight", "Tiếng Pali gốc"],
      ["ArrowUp", "Bản dịch sưu tầm"],
      ["ArrowLeft", "Bản dịch AI"],
      ["End", "Giải nghĩa"],
      ["Home", "Bản dịch AI"],
      ["ArrowLeft", "Giải nghĩa"],
    ]) {
      await page.keyboard.press(key);
      await focused(text);
    }
    assert.equal(await page.evaluate(() => location.pathname), DN2_NEW, "moving focus never switches edition");
    await page.keyboard.press("Tab");
    await page.waitForFunction(
      () => document.querySelector('.edition-tabs [tabindex="0"]')?.getAttribute("aria-selected") === "true",
    );
  } finally {
    await page.close();
  }
});

test("leaving the reader with the drawer open releases scroll lock, pointer blocking and aria-hidden", async () => {
  const page = await open(DN2_NEW, { width: 390, height: 844 });
  try {
    await openDrawer(page);
    await page.locator(".top a.brand").click();
    await page.waitForSelector("a.cover");
    await page.waitForFunction(() => {
      const style = (el) => getComputedStyle(el);
      return (
        style(document.body).overflow !== "hidden" &&
        style(document.body).pointerEvents !== "none" &&
        !document.querySelector("#app [aria-hidden='true'] a.cover, #app[aria-hidden='true'], #app[inert], #app [inert]")
      );
    });
    // A real click still reaches the page.
    await page.locator("a.cover").first().click();
    await page.waitForSelector("#toc-list");
  } finally {
    await page.close();
  }
});

// Owner report: after switching translation, picking another sidebar row left
// the reading column unchanged.
const banner = (page) => page.locator(".shared-page strong").textContent();
const heading = (page) => page.locator(".sutta-body h1").first().textContent();

async function clickRail(page, route) {
  // Rows live in collapsed groups; open the path to the one wanted.
  await page.evaluate((want) => {
    const link = [...document.querySelectorAll("#reader-toc .rtoc a")].find((a) => a.getAttribute("href") === want.href && a.textContent.includes(want.text));
    for (let el = link.parentElement; el; el = el.parentElement) if (el.tagName === "DETAILS") el.open = true;
    link.click();
  }, route);
}

function railRows(page) {
  return page.evaluate(() =>
    [...document.querySelectorAll("#reader-toc .rtoc a")].map((a) => ({ href: a.getAttribute("href"), text: a.textContent.trim() })),
  );
}

for (const [name, viewport] of [["desktop", { width: 1280, height: 900 }], ["mobile", { width: 390, height: 800 }]]) {
  test(`${name}: after switching to the collected edition, another row on the same page still changes the view`, async () => {
    const page = await open(DN1_NEW, viewport);
    try {
      await page.goto(`${base}/vn/kn/tap-01-ht-thich-minh-chau-dich/chuong-mot-mot-phap`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector(".shared-page");
      const rows = (await railRows(page)).filter((row) => row.href === "/vn/kn/tap-01-ht-thich-minh-chau-dich/chuong-mot-mot-phap");
      assert.ok(rows.length > 2, "rows sharing the page");
      const before = await banner(page);
      await page.evaluate(() => window.scrollTo(0, 600));
      if (name === "mobile") await openDrawer(page);
      await clickRail(page, rows[2]);
      await page.waitForFunction((was) => document.querySelector(".shared-page strong").textContent !== was, before);
      assert.equal(await page.evaluate(() => window.scrollY), 0);
      if (name === "mobile") await page.waitForFunction(() => !document.querySelector(".reader").classList.contains("toc-open"));
    } finally {
      await page.close();
    }
  });
}

test("Pali: rows sharing a Pali name load their own text, and back/forward and reload follow the URL", async () => {
  const page = await open("/pali/sn/khandhavagga/2/1");
  try {
    const rows = await railRows(page);
    const seen = [];
    for (const [href, title] of [["/pali/sn/khandhavagga/5/3", "3. Aniccasuttaṃ"], ["/pali/sn/khandhavagga/7/4", "4. Aniccasuttaṃ"]]) {
      const row = rows.find((item) => item.href === href);
      assert.ok(row, `a sidebar row links to ${href}`);
      await clickRail(page, row);
      await waitPath(page, href);
      await page.waitForFunction((want) => document.querySelector(".sutta-body h1")?.textContent === want, title);
      seen.push(await page.locator(".sutta-body").textContent());
    }
    assert.notEqual(seen[0], seen[1]);
    await page.goBack();
    await waitPath(page, "/pali/sn/khandhavagga/5/3");
    await page.waitForFunction((want) => document.querySelector(".sutta-body").textContent === want, seen[0]);
    await page.goForward();
    await waitPath(page, "/pali/sn/khandhavagga/7/4");
    await page.reload();
    await page.waitForFunction((want) => document.querySelector(".sutta-body")?.textContent === want, seen[1]);
    assert.equal(await heading(page), "4. Aniccasuttaṃ");
  } finally {
    await page.close();
  }
});
