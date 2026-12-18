import { crumbParts, countLeaves, displayTitle, findByRoute, findCollection, findVolume } from "../src/catalog";
import { parallelEdition, type Edition } from "../src/editions";
import { SUTTA_CLOSE, SUTTA_OPEN } from "../src/paths";
import { readingFrame } from "../src/reading";
import { EDITION_LABEL, resolve, viewTitle, type ReaderView, type VolumeView } from "../src/resolve";
import type { Catalog, CatNode } from "../src/types";

export const SITE = "https://phat.gnas.dev";
const EDITIONS: Edition[] = ["new", "vn", "pali"];
/** hreflang per edition. The collected Vietnamese edition is a different translation of the same text, so it stays out of the group. */
const HREFLANG: Partial<Record<Edition, string>> = { pali: "pi", new: "vi" };
const DEFAULT_DESCRIPTION = "Thư viện đọc Kinh điển Nam Tông — lời Phật.";
const SITEMAP_CHUNK = 45000;

export type Page = { route: string; file: string; html: string; indexable: boolean };
export type Site = { pages: Page[]; sitemaps: Record<string, string>; notFound: string; noteRoutes: string[] };

export function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function decode(text: string): string {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d: string) => String.fromCodePoint(Number(d)))
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
}

export function plainText(html: string): string {
  return decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function describe(fragment: string, title: string): string {
  const body = fragment.replace(/<h1[\s\S]*?<\/h1>/i, " ");
  const text = plainText(body.replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, " "));
  if (text.length < 40) return title;
  if (text.length <= 160) return text;
  const cut = text.slice(0, 157);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 100)).trimEnd()}…`;
}

function url(route: string): string {
  return route ? `${SITE}/${route}` : `${SITE}/`;
}

function link(route: string, label: string): string {
  return `<a href="/${esc(route)}">${esc(label)}</a>`;
}

type Head = {
  title: string;
  description: string;
  canonical: string;
  robots?: string;
  alternates?: [string, string][];
  ogType?: string;
};

function headTags(head: Head): string {
  const lines = [
    `<link rel="canonical" href="${esc(head.canonical)}" />`,
    `<meta property="og:type" content="${head.ogType ?? "article"}" />`,
    `<meta property="og:site_name" content="Thư viện Kinh điển" />`,
    `<meta property="og:title" content="${esc(head.title)}" />`,
    `<meta property="og:description" content="${esc(head.description)}" />`,
    `<meta property="og:url" content="${esc(head.canonical)}" />`,
    `<meta name="twitter:card" content="summary" />`,
  ];
  if (head.robots) lines.push(`<meta name="robots" content="${head.robots}" />`);
  for (const [lang, href] of head.alternates ?? []) {
    lines.push(`<link rel="alternate" hreflang="${lang}" href="${esc(href)}" />`);
  }
  return lines.join("\n    ");
}

/** Put the page-specific head tags and body into the built shell. */
export function fill(shell: string, head: Head, body: string): string {
  let out = shell
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(head.title)}</title>`)
    .replace(
      /<meta name="description"[^>]*>/,
      `<meta name="description" content="${esc(head.description)}" />`,
    );
  out = out.replace("</head>", `    ${headTags(head)}\n  </head>`);
  const holder = '<div id="app"></div>';
  if (!out.includes(holder)) throw new Error("index.html lost its #app holder");
  return out.replace(holder, `<div id="app">${body}</div>`);
}

function chain(cat: Catalog, route: string): CatNode[] {
  const parts = route.split("/").filter(Boolean);
  const col = findCollection(cat, parts[0]);
  const vol = col && findVolume(col, parts[1]);
  if (!vol) return [];
  const out: CatNode[] = [vol];
  let node: CatNode = vol;
  for (const seg of parts.slice(2)) {
    const next = findByRoute(node, [seg]);
    if (!next) break;
    out.push(next);
    node = next;
  }
  return out;
}

