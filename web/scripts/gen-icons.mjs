// Draws every icon file in public/ from the mark in src/logo.ts. Outputs are committed;
// rerun `node scripts/gen-icons.mjs` after changing the mark or the palette.
// Needs Chrome (set CHROME_PATH to use another Chromium build).
import { transform } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = (file, data) => writeFileSync(join(root, "public", file), data);
const { code } = await transform(readFileSync(join(root, "src/logo.ts"), "utf8"), { loader: "ts" });
const { LOGO_PATH, LOGO_VIEWBOX } = await import(`data:text/javascript,${encodeURIComponent(code)}`);

// Same values as the "paper" and "night" themes in src/style.css.
const PAPER = { bg: "#f5ecd8", ink: "#2a2018", primary: "#9a4a0a", cream: "#fff8ec" };
const NIGHT = { bg: "#1b1814", primary: "#e59a4f" };
const CREDIT = "<!-- Mark: Font Awesome Free 7.3.1 dharmachakra, https://fontawesome.com, CC BY 4.0 (https://fontawesome.com/license/free) -->";

/** A 512 tile with the wheel filling `scale` of it. */
function tile({ scale, radius = 0 }) {
  const offset = (512 * (1 - scale)) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${radius}" fill="${PAPER.primary}"/><path fill="${PAPER.cream}" transform="translate(${offset} ${offset}) scale(${scale})" d="${LOGO_PATH}"/></svg>`;
}

const favicon = tile({ scale: 0.86, radius: 96 });
out(
  "favicon.svg",
  `${favicon
    .replace(">", `>${CREDIT}<style>@media (prefers-color-scheme: dark){rect{fill:${NIGHT.primary}}path{fill:${NIGHT.bg}}}</style>`)}\n`,
);

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
);
const page = await browser.newPage();
async function png(html, width, height = width) {
  await page.setViewportSize({ width, height });
  await page.setContent(`<style>html,body{margin:0;background:transparent}body>svg{display:block;width:100vw;height:100vh}</style>${html}`);
  await page.evaluate(() => document.fonts.ready);
  return page.screenshot({ omitBackground: true });
}

/** ICO container around PNG images. */
function ico(images) {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(({ size, data }, i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size, at);
    head.writeUInt8(size, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...images.map((image) => image.data)]);
}

const sizes = [];
for (const size of [16, 32, 48]) sizes.push({ size, data: await png(favicon, size) });
out("favicon.ico", ico(sizes));
// iOS rounds the corners itself and paints transparency black, so this one is a full square.
out("apple-touch-icon.png", await png(tile({ scale: 0.74 }), 180));
out("icon-192.png", await png(favicon, 192));
out("icon-512.png", await png(favicon, 512));
// Maskable: everything must survive a circle of 80% diameter.
out("icon-maskable-512.png", await png(tile({ scale: 0.62 }), 512));

const fonts = ["latin", "vietnamese"]
  .map((subset) => {
    const file = join(root, `node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-${subset}-wght-normal.woff2`);
    const range =
      subset === "vietnamese"
        ? "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB"
        : "U+0000-00FF,U+0131,U+0152-0153,U+2000-206F";
    return `@font-face{font-family:og;src:url(data:font/woff2;base64,${readFileSync(file).toString("base64")});unicode-range:${range}}`;
  })
  .join("");
out(
  "og-image.png",
  await png(
    `<style>${fonts}body{width:1200px;height:630px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:og,serif;color:${PAPER.ink};background:${PAPER.bg}!important}h1{margin:44px 0 0;font-size:64px;font-weight:600}p{margin:14px 0 0;font-size:34px;color:${PAPER.primary}}</style><svg viewBox="${LOGO_VIEWBOX}" style="width:240px;height:240px" fill="${PAPER.primary}"><path d="${LOGO_PATH}"/></svg><h1>Thư viện Kinh điển Nam Tông</h1><p>Đọc kinh Pāli và bản tiếng Việt · phat.gnas.dev</p>`,
    1200,
    630,
  ),
);
await browser.close();

out(
  "site.webmanifest",
  `${JSON.stringify(
    {
      name: "Thư viện Kinh điển Nam Tông",
      short_name: "Kinh điển",
      lang: "vi",
      start_url: "/",
      scope: "/",
      display: "standalone",
      background_color: "#f0f0f3",
      theme_color: "#f0f0f3",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    },
    null,
    2,
  )}\n`,
);
console.log("icons written to public/");
