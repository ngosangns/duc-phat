import Bookmark from "lucide-solid/icons/bookmark";
import ChevronDown from "lucide-solid/icons/chevron-down";
import SearchX from "lucide-solid/icons/search-x";
import { createEffect, createMemo, For, Show } from "solid-js";
import { useLocation } from "@solidjs/router";
import { countLeaves, displayNum, displayTitle } from "../catalog";
import { parallelEdition } from "../editions";
import { bookmarksFor, placeFor, placeLabel } from "../store";
import { arm } from "../nav";
import { setPinned } from "../pin";
import { pathOf } from "../paths";
import { asEdition, type VolumeView } from "../resolve";
import type { Catalog, CatNode } from "../types";
import { useApp } from "../app-state";
import { AppLink } from "./link";

function tocNum(id: string): string {
  const num = displayNum(id);
  return num === "·" ? "" : num;
}

function selfText(node: CatNode): string {
  return `${node.title} ${node.pali ?? ""}`.toLowerCase();
}

function visible(node: CatNode, query: string): boolean {
  if (!query) return true;
  if (selfText(node).includes(query)) return true;
  return (node.children ?? []).some((child) => visible(child, query));
}

function TocMarks(props: { href: string | null }) {
  const app = useApp();
  const saved = createMemo(() => {
    app.markRev();
    return props.href ? placeFor(props.href) : undefined;
  });
  const marked = createMemo(() => {
    app.markRev();
    return props.href ? bookmarksFor(props.href).length > 0 : false;
  });
  const hint = () => (saved() ? placeLabel(saved()!) : marked() ? "có dấu" : "");
  return (
    <span class="toc-slot flex w-5 shrink-0 justify-center pt-1.5">
      <Show when={saved() || marked()}>
        <span class="mark inline-flex" classList={{ "is-pin": marked() }} title={hint()}>
          {/* A bookmark for a marked page, the shell's notice dot for a saved place. */}
          <Show when={marked()} fallback={<span class="size-2 rounded-full bg-accent" />}>
            <Bookmark class="size-3.5 fill-current text-accent" aria-hidden="true" />
          </Show>
        </span>
      </Show>
    </span>
  );
}

export const NOT_IN_EDITION = "Không có trong bản này";

function TocLeaf(props: { node: CatNode; href: string | null; query: string; force: boolean }) {
  const show = () => props.force || visible(props.node, props.query);
  const num = () => tocNum(props.node.id);
  const body = () => (
    <>
      <span class="toc-num pt-0.5 text-right text-sm font-semibold text-accent tabular-nums">
        {num()}
      </span>
      <span class="toc-body min-w-0">
        <span class="toc-title block text-base leading-snug wrap-anywhere">{displayTitle(props.node)}</span>
        <Show when={props.node.pali}>
          <span class="toc-en mt-0.5 block text-sm leading-snug text-muted italic">{props.node.pali}</span>
        </Show>
      </span>
      <TocMarks href={props.href} />
    </>
  );
  return (
    <li hidden={!show()} class="accordion__item">
      <Show
        when={props.href}
        fallback={
          <span class="is-missing list-box-item grid grid-cols-[2.25rem_minmax(0,1fr)_1.25rem] items-start gap-x-2 px-3 py-3 opacity-50" title={NOT_IN_EDITION} aria-disabled="true">
            {body()}
            <span class="sr-only"> ({NOT_IN_EDITION})</span>
          </span>
        }
      >
        {(href) => (
          <AppLink
            class="list-box-item grid grid-cols-[2.25rem_minmax(0,1fr)_1.25rem] items-start gap-x-2 px-3 py-3"
            href={pathOf(href())}
            end
          >
            {body()}
          </AppLink>
        )}
      </Show>
    </li>
  );
}

