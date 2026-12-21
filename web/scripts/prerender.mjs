// Turns the Vite build in dist/ into a crawlable site:
//   - one real HTML page per catalog route (title, description, canonical, text)
//   - robots.txt, sitemap.xml, 404.html, redirects, and a small worker for /note/*
// Run after `vite build` and after public/data was copied into dist/.
import { build } from "esbuild";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const bundle = join(root, "node_modules/.cache/prerender/render.mjs");

await build({
  entryPoints: [join(root, "prerender/render.ts")],
  outfile: bundle,
  bundle: true,
  platform: "node",
  format: "esm",
  logLevel: "warning",
  define: { "import.meta.env.BASE_URL": '"/"' },
});
const { buildSite, robotsTxt } = await import(`${pathToFileURL(bundle).href}?t=${Date.now()}`);

const catalog = JSON.parse(readFileSync(join(dist, "data/catalog.json"), "utf8"));
const shell = readFileSync(join(dist, "index.html"), "utf8");
// lastmod.json (committed) remembers when each page's content last changed: a page keeps its
// date until its content hash changes, so a rebuild without edits leaves every date alone.
const manifestFile = join(root, "lastmod.json");
const previous = existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, "utf8")) : {};
const site = buildSite(catalog, shell, (path) => readFileSync(join(dist, "data", path), "utf8"), previous);
writeFileSync(manifestFile, JSON.stringify(site.lastmods, null, 0).replace(/\],"/g, '],\n"') + "\n");

const write = (file, text) => {
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text);
};

for (const page of site.pages) write(page.file, page.html);
for (const [name, xml] of Object.entries(site.sitemaps)) write(name, xml);
write("robots.txt", robotsTxt());
write("404.html", site.notFound);

// The sutta text now lives inside each page, so the per-sutta fragments are dead weight
// (and would put the deploy over the platform's file limit).
rmSync(join(dist, "data/texts"), { recursive: true, force: true });

// /note/<route> is a placeholder view of a real sutta. A worker keeps fake note URLs at 404
// without prerendering 9,000 more files.
const noindexShell = shell.replace("</head>", '    <meta name="robots" content="noindex" />\n  </head>');
const noteRedirects = Object.fromEntries(readFileSync(join(dist, "_redirects"), "utf8").split("\n")
  .map((line) => line.trim().split(/\s+/))
  .filter(([from, to, status]) => from?.startsWith("/note/") && to?.startsWith("/note/") && status === "301")
  .map(([from, to]) => [from, to]));
const worker = `const SHELL = ${JSON.stringify(noindexShell)};
const NOT_FOUND = ${JSON.stringify(site.notFound)};
const ROUTES = new Set(${JSON.stringify(site.noteRoutes.join("\n"))}.split("\\n"));
const REDIRECTS = ${JSON.stringify(noteRedirects)};
const html = (body, status) =>
  new Response(body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
  });
export default {
  async fetch(request) {
    const url = new URL(request.url);
    let path;
    try {
      path = decodeURIComponent(url.pathname);
    } catch {
      return html(NOT_FOUND, 404);
    }
    if (path.length > 6 && path.endsWith("/")) {
      return Response.redirect(url.origin + url.pathname.replace(/\\/+$/, "") + url.search, 301);
    }
    if (REDIRECTS[path]) return Response.redirect(url.origin + REDIRECTS[path] + url.search, 301);
    const route = path.replace(/^\\/note\\//, "");
    if (path.startsWith("/note/") && ROUTES.has(route)) return html(SHELL, 200);
    return html(NOT_FOUND, 404);
  },
};
`;
write("_worker.js", worker);
write("_routes.json", JSON.stringify({ version: 1, include: ["/note/*"], exclude: [] }));

console.log(
  `prerendered ${site.pages.length} pages, ${site.pages.filter((p) => p.indexable).length} in sitemap, ${site.noteRoutes.length} note routes`,
);
