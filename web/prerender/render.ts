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

export type Page = { route: string; file: string; html: string; indexable: boolean; lastmod: string };
/** route -> [content hash, date (YYYY-MM-DD) the hash was first seen]. Committed so dates survive rebuilds. */
export type Lastmods = Record<string, [string, string]>;
export type Site = {
  pages: Page[];
  sitemaps: Record<string, string>;
  notFound: string;
  noteRoutes: string[];
  lastmods: Lastmods;
};

const EDITION_NOTE: Record<string, string> = {
  new: "Bản dịch độc lập do AI dịch thẳng từ nguyên bản Pāli, chưa được tăng sĩ hay học giả thẩm định. Đối chiếu bản Pāli gốc hoặc bản dịch đã xuất bản khi cần độ tin cậy.",
  vn: "Bản dịch tiếng Việt đã xuất bản (sưu tầm), do các dịch giả như HT. Thích Minh Châu thực hiện; không phải bản dịch AI của kho này.",
  pali: "Nguyên bản Pāli, ấn bản Chaṭṭha Saṅgāyana. Đây là văn bản gốc, không phải bản dịch.",
};
const EDITION_SHORT: Record<string, string> = { new: "Bản dịch AI", vn: "Bản dịch sưu tầm", pali: "Pāli gốc" };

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

function clipWords(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), Math.floor(max / 2))).trimEnd()}…`;
}

/** "<sutta> (<edition>): <opening words>", so sibling suttas with the same opening still differ. */
function describe(fragment: string, label: string, editionId: string): string {
  const body = fragment.replace(/<h1[\s\S]*?<\/h1>/i, " ");
  const text = plainText(body.replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, " "));
  const head = `${clipWords(label, 70)} (${EDITION_SHORT[editionId] ?? ""})`;
  if (text.length < 20) return head;
  return `${head}: ${clipWords(text, Math.max(160 - head.length - 2, 40))}`;
}

function url(route: string): string {
  return route ? `${SITE}/${route}` : `${SITE}/`;
}

function link(route: string, label: string, cls = ""): string {
  return `<a${cls ? ` class="${cls}"` : ""} href="/${esc(route)}">${esc(label)}</a>`;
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
    `<meta property="og:image" content="${SITE}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Bánh xe Pháp và tên Thư viện Kinh điển Nam Tông" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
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
  const separator = '<span class="breadcrumbs__separator" aria-hidden="true">›</span>';
  const item = (html: string, sep = separator) => `<li class="breadcrumbs__item min-w-0 shrink">${sep}${html}</li>`;
  const anchor = (href: string, label: string) => `<a class="breadcrumbs__link inline-flex items-center" href="${href}">${label}</a>`;
  const items = [item(anchor("/", "Kệ sách"), "")];
  if (col) items.push(item(`<span class="breadcrumbs__link inline-flex items-center">${esc(col.title)}</span>`));
  const paths = crumbParts(route);
  nodes.forEach((node, i) => {
    const label = esc(displayTitle(node) || node.title);
    items.push(
      item(
        i === nodes.length - 1
          ? `<span class="breadcrumbs__link inline-flex items-center text-foreground" data-current="true" aria-current="page">${label}</span>`
          : anchor(`/${esc(paths[i + 1])}`, label),
      ),
    );
  });
  return `<nav class="crumb" aria-label="Vị trí"><ol class="breadcrumbs flex-wrap">${items.join("")}</ol></nav>`;
}

function tree(node: CatNode, root = false): string {
  const kids = node.children ?? [];
  if (!kids.length) return "";
  const items = kids.map((kid) => {
    const label = esc(displayTitle(kid) || kid.title);
    return `<li><a class="list-box-item" href="/${esc(kid.route)}">${label}</a>${tree(kid)}</li>`;
  });
  const cls = root ? ' class="card card--default gap-0 p-2"' : ' class="ps-3"';
  return `<ul${cls}>${items.join("")}</ul>`;
}

function chrome(): string {
  return `<header class="sticky top-0 z-30 border-b bg-surface"><div class="mx-auto flex w-full max-w-6xl px-3 py-2 md:px-8"><a class="flex min-h-11 items-center gap-3 text-base font-semibold md:text-lg" href="/"><img class="size-8 shrink-0" src="/favicon.svg" alt="" width="32" height="32" />Thư viện Kinh điển</a></div></header>`;
}