function TocGroup(props: {
  node: CatNode;
  hrefOf: (leaf: CatNode) => string | null;
  query: string;
  force: boolean;
}) {
  let details: HTMLDetailsElement | undefined;
  let opened = false;
  const show = () => props.force || visible(props.node, props.query);
  const openKids = () => props.query !== "" && selfText(props.node).includes(props.query);
  createEffect(() => {
    if (!details) return;
    if (!opened) {
      details.open = true;
      opened = true;
    }
    if (props.query !== "" && show()) details.open = true;
  });
  const num = () => tocNum(props.node.id);
  return (
    <li class="toc-group accordion__item" hidden={!show()}>
      <details ref={details} class="group">
        <summary class="toc-summary accordion__trigger w-full list-none gap-2 rounded-2xl px-3 py-3">
          <span class="toc-body min-w-0 flex-1">
            <span class="toc-title block text-base leading-snug font-semibold wrap-anywhere">
              <Show when={num()}>
                <span class="toc-num mr-1.5 inline-block min-w-6 text-sm text-accent">{num()}</span>
              </Show>
              {displayTitle(props.node)}
            </span>
            <Show when={props.node.pali}>
              <span class="toc-en mt-0.5 block text-sm leading-snug font-normal text-muted italic">
                {props.node.pali}
              </span>
            </Show>
          </span>
          <span class="toc-count chip chip--default chip--soft tabular-nums">
            <span class="chip__label">{countLeaves(props.node)}</span>
          </span>
          <ChevronDown class="accordion__indicator ms-0 group-open:-rotate-180" aria-hidden="true" />
        </summary>
        <ul class="toc-list ps-3">
          <For each={props.node.children ?? []}>
            {(child) => (
              <TocNode node={child} hrefOf={props.hrefOf} query={props.query} force={props.force || openKids()} />
            )}
          </For>
        </ul>
      </details>
    </li>
  );
}

function TocNode(props: {
  node: CatNode;
  hrefOf: (leaf: CatNode) => string | null;
  query: string;
  force: boolean;
}) {
  const group = () => Boolean(props.node.children?.length) && !props.node.path;
  return (
    <Show
      when={group() ? props.node : undefined}
      fallback={<TocLeaf node={props.node} href={props.hrefOf(props.node)} query={props.query} force={props.force} />}
    >
      <TocGroup node={props.node} hrefOf={props.hrefOf} query={props.query} force={props.force} />
    </Show>
  );
}

export function volumeHref(cat: Catalog, view: VolumeView, leaf: CatNode): string | null {
  if (!view.shared) return leaf.route;
  if (!leaf.path) return null;
  if (view.col.id === "new") return leaf.route;
  return parallelEdition(cat, leaf, view.vol.id, asEdition(view.col.id));
}

export function VolumeToc(props: { view: VolumeView; query: string }) {
  const app = useApp();
  const hrefOf = (leaf: CatNode) => volumeHref(app.catalog, props.view, leaf);
  const empty = () => !(props.view.shown.children ?? []).some((child) => visible(child, props.query));
  return (
    <>
      <Show when={props.query && empty()}>
        <div class="card card--default items-center text-center" role="status">
          <SearchX class="size-8 text-muted" aria-hidden="true" />
          <p class="card__description">Không có kinh nào khớp “{props.query}”.</p>
        </div>
      </Show>
      <ul
        class="toc-list card card--default gap-0 p-2"
        classList={{ hidden: Boolean(props.query) && empty() }}
        id="toc-list"
      >
        <For each={props.view.shown.children ?? []}>
          {(child) => <TocNode node={child} hrefOf={hrefOf} query={props.query} force={false} />}
        </For>
      </ul>
    </>
  );
}

function covers(node: CatNode, active: Set<string>): boolean {
  if (node.path && active.has(node.route)) return true;
  return (node.children ?? []).some((child) => covers(child, active));
}

