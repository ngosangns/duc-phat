// Stories a reader actually walks. Test case IDs match uat/README.md.
import assert from "node:assert/strict";
import { ready } from "./lib/harness.mjs";

const ALL = ["desktop", "tablet", "mobile"];
const DN1 = {
  new: "/new/dn/silakkhandhavagga/gioi-uan-silakkhandhavaggo/1",
  vn: "/vn/dn/1",
  pali: "/pali/dn/silakkhandhavagga/1",
};
const TAB = { new: "Bản dịch AI", vn: "Bản dịch sưu tầm", pali: "Tiếng Pali gốc", note: "Giải nghĩa" };

const path = (page) => decodeURIComponent(new URL(page.url()).pathname);
const waitPath = (page, want) => page.waitForFunction((p) => decodeURIComponent(location.pathname) === p, want);
const text = (page) => page.locator(".sutta-body").innerText();
const fold = (s) => s.normalize("NFC").replaceAll("Ð", "Đ").toLowerCase();
const has = async (page, needle) => assert.ok(fold(await text(page)).includes(fold(needle)), `page ${path(page)} lacks "${needle}"`);
const current = (page) =>
  page.evaluate(() => [...document.querySelectorAll('#reader-toc a[aria-current="page"]')].map((a) => a.textContent.trim().replace(/\s+/g, " ")));
const tab = (page, edition) => page.locator('.edition-tabs [role="tab"]', { hasText: TAB[edition] });
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

async function switchTo(page, edition) {
  await tab(page, edition).click();
  await page.waitForFunction((label) => document.querySelector('.edition-tabs [aria-selected="true"]')?.textContent.trim() === label, TAB[edition]);
  await ready(page);
}

/** The sidebar is a drawer below 1025px: open it before touching a row. */
async function openSidebar(page, viewport) {
  if (viewport === "desktop") return;
  await page.locator(".toc-drawer").click();
  await page.waitForSelector("#reader-toc.open");
}

/** Open a sidebar row by the start of its title, expanding collapsed groups. */
async function pickRow(page, viewport, title) {
  await openSidebar(page, viewport);
  const found = await page.evaluate((want) => {
    const link = [...document.querySelectorAll("#reader-toc .rtoc a.rtoc-link")].find((a) =>
      a.querySelector(".rtoc-title").textContent.trim().normalize("NFC").toLowerCase().startsWith(want.toLowerCase()),
    );
    if (!link) return false;
    for (let el = link.parentElement; el; el = el.parentElement) if (el.tagName === "DETAILS") el.open = true;
    link.setAttribute("data-uat", "row");
    return true;
  }, title);
  assert.ok(found, `sidebar has no row "${title}"`);
  const row = page.locator('#reader-toc a[data-uat="row"]');
  const href = await row.getAttribute("href");
  await row.click();
  await row.evaluate((el) => el.removeAttribute("data-uat")).catch(() => {});
  await waitPath(page, href);
  await ready(page);
  return href;
}