function readerBody(cat: Catalog, view: ReaderView, fragment: string): string {
  const route = view.node.route;
  const frame = readingFrame(cat, view.col, view.vol, view.node, false);
  const tabClass = "button button--tertiary h-auto whitespace-normal";
  const tabs = EDITIONS.map((id) => {
    const dest = id === view.col.id ? route : parallelEdition(cat, view.node, view.vol.id, id);
    return dest ? link(dest, EDITION_LABEL[id], tabClass) : "";
  }).filter(Boolean);
  tabs.push(link(`note/${route}`, "Giải nghĩa", tabClass));
  const hopClass = "button button--ghost h-auto min-w-0 flex-1 px-3 py-2 leading-snug whitespace-normal wrap-anywhere";
  const hop = (rel: string, h: { href: string; title: string } | undefined, arrow: string) =>
    h
      ? `<a class="${hopClass}${rel === "next" ? " justify-end text-right" : " justify-start"}" rel="${rel}" href="/${esc(h.href)}">${rel === "prev" ? `${arrow} ${esc(h.title)}` : `${esc(h.title)} ${arrow}`}</a>`
      : "";
  const lang = view.col.id === "pali" ? ' lang="pi"' : "";
  const heading = /<h1[\s>]/i.test(fragment)
    ? ""
    : `<h1 class="sr-only">${esc(displayTitle(view.node) || view.node.title)}</h1>`;
  return [
    chrome(),
    crumbs(cat, route),
    `<nav class="edition-tabs flex flex-wrap gap-2 px-4 py-3" aria-label="Bản đọc">${tabs.join(" ")}</nav>`,
    `<p class="edition-note alert alert--default mx-auto my-3 block w-full max-w-3xl text-sm"><strong>${esc(EDITION_SHORT[view.col.id] ?? "")}.</strong> ${esc(EDITION_NOTE[view.col.id] ?? "")}</p>`,
    `<article class="paper sutta card card--default mx-auto mt-6 mb-8 w-[calc(100%-1rem)] max-w-3xl px-4 py-6 sm:px-10 sm:py-10" id="sutta"${lang}><div class="sutta-body">${heading}${SUTTA_OPEN}${fragment}${SUTTA_CLOSE}</div></article>`,
    `<nav class="nav-sutta sticky bottom-0 flex items-center justify-between gap-2 border-t bg-surface px-3 py-2">${hop("prev", frame.prev, "←")} <span class="pos hidden shrink-0 text-xs text-muted md:block">${esc(frame.pos)}</span> ${hop("next", frame.next, "→")}</nav>`,
  ].join("\n");
}

function volumeBody(cat: Catalog, view: VolumeView): string {
  const node = view.node;
  const title = displayTitle(node) || view.vol.title;
  const others = EDITIONS.filter((id) => id !== view.col.id)
    .map((id) => {
      const dest = parallelEdition(cat, node, view.vol.id, id);
      return dest ? link(dest, EDITION_LABEL[id], "button button--tertiary h-auto whitespace-normal") : "";
    })
    .filter(Boolean);
  return [
    chrome(),
    `<main class="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 pb-16 md:p-8">${crumbs(cat, node.route)}${others.length ? `<nav class="edition-tabs flex flex-wrap items-center gap-2 text-sm" aria-label="Bản khác">${EDITION_LABEL[view.col.id]}: ${others.join(" ")}</nav>` : ""}<p class="edition-note alert alert--default block text-sm">${esc(EDITION_NOTE[view.col.id] ?? "")}</p><header class="[&_h1]:text-2xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_h1]:wrap-anywhere md:[&_h1]:text-3xl"><h1>${esc(title)}</h1>${node.pali ? `<p class="pali text-sm text-muted italic">${esc(node.pali)}</p>` : ""}<p class="toc-meta text-sm text-muted">${countLeaves(node)} mục</p></header>${tree(node, true)}</main>`,
  ].join("\n");
}

function homeBody(cat: Catalog): string {
  const cols = cat.collections
    .filter((c) => EDITIONS.includes(c.id as Edition))
    .map(
      (col) =>
        `<section class="card card--default"><h2 class="card__title text-lg">${esc(col.title)}</h2><p class="card__description">${esc(col.blurb)}</p><ul>${col.volumes
          .map((vol) => `<li>${link(vol.route, displayTitle(vol) || vol.title, "list-box-item")} <span class="text-xs text-muted">(${countLeaves(vol)} mục)</span></li>`)
          .join("")}</ul></section>`,
    );
  return `${chrome()}\n<main class="mx-auto flex w-full max-w-4xl flex-col gap-4 p-4 md:p-8 [&_h1]:text-2xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_h1]:wrap-anywhere md:[&_h1]:text-3xl"><h1>${esc(cat.title)}</h1><p class="text-sm text-muted">${esc(cat.subtitle)}</p>${cols.join("")}</main>`;
}

/** Pages serves this without the app script, so it only needs the built stylesheet. */
function notFoundHtml(shell: string): string {
  const icons = (shell.match(/<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*>/g) ?? []).join("\n    ");
  const styles = (shell.match(/<link rel="stylesheet"[^>]*>/g) ?? []).join("\n    ");
  // The reader's paper, so a night reader does not get a light page.
  const paper = shell.match(/<script>(?:(?!<\/script>)[\s\S])*tvk-settings[\s\S]*?<\/script>/)?.[0] ?? "";
  return `<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    ${paper}
    <title>Không tìm thấy — Thư viện Kinh điển</title>
    ${icons}
    ${styles}
  </head>
  <body>
    <main class="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center p-4">
      <div class="card card--default min-h-48 items-center justify-center text-center">
        <h1 class="card__title text-xl">Không tìm thấy trang này</h1>
        <a class="button button--primary" href="/">Về kệ sách</a>
      </div>
    </main>
  </body>
</html>
`;
}