function crumbs(cat: Catalog, route: string): string {
  const parts = route.split("/").filter(Boolean);
  const col = findCollection(cat, parts[0]);
  const nodes = chain(cat, route);
  const items = [`<a href="/">Kệ sách</a>`];
  if (col) items.push(`<span>${esc(col.title)}</span>`);
  const paths = crumbParts(route);
  nodes.forEach((node, i) => {
    const label = esc(displayTitle(node) || node.title);
    items.push(i === nodes.length - 1 ? `<span>${label}</span>` : `<a href="/${esc(paths[i + 1])}">${label}</a>`);
  });
  return `<nav class="crumb" aria-label="Vị trí">${items.join(" · ")}</nav>`;
}

function tree(node: CatNode): string {
  const kids = node.children ?? [];
  if (!kids.length) return "";
  const items = kids.map((kid) => {
    const label = esc(displayTitle(kid) || kid.title);
    return `<li><a href="/${esc(kid.route)}">${label}</a>${tree(kid)}</li>`;
  });
  return `<ul>${items.join("")}</ul>`;
}

function chrome(): string {
  return `<header><a href="/">Thư viện Kinh điển</a></header>`;
}

function readerBody(cat: Catalog, view: ReaderView, fragment: string): string {
  const route = view.node.route;
  const frame = readingFrame(cat, view.col, view.vol, view.node, false);
  const tabs = EDITIONS.map((id) => {
    const dest = id === view.col.id ? route : parallelEdition(cat, view.node, view.vol.id, id);
    return dest ? link(dest, EDITION_LABEL[id]) : "";
  }).filter(Boolean);
  tabs.push(link(`note/${route}`, "Giải nghĩa"));
  const hop = (rel: string, h: { href: string; title: string } | undefined, arrow: string) =>
    h ? `<a rel="${rel}" href="/${esc(h.href)}">${rel === "prev" ? `${arrow} ${esc(h.title)}` : `${esc(h.title)} ${arrow}`}</a>` : "";
  const lang = view.col.id === "pali" ? ' lang="pi"' : "";
  return [
    chrome(),
    crumbs(cat, route),
    `<nav class="edition-tabs" aria-label="Bản đọc">${tabs.join(" ")}</nav>`,
    `<article class="paper sutta" id="sutta"${lang}><div class="sutta-body">${SUTTA_OPEN}${fragment}${SUTTA_CLOSE}</div></article>`,
    `<nav class="nav-sutta">${hop("prev", frame.prev, "←")} <span class="pos">${esc(frame.pos)}</span> ${hop("next", frame.next, "→")}</nav>`,
  ].join("\n");
}

function volumeBody(cat: Catalog, view: VolumeView): string {
  const node = view.node;
  const title = displayTitle(node) || view.vol.title;
  return [
    chrome(),
    crumbs(cat, node.route),
    `<main class="wrap toc-page"><header class="toc-head"><h1>${esc(title)}</h1>${node.pali ? `<p class="pali">${esc(node.pali)}</p>` : ""}<p class="toc-meta">${countLeaves(node)} mục</p></header>${tree(node)}</main>`,
  ].join("\n");
}

function homeBody(cat: Catalog): string {
  const cols = cat.collections
    .filter((c) => EDITIONS.includes(c.id as Edition))
    .map(
      (col) =>
        `<section><h2>${esc(col.title)}</h2><p>${esc(col.blurb)}</p><ul>${col.volumes
          .map((vol) => `<li>${link(vol.route, displayTitle(vol) || vol.title)}</li>`)
          .join("")}</ul></section>`,
    );
  return `${chrome()}\n<main class="wrap"><h1>${esc(cat.title)}</h1><p>${esc(cat.subtitle)}</p>${cols.join("")}</main>`;
}

export const NOT_FOUND_HTML = `<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>Không tìm thấy — Thư viện Kinh điển</title>
  </head>
  <body>
    <main>
      <h1>Không tìm thấy trang này</h1>
      <p><a href="/">Về kệ sách</a></p>
    </main>
  </body>
</html>
`;