export const STORIES = [
  {
    id: "UAT-01",
    title: "Shelf to volume to sutta",
    viewports: ALL,
    async run({ page, step }) {
      await step("shelf shows six volumes", async () => {
        await page.goto("/");
        await page.waitForSelector("a.cover");
        assert.equal(await page.locator("a.cover").count(), 6);
        assert.ok((await overflow(page)) <= 0, "shelf scrolls sideways");
      });
      await step("a cover opens its table of contents", async () => {
        await page.locator("a.cover", { hasText: "Trường Bộ" }).click();
        await page.waitForSelector("#toc-list");
        assert.equal(path(page), "/new/dn");
        assert.ok((await overflow(page)) <= 0, "volume page scrolls sideways");
      });
      await step("a table row opens the sutta", async () => {
        await page.locator("#toc-list a", { hasText: "PHẠM VÕNG" }).first().click();
        await ready(page);
        assert.equal(path(page), DN1.new);
        assert.ok((await overflow(page)) <= 0, "reader scrolls sideways");
      });
      await step("the brand link returns to the shelf", async () => {
        await page.locator("a.brand").click();
        await page.waitForSelector("a.cover");
        assert.equal(path(page), "/");
      });
    },
  },
  {
    id: "UAT-02",
    title: "Search: filter the table of contents",
    viewports: ["desktop", "mobile"],
    async run({ page, step }) {
      const visibleRows = () => page.locator("#toc-list a:visible");
      const box = () => page.getByLabel("Lọc mục lục");
      await step("a Vietnamese title narrows the list", async () => {
        await page.goto("/new/mn");
        await page.waitForSelector("#toc-list a");
        await box().fill("niệm hơi thở");
        assert.equal(await visibleRows().count(), 1);
      });
      await step("a Pali name finds its sutta", async () => {
        await box().fill("ānāpānassati");
        assert.equal(await visibleRows().count(), 1);
      });
      await step("a group name keeps every sutta inside it visible", async () => {
        await box().fill("uparipannasa");
        assert.equal(await visibleRows().count(), 52);
      });
      await step("no match says so", async () => {
        await box().fill("zzzz không có");
        await page.getByRole("status").filter({ hasText: "Không có kinh nào khớp" }).waitFor();
        assert.equal(await visibleRows().count(), 0);
      });
      await step("clearing restores the whole volume", async () => {
        await box().fill("");
        assert.equal(await visibleRows().count(), 152);
      });
    },
  },
  {
    id: "UAT-03",
    title: "Sidebar picks and previous / next",
    viewports: ALL,
    async run({ page, step, viewport, open }) {
      for (const edition of ["new", "vn", "pali"]) {
        await step(`${edition}: a sidebar row opens its text and is the only current row`, async () => {
          await open(DN1[edition]);
          await pickRow(page, viewport, "KINH SA-MÔN QUẢ");
          await has(page, edition === "pali" ? "Sāmaññaphal" : "Sa-môn");
          const rows = await current(page);
          assert.equal(rows.length, 1, `current rows: ${rows.join("; ")}`);
          assert.match(rows[0], /sa-môn quả/i);
        });
        await step(`${edition}: next then previous returns to the same page`, async () => {
          const from = path(page);
          await page.locator('.nav-sutta a[rel="next"]').click();
          await page.waitForFunction((p) => location.pathname !== p, from);
          await ready(page);
          await page.locator('.nav-sutta a[rel="prev"]').click();
          await waitPath(page, from);
          await ready(page);
        });
      }
    },
  },
  {
    id: "UAT-04",
    title: "Every edition switch keeps the chosen sutta",
    viewports: ["desktop", "mobile"],
    async run({ page, step, open }) {
      const samples = [
        ["DN", DN1.new, "PHẠM VÕNG"],
        ["MN", "/new/mn/mulapannasa/pham-1-can-ban-mulapariyayavaggo/1", "CĂN BẢN"],
        ["SN", "/new/sn/sagathavagga/tuong-ung-1-chu-thien-devatasamyuttam/pham-1-nguon-ghi-1-ben-lau-nalavaggo/kinh-1-1-vuot-dong-oghataranasuttam", "Kinh 1.1"],
        ["AN", "/new/an/catukkanipata/1/an-4-1-chung-ngo-anubuddhasuttam", "AN 4.1"],
        ["KN", "/new/kn/dhammapada/1", "Phẩm Song Đôi"],
        ["Vinaya", "/new/vinaya/parajika/2/pj-2-hanh-dam-pathamaparajikam", ""],
      ];
      for (const [name, start] of samples) {
        await step(`${name}: AI → collected → Pali → note → AI`, async () => {
          await page.goto(start);
          await ready(page);
          const [row] = await current(page);
          assert.ok(row, "no current row on the starting page");
          for (const edition of ["vn", "pali"]) {
            await switchTo(page, edition);
            assert.ok(path(page).startsWith(`/${edition}/`), path(page));
            assert.deepEqual(await current(page), [row], `${name} ${edition} moved the current row`);
          }
          await switchTo(page, "note");
          assert.ok(path(page).startsWith("/note/pali/"), path(page));
          await has(page, "Giải nghĩa");
          await switchTo(page, "new");
          assert.equal(path(page), start);
        });
      }
    },
  },
  {
    id: "UAT-05",
    title: "Mapping anchors: rows that once opened the wrong page",
    viewports: ["desktop"],
    async run({ page, step, open }) {
      const anchors = [
        ["AN 1 vagga 15 → collected XIV", "/new/an/catukkanipata/1/an-4-1-chung-ngo-anubuddhasuttam", "AN 1.198", "vn", "Người Tối Thắng"],
        ["AN 1 vagga 21 → collected XV", "/new/an/catukkanipata/1/an-4-1-chung-ngo-anubuddhasuttam", "AN 1.268", "vn", "Sự kiện này không xảy ra"],
        ["AN 1 vagga 24 → collected XVI", "/new/an/catukkanipata/1/an-4-1-chung-ngo-anubuddhasuttam", "AN 1.296", "vn", "Niệm Phật"],
        ["AN 1 vagga 30 → collected XXI", "/new/an/catukkanipata/1/an-4-1-chung-ngo-anubuddhasuttam", "AN 1.575", "vn", "thân hành niệm"],
        ["AN 4.105 → Ambasutta", "/new/an/catukkanipata/1/an-4-1-chung-ngo-anubuddhasuttam", "AN 4.105", "pali", "Ambasuttaṃ"],
        ["AN 3.47 → Saṅkhatalakkhaṇa", "/new/an/catukkanipata/1/an-4-1-chung-ngo-anubuddhasuttam", "AN 3.47", "pali", "Saṅkhatalakkhaṇa"],
        ["AN 5.308 → rāga peyyāla", "/new/an/catukkanipata/1/an-4-1-chung-ngo-anubuddhasuttam", "AN 5.308", "pali", "308-1151"],
        ["SN 45.172 → Yogasutta", "/new/sn/sagathavagga/tuong-ung-1-chu-thien-devatasamyuttam/pham-1-nguon-ghi-1-ben-lau-nalavaggo/kinh-1-1-vuot-dong-oghataranasuttam", "Kinh 45.172", "pali", "Yogasuttaṃ"],
      ];
      for (const [name, start, row, edition, needle] of anchors) {
        await step(name, async () => {
          await open(start);
          await switchTo(page, edition);
          await pickRow(page, "desktop", row);
          assert.ok(path(page).startsWith(`/${edition}/`), path(page));
          await has(page, needle);
        });
      }
    },
  },
  {
    id: "UAT-06",
    title: "Deep links, reload and unknown addresses",
    viewports: ["desktop", "mobile"],
    async run({ page, step, open, expect404 }) {
      const links = [DN1.new, DN1.vn, DN1.pali, `/note${DN1.pali}`, "/vn/sn/49/i", "/new/an/ekakanipata/15/an-1-198"];
      await step("each edition loads directly and survives a reload", async () => {
        for (const link of links) {
          const response = await page.goto(link);
          assert.equal(response.status(), 200, `${link}: ${response.status()}`);
          await ready(page);
          const before = await text(page);
          await page.reload();
          await ready(page);
          assert.equal(path(page), link);
          assert.equal(await text(page), before, `${link} changed on reload`);
        }
      });
      await step("an old hash link opens the same sutta", async () => {
        await page.goto(`/#${DN1.pali}`);
        await waitPath(page, DN1.pali);
        await ready(page);
      });
      await step("a trailing slash resolves to the sutta", async () => {
        await page.goto(`${DN1.new}/`);
        await waitPath(page, DN1.new);
        await ready(page);
      });
      await step("a bare edition goes to the shelf", async () => {
        await page.goto("/vn");
        await page.waitForSelector("a.cover");
        assert.equal(path(page), "/");
      });
      await step("unknown addresses are 404", async () => {
        for (const link of ["/new/dn/khong-co", "/note/new/dn/khong-co", "/khong-co"]) {
          expect404(link);
          const response = await page.goto(link);
          assert.equal(response.status(), 404, `${link}: ${response.status()}`);
        }
      });
    },
  },
  {
    id: "UAT-07",
    title: "Back and forward follow the reader",
    viewports: ["desktop", "mobile"],
    async run({ page, step, open, viewport }) {
      const trail = [];
      const state = async () => ({ path: path(page), current: await current(page), tab: await page.locator('.edition-tabs [aria-selected="true"]').innerText() });
      await step("build a trail: open, switch, switch, next, sidebar", async () => {
        await open(DN1.new);
        trail.push(await state());
        await switchTo(page, "pali");
        trail.push(await state());
        await switchTo(page, "vn");
        trail.push(await state());
        const from = path(page);
        await page.locator('.nav-sutta a[rel="next"]').click();
        await page.waitForFunction((p) => location.pathname !== p, from);
        await ready(page);
        trail.push(await state());
        await pickRow(page, viewport, "KINH ĐẠI BẢN");
        trail.push(await state());
      });
      const check = async (want) => {
        await waitPath(page, want.path);
        await ready(page);
        assert.deepEqual(await state(), want);
      };
      await step("back restores page, tab and current row", async () => {
        for (let i = trail.length - 2; i >= 0; i--) {
          await page.goBack();
          await check(trail[i]);
        }
      });
      await step("forward replays the trail", async () => {
        for (let i = 1; i < trail.length; i++) {
          await page.goForward();
          await check(trail[i]);
        }
      });
    },
  },
  {
    id: "UAT-08",
    title: "Bookmarks, reading place and appearance persist",
    viewports: ["desktop", "mobile"],
    async run({ page, step, open }) {
      const y = () => page.evaluate(() => window.scrollY);
      const stored = (route) => page.evaluate((r) => JSON.parse(localStorage.getItem("tvk-progress") ?? "{}").places?.[r.slice(1)], route);
      let place;
      await step("scrolling saves the reading place", async () => {
        await open(DN1.new);
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2));
        await page.waitForFunction(() => (JSON.parse(localStorage.getItem("tvk-progress") ?? "{}").places ?? {})["new/dn/silakkhandhavagga/gioi-uan-silakkhandhavaggo/1"]?.para > 5);
        place = await stored(DN1.new);
      });
      await step("reload returns to the saved place", async () => {
        await page.reload();
        await ready(page);
        await page.waitForFunction(() => window.scrollY > 500);
      });
      await step("scrolling while the next page loads is still saved", async () => {
        let release;
        const held = new Promise((done) => (release = done));
        const nextPage = (url) => url.pathname.startsWith("/new/dn/") && url.pathname !== DN1.new;
        await page.route(nextPage, async (route) => {
          await held;
          await route.continue();
        });
        await page.keyboard.press("ArrowRight");
        await page.waitForFunction((from) => location.pathname !== from, DN1.new);
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight * 0.8));
        await page.waitForTimeout(400);
        release();
        await ready(page);
        const after = await stored(DN1.new);
        assert.ok(after.para > place.para + 5, `the scroll to 80% was lost: paragraph ${place.para} then ${after.para}`);
        place = after;
        await page.unroute(nextPage);
        await page.keyboard.press("ArrowLeft");
        await ready(page);
      });
      await step("reading the note tab does not overwrite the sutta's place", async () => {
        await switchTo(page, "note");
        await page.evaluate(() => window.dispatchEvent(new Event("scroll")));
        await page.waitForTimeout(600);
        await switchTo(page, "new");
        await page.waitForTimeout(600);
        const after = await stored(DN1.new);
        assert.ok(after.para >= place.para - 2, `place moved from paragraph ${place.para} to ${after.para}`);
        assert.ok((await y()) > 500, "the sutta reopened at the top");
      });
      await step("a bookmark reaches the shelf and opens its place", async () => {
        await page.locator(".mark-toggle").click();
        assert.equal(await page.locator(".mark-toggle").getAttribute("aria-pressed"), "true");
        await page.locator("a.brand").click();
        await page.waitForSelector(".marks-shelf li");
        await page.locator(".continue").waitFor();
        await page.locator(".marks-shelf li a").first().click();
        await ready(page);
        assert.equal(path(page), DN1.new);
        await page.waitForFunction(() => window.scrollY > 500);
      });
      await step("removing the bookmark empties the shelf list", async () => {
        await page.locator("a.brand").click();
        await page.locator(".mark-remove").click();
        assert.equal(await page.locator(".marks-shelf").count(), 0);
      });
      await step("theme and size survive a reload", async () => {
        await open(DN1.new);
        await page.keyboard.press("3");
        await page.keyboard.press("+");
        const size = await page.evaluate(() => document.documentElement.style.getPropertyValue("--font-size"));
        await page.reload();
        await ready(page);
        assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), "night");
        assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--font-size")), size);
      });
    },
  },
  {
    id: "UAT-09",
    title: "Drawer, keyboard and layout per screen size",
    viewports: ALL,
    async run({ page, step, open, viewport }) {
      await step("no sideways scroll in any edition", async () => {
        for (const link of [DN1.new, DN1.vn, DN1.pali, "/pali/an/ekakanipata/14", "/vn/vinaya/tap-04-dai-pham-i-mahavagga/tap-mot/i"]) {
          await open(link);
          assert.ok((await overflow(page)) <= 0, `${link} overflows by ${await overflow(page)}px`);
        }
      });
      await step("the sidebar opens and closes as this screen expects", async () => {
        await open(DN1.new);
        const button = page.locator(".toc-drawer");
        if (viewport === "desktop") {
          assert.equal(await button.isVisible(), false);
          assert.equal(await page.locator("#reader-toc").isVisible(), true);
          return;
        }
        await button.click();
        await page.waitForSelector("#reader-toc.open");
        await page.keyboard.press("Escape");
        await page.waitForSelector("#reader-toc:not(.open)", { state: "attached" });
        await button.click();
        await page.locator(".toc-close").click();
        await page.waitForSelector("#reader-toc:not(.open)", { state: "attached" });
      });
      await step("the edition tabs are all reachable", async () => {
        for (const edition of Object.keys(TAB)) assert.ok(await tab(page, edition).isVisible(), edition);
      });
      await step("arrow keys turn the page", async () => {
        await open(DN1.pali);
        await page.locator("#sutta").focus();
        await page.keyboard.press("ArrowRight");
        await waitPath(page, "/pali/dn/silakkhandhavagga/2");
        await ready(page);
        await page.keyboard.press("ArrowLeft");
        await waitPath(page, DN1.pali);
      });
    },
  },
];