function* nodes(root: CatNode): Generator<CatNode> {
  yield root;
  for (const kid of root.children ?? []) yield* nodes(kid);
}

function sitemapXml(entries: { url: string; lastmod: string }[]): string {
  const rows = entries
    .map((e) => `  <url><loc>${esc(e.url)}</loc><lastmod>${e.lastmod}</lastmod></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`;
}

function sitemapIndexXml(files: { name: string; lastmod: string }[]): string {
  const rows = files
    .map((f) => `  <sitemap><loc>${SITE}/${f.name}</loc><lastmod>${f.lastmod}</lastmod></sitemap>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</sitemapindex>\n`;
}

type Draft = { route: string; file: string; head: Head; body: string; indexable: boolean; vol: string };

/** 12 hex chars (two independent 32-bit FNV-1a-style passes) over the parts of a page that carry content, not the hashed asset names in the shell. */
function contentHash(head: Head, body: string): string {
  const input = JSON.stringify([head.title, head.description, head.canonical, head.alternates ?? [], body]);
  let a = 0x811c9dc5;
  let b = 0x9747b28c;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    a = Math.imul(a ^ c, 0x01000193) >>> 0;
    b = Math.imul(b ^ (c + i), 0x85ebca6b) >>> 0;
    b ^= b >>> 13;
  }
  return (a.toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0")).slice(0, 12);
}

export function buildSite(
  cat: Catalog,
  shell: string,
  readFragment: (path: string) => string,
  previous: Lastmods = {},
  today: string = new Date().toISOString().slice(0, 10),
): Site {
  const drafts: Draft[] = [];
  const noteRoutes: string[] = [];
  const firstWithText = new Map<string, string>();

  drafts.push({
    route: "",
    file: "index.html",
    indexable: true,
    vol: "",
    head: { title: cat.title, description: DEFAULT_DESCRIPTION, canonical: url(""), ogType: "website" },
    body: homeBody(cat),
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
          drafts.push({
            route: node.route,
            file: `${node.route}.html`,
            indexable: !first,
            vol: vol.title,
            head: {
              title,
              description: describe(fragment, displayTitle(node) || node.title, col.id),
              canonical: url(canonicalRoute),
              alternates,
            },
            body: readerBody(cat, view as ReaderView, fragment),
          });
        } else if (view.kind === "volume") {
          const label = displayTitle(node) || vol.title;
          drafts.push({
            route: node.route,
            file: `${node.route}.html`,
            indexable: true,
            vol: vol.title,
            head: {
              title,
              description: `${label}: ${countLeaves(node)} mục trong ${col.title} (${EDITION_SHORT[col.id] ?? ""}). ${DEFAULT_DESCRIPTION}`,
              canonical: url(node.route),
              ogType: "website",
            },
            body: volumeBody(cat, view as VolumeView),
          });
        }
      }
    }
  }

  // Titles must be unique. Where two pages collide, say which volume and which entry each one is.
  const byTitle = new Map<string, Draft[]>();
  for (const d of drafts) byTitle.set(d.head.title, [...(byTitle.get(d.head.title) ?? []), d]);
  for (const group of byTitle.values()) {
    if (group.length < 2) continue;
    for (const d of group) {
      const tail = d.route.split("/").slice(2).join("/");
      d.head.title = `${d.head.title} [${d.vol} · ${tail}]`;
    }
  }

  const byDescription = new Map<string, Draft[]>();
  for (const d of drafts) byDescription.set(d.head.description, [...(byDescription.get(d.head.description) ?? []), d]);
  for (const group of byDescription.values()) {
    if (group.length < 2) continue;
    for (const d of group) d.head.description = `${d.head.description} [${d.vol} · ${d.route.split("/").slice(2).join("/")}]`;
  }

  const pages: Page[] = [];
  const lastmods: Lastmods = {};
  for (const d of drafts) {
    const hash = contentHash(d.head, d.body);
    const old = previous[d.route];
    const lastmod = old && old[0] === hash ? old[1] : today;
    lastmods[d.route] = [hash, lastmod];
    pages.push({ route: d.route, file: d.file, indexable: d.indexable, lastmod, html: fill(shell, d.head, d.body) });
  }

  const entries = pages.filter((p) => p.indexable).map((p) => ({ url: url(p.route), lastmod: p.lastmod }));
  const sitemaps: Record<string, string> = {};
  if (entries.length <= SITEMAP_CHUNK) {
    sitemaps["sitemap.xml"] = sitemapXml(entries);
  } else {
    const names: { name: string; lastmod: string }[] = [];
    for (let i = 0; i * SITEMAP_CHUNK < entries.length; i++) {
      const name = `sitemap-${i + 1}.xml`;
      const chunk = entries.slice(i * SITEMAP_CHUNK, (i + 1) * SITEMAP_CHUNK);
      names.push({ name, lastmod: chunk.reduce((m, e) => (e.lastmod > m ? e.lastmod : m), "") });
      sitemaps[name] = sitemapXml(chunk);
    }
    sitemaps["sitemap.xml"] = sitemapIndexXml(names);
  }
  return { pages, sitemaps, notFound: notFoundHtml(shell), noteRoutes, lastmods };
}

export function robotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;
}