function* nodes(root: CatNode): Generator<CatNode> {
  yield root;
  for (const kid of root.children ?? []) yield* nodes(kid);
}

function sitemapXml(urls: string[]): string {
  const rows = urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`;
}

function sitemapIndexXml(files: string[]): string {
  const rows = files.map((f) => `  <sitemap><loc>${SITE}/${f}</loc></sitemap>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</sitemapindex>\n`;
}

export function buildSite(cat: Catalog, shell: string, readFragment: (path: string) => string): Site {
  const pages: Page[] = [];
  const noteRoutes: string[] = [];
  const firstWithText = new Map<string, string>();

  pages.push({
    route: "",
    file: "index.html",
    indexable: true,
    html: fill(
      shell,
      { title: cat.title, description: DEFAULT_DESCRIPTION, canonical: url(""), ogType: "website" },
      homeBody(cat),
    ),
  });

  for (const col of cat.collections) {
    if (!EDITIONS.includes(col.id as Edition)) continue;
    for (const vol of col.volumes) {
      for (const node of nodes(vol)) {
        const view = resolve(cat, `/${node.route}`);
        const title = viewTitle(cat, view);
        if (view.kind === "reader") {
          const fragment = readFragment(node.path ?? "");
          // The same text under two routes of one edition: point the later one at the first.
          const text = plainText(fragment);
          const key = `${col.id}:${text}`;
          const first = text ? firstWithText.get(key) : undefined;
          if (text && !first) firstWithText.set(key, node.route);
          const canonicalRoute = first ?? node.route;
          const alternates: [string, string][] = [];
          if (!first && HREFLANG[col.id as Edition]) {
            for (const id of EDITIONS) {
              const code = HREFLANG[id];
              if (!code) continue;
              const dest = id === col.id ? node.route : parallelEdition(cat, node, vol.id, id);
              if (dest && !alternates.some(([lang]) => lang === code)) alternates.push([code, url(dest)]);
            }
            if (alternates.length < 2) alternates.length = 0;
            else {
              const vi = alternates.find(([lang]) => lang === "vi");
              if (vi) alternates.push(["x-default", vi[1]]);
            }
          }
          noteRoutes.push(node.route);
          pages.push({
            route: node.route,
            file: `${node.route}.html`,
            indexable: !first,
            html: fill(
              shell,
              {
                title,
                description: describe(fragment, title),
                canonical: url(canonicalRoute),
                alternates,
              },
              readerBody(cat, view as ReaderView, fragment),
            ),
          });
        } else if (view.kind === "volume") {
          const label = displayTitle(node) || vol.title;
          pages.push({
            route: node.route,
            file: `${node.route}.html`,
            indexable: true,
            html: fill(
              shell,
              {
                title,
                description: `${label}: ${countLeaves(node)} mục trong ${col.title}. ${DEFAULT_DESCRIPTION}`,
                canonical: url(node.route),
                ogType: "website",
              },
              volumeBody(cat, view as VolumeView),
            ),
          });
        }
      }
    }
  }

  const urls = pages.filter((p) => p.indexable).map((p) => url(p.route));
  const sitemaps: Record<string, string> = {};
  if (urls.length <= SITEMAP_CHUNK) {
    sitemaps["sitemap.xml"] = sitemapXml(urls);
  } else {
    const names: string[] = [];
    for (let i = 0; i * SITEMAP_CHUNK < urls.length; i++) {
      const name = `sitemap-${i + 1}.xml`;
      names.push(name);
      sitemaps[name] = sitemapXml(urls.slice(i * SITEMAP_CHUNK, (i + 1) * SITEMAP_CHUNK));
    }
    sitemaps["sitemap.xml"] = sitemapIndexXml(names);
  }
  return { pages, sitemaps, notFound: NOT_FOUND_HTML, noteRoutes };
}

export function robotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;
}
