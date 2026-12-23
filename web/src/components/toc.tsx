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
        <span
          class="mark inline-block size-2 rounded-full bg-primary opacity-85"
          classList={{
            "is-pin": marked(),
            "ring-2 ring-base-100 outline outline-1 outline-primary": marked(),
          }}
          title={hint()}
        />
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
      <span class="toc-num pt-0.5 text-right font-sans text-sm font-semibold tabular-nums text-primary">
        {num()}
      </span>
      <span class="toc-body min-w-0">
        <span class="toc-title block font-serif text-[1.06rem] leading-snug [overflow-wrap:anywhere]">
          {displayTitle(props.node)}
        </span>
        <Show when={props.node.pali}>
          <span class="toc-en mt-0.5 block font-serif text-sm italic leading-snug text-base-content/70">
            {props.node.pali}
          </span>
        </Show>
      </span>
      <TocMarks href={props.href} />
    </>
  );
  return (
    <li hidden={!show()} class="border-t border-base-300 first:border-t-0">
      <Show
        when={props.href}
        fallback={
          <span class="is-missing grid min-h-11 grid-cols-[2.25rem_minmax(0,1fr)_1.25rem] items-start gap-x-2 px-3 py-3 opacity-40" title={NOT_IN_EDITION} aria-disabled="true">
            {body()}
            <span class="sr-only"> ({NOT_IN_EDITION})</span>
          </span>
        }
      >
        {(href) => (
          <AppLink
            class="grid min-h-11 grid-cols-[2.25rem_minmax(0,1fr)_1.25rem] items-start gap-x-2 rounded-none px-3 py-3 hover:bg-primary/10"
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
    <li class="toc-group border-t border-base-300 first:border-t-0" hidden={!show()}>
      <details ref={details} class="group">
        <summary class="toc-summary grid min-h-11 cursor-pointer grid-cols-[minmax(0,1fr)_auto_1rem] items-center gap-2 px-3 py-3 hover:bg-base-200/70">
          <span class="toc-body min-w-0">
            <span class="toc-title block font-serif text-[1.12rem] font-semibold leading-snug [overflow-wrap:anywhere]">
              <Show when={num()}>
                <span class="toc-num mr-1.5 inline-block min-w-6 font-sans text-sm font-semibold text-primary">
                  {num()}
                </span>
              </Show>
              {displayTitle(props.node)}
            </span>
            <Show when={props.node.pali}>
              <span class="toc-en mt-0.5 block font-serif text-sm italic leading-snug text-base-content/70">
                {props.node.pali}
              </span>
            </Show>
          </span>
          <span class="toc-count badge badge-outline badge-sm font-sans font-semibold tabular-nums text-base-content/70">
            {countLeaves(props.node)}
          </span>
        </summary>
        <ul class="toc-list whitespace-normal">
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
        <p class="alert justify-center text-base-content/70" role="status">
          <SearchX class="size-5" aria-hidden="true" />
          Không có kinh nào khớp “{props.query}”.
        </p>
      </Show>
      <ul
        class="toc-list menu w-full rounded-box border border-base-300 bg-base-100 p-0 shadow-sm"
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
      <details class="rtoc-group" ref={details}>
        <summary class="rtoc-sum grid min-h-11 cursor-pointer grid-cols-[minmax(0,1fr)_1rem] items-center gap-1 px-2 py-2 hover:bg-base-200/80">
          <span class="flex min-w-0 items-center gap-1.5">
            <span class="rtoc-title min-w-0 font-serif text-sm font-semibold leading-snug [overflow-wrap:anywhere]">
              {displayTitle(props.node)}
            </span>
            <span class="rtoc-count ml-auto font-sans text-xs font-medium tabular-nums text-base-content/70">
              {countLeaves(props.node)}
            </span>
          </span>
        </summary>
        <ul class="rtoc-kids whitespace-normal">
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
      <span class="rtoc-num text-right font-sans text-xs font-semibold tabular-nums text-primary">
        {num()}
      </span>
      <span class="rtoc-title min-w-0 font-serif text-[0.92rem] leading-snug [overflow-wrap:anywhere]">
        {displayTitle(props.node)}
      </span>
    </>
  );
  const active = () => props.current() === props.node.route;
  return (
    <li>
      <Show
        when={props.href}
        fallback={<span class="rtoc-link is-missing grid min-h-11 grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-1.5 px-2 py-2 opacity-40" title={NOT_IN_EDITION} aria-disabled="true">{inner()}<span class="sr-only"> ({NOT_IN_EDITION})</span></span>}
      >
        {(href) => (
          <a
            class="rtoc-link grid min-h-11 grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-1.5 rounded-md px-2 py-2 aria-[current=page]:rounded-r-md aria-[current=page]:shadow-[inset_3px_0_0_var(--color-primary)]"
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
    <nav
      class="rtoc menu menu-sm w-full min-h-0 flex-1 overflow-y-auto p-2 [--menu-active-bg:color-mix(in_oklab,var(--color-primary)_14%,transparent)] [--menu-active-fg:var(--color-base-content)]"
      aria-label="Mục lục"
    >
      <ul class="w-full whitespace-normal">
        <For each={props.outline.children ?? []}>
          {(child) => (
            <ReaderNode node={child} active={props.active} hrefOf={props.hrefOf} current={props.current} />
          )}
        </For>
      </ul>
    </nav>
  );
}