function ReaderGroup(props: {
  node: CatNode;
  active: () => Set<string>;
  hrefOf: (leaf: CatNode) => string | null;
  current: () => string | null;
}) {
  let details: HTMLDetailsElement | undefined;
  createEffect(() => {
    if (covers(props.node, props.active()) && details) details.open = true;
  });
  return (
    <li>
      <details class="rtoc-group group" ref={details}>
        <summary class="rtoc-sum accordion__trigger w-full list-none gap-2 rounded-2xl px-3 py-2">
          <span class="rtoc-title min-w-0 flex-1 text-sm leading-snug font-semibold wrap-anywhere">
            {displayTitle(props.node)}
          </span>
          <span class="rtoc-count text-xs font-medium text-muted tabular-nums">{countLeaves(props.node)}</span>
          <ChevronDown class="accordion__indicator ms-0 group-open:-rotate-180" aria-hidden="true" />
        </summary>
        <ul class="rtoc-kids ps-2">
          <For each={props.node.children ?? []}>
            {(child) => (
              <ReaderNode node={child} active={props.active} hrefOf={props.hrefOf} current={props.current} />
            )}
          </For>
        </ul>
      </details>
    </li>
  );
}

function ReaderNode(props: {
  node: CatNode;
  active: () => Set<string>;
  hrefOf: (leaf: CatNode) => string | null;
  current: () => string | null;
}) {
  const group = () => Boolean(props.node.children?.length) && !props.node.path;
  return (
    <Show
      when={group() ? props.node : undefined}
      fallback={<ReaderLeaf node={props.node} href={props.hrefOf(props.node)} current={props.current} />}
    >
      <ReaderGroup node={props.node} active={props.active} hrefOf={props.hrefOf} current={props.current} />
    </Show>
  );
}

function ReaderLeaf(props: { node: CatNode; href: string | null; current: () => string | null }) {
  const app = useApp();
  const location = useLocation();
  const num = () => tocNum(props.node.id);
  const inner = () => (
    <>
      <span class="rtoc-num text-right text-xs font-semibold text-accent tabular-nums">{num()}</span>
      <span class="rtoc-title min-w-0 text-sm leading-snug wrap-anywhere">{displayTitle(props.node)}</span>
    </>
  );
  const active = () => props.current() === props.node.route;
  return (
    <li>
      <Show
        when={props.href}
        fallback={<span class="rtoc-link is-missing list-box-item grid grid-cols-[1.5rem_minmax(0,1fr)] gap-1.5 opacity-50" title={NOT_IN_EDITION} aria-disabled="true">{inner()}<span class="sr-only"> ({NOT_IN_EDITION})</span></span>}
      >
        {(href) => (
          <a
            class="rtoc-link list-box-item grid grid-cols-[1.5rem_minmax(0,1fr)] gap-1.5 aria-[current=page]:bg-accent-soft aria-[current=page]:font-semibold"
            classList={{ active: active() }}
            href={pathOf(href())}
            aria-current={active() ? "page" : undefined}
            ref={(el) => el.setAttribute("noscroll", "")}
            onClick={() => {
              // A row sharing the open page changes no URL, so the route effects
              // never run: close the drawer and show the top of the page here.
              if (location.pathname === pathOf(href())) {
                app.setTocOpen(false);
                if (!active()) window.scrollTo(0, 0);
              }
              setPinned(props.node.route);
              arm("fade");
            }}
          >
            {inner()}
          </a>
        )}
      </Show>
    </li>
  );
}

export function ReaderToc(props: {
  outline: CatNode;
  active: () => Set<string>;
  hrefOf: (leaf: CatNode) => string | null;
  current: () => string | null;
}) {
  return (
    <nav class="rtoc min-h-0 w-full flex-1 overflow-y-auto overscroll-contain px-2 pb-4" aria-label="Mục lục">
      <ul class="w-full">
        <For each={props.outline.children ?? []}>
          {(child) => (
            <ReaderNode node={child} active={props.active} hrefOf={props.hrefOf} current={props.current} />
          )}
        </For>
      </ul>
    </nav>
  );
}
