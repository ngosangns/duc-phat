import { displayTitle, leaves } from "./catalog";
import { canonOrder, canonRoutesFor, isFrontMatter, parallelEdition, type Edition } from "./editions";
import { sharedVolume } from "./resolve";
import type { Catalog, CatNode, Collection } from "./types";

export type Hop = { href: string; title: string };

export function shortTitle(node: CatNode): string {
  const title = displayTitle(node);
  return title.length > 28 ? title.slice(0, 26) + "…" : title;
}

/**
 * The sidebar is always the AI edition's outline ("new"). Every row links to the
 * same text in the edition being read, or is disabled when that edition has none.
 * `pinned` is the canon route the reader chose (sidebar click, edition switch);
 * it picks the current row when several rows share one grouped page.
 */
export function readingFrame(
  cat: Catalog,
  col: Collection,
  vol: CatNode,
  node: CatNode,
  commentary: boolean,
  pinned: string | null = null,
) {
  const edition: Edition = col.id === "vn" || col.id === "pali" ? col.id : "new";
  const outline = sharedVolume(cat, vol.id) ?? vol;
  const reading = leaves(outline).filter((leaf) => leaf.path && !isFrontMatter(leaf));
  const here = new Set(canonRoutesFor(cat, node.route));
  const textOf = (leaf: CatNode): string | null =>
    edition === "new" ? leaf.route : parallelEdition(cat, leaf, vol.id, edition);
  const hrefOf = (leaf: CatNode): string | null => {
    const dest = textOf(leaf);
    if (!dest) return null;
    return commentary ? `note/${dest}` : dest;
  };
  // Several outline rows can share one collected/Pali page: exactly one is current.
  const currentHref = commentary ? `note/${node.route}` : node.route;
  const linked = reading.filter((leaf) => hrefOf(leaf) === currentHref);
  const currentLeaf =
    linked.find((leaf) => leaf.route === pinned) ?? linked.find((leaf) => here.has(leaf.route)) ?? linked[0] ?? null;
  const current = currentLeaf?.route ?? null;
  const matched = reading.flatMap((leaf, i) => (linked.includes(leaf) || (!linked.length && here.has(leaf.route)) ? [i] : []));
  // Previous and next walk the pages of the edition being read, in canon order.
  // Stepping through outline rows loops or skips where rows share pages.
  const pages = leaves({ ...vol, children: canonOrder(vol.id, vol.children ?? []) }).filter((leaf) => leaf.path);
  const texts = pages.filter((leaf) => !isFrontMatter(leaf));
  const list = texts.some((leaf) => leaf.route === node.route) ? texts : pages;
  const idx = list.findIndex((leaf) => leaf.route === node.route);
  const hop = (page?: CatNode): Hop | undefined => {
    if (!page) return undefined;
    const row = reading.find((leaf) => textOf(leaf) === page.route) ?? page;
    return { href: commentary ? `note/${page.route}` : page.route, title: shortTitle(row) };
  };
  const prev = hop(idx > 0 ? list[idx - 1] : undefined);
  const next = hop(idx >= 0 ? list[idx + 1] : undefined);
  const lo = matched[0];
  const hi = matched[matched.length - 1];
  const pos = !matched.length
    ? `${Math.max(idx, 0) + 1} / ${Math.max(list.length, 1)}`
    : lo === hi
      ? `${lo + 1} / ${reading.length}`
      : `${lo + 1}–${hi + 1} / ${reading.length}`;
  return { edition, outline, here, pos, prev, next, hrefOf, current, currentLeaf, shared: linked.length };
}

export type TabId = Edition | "note";

/**
 * Destination of an edition tab, or null when the text is not in that edition.
 * `row` is the sidebar row being read.
 */
export function editionHref(
  cat: Catalog,
  view: { col: Collection; vol: CatNode; node: CatNode },
  row: CatNode | null,
  id: TabId,
): string | null {
  if (id === "note") return `note/${view.node.route}`;
  // The commentary is hosted on whichever edition was open. That edition's own
  // route is the text; looking up a parallel would discard it.
  if (id === view.col.id) return view.node.route;
  // Follow the sidebar row being read, so switching edition keeps the place
  // even when several rows share one page of this edition.
  const byRow = row ? (id === "new" ? row.route : parallelEdition(cat, row, view.vol.id, id)) : null;
  // A saṃyutta page holds many suttas: if the chosen one is missing, another
  // one from the same page must not stand in for it.
  if (row && (view.vol.id === "sn" || view.vol.id === "vinaya")) return byRow;
  return byRow ?? parallelEdition(cat, view.node, view.vol.id, id);
}
