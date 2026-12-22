import { createEffect, createMemo, createSignal, For, on, onCleanup, onMount, Show } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { displayTitle } from "../catalog";
import type { CatNode } from "../types";
import { parallelEdition, type Edition } from "../editions";
import { useApp } from "../app-state";
import { arm, inFrames, motionOk, navDir, outFrames, type Dir } from "../nav";
import { dataUrl, pathOf, SUTTA_CLOSE, SUTTA_OPEN } from "../paths";
import { pinned, setPinned } from "../pin";
import { readingFrame, type Hop } from "../reading";
import { asEdition, type ReaderView } from "../resolve";
import { flushSession, setSession, takePlace } from "../session";
import {
  bookmarksFor,
  capturePlace,
  indexNodes,
  isBookmarked,
  placeFor,
  restorePlace,
  toggleBookmark,
} from "../store";
import { AppLink } from "../components/link";
import { ReaderToc } from "../components/toc";
import { TopBar } from "../components/top-bar";
import { Comments } from "../components/comments";

const EDITIONS = [
  ["new", "Bản dịch AI"],
  ["vn", "Bản dịch sưu tầm"],
  ["pali", "Tiếng Pali gốc"],
  ["note", "Giải nghĩa"],
] as const;

const NOTE_HTML =
  "<h1>Giải nghĩa</h1><p>Thư viện chưa có bản giải nghĩa riêng cho bài này.</p>";

type TabId = Edition | "note";

const tabId = (id: TabId): string => `edition-tab-${id}`;
const selectedTab = (view: ReaderView): TabId =>
  view.commentary ? "note" : asEdition(view.col.id);

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Reader fragments usually carry their own h1; the few front-matter pages do not. */
function withHeading(html: string, title: string): string {
  if (/<h1[\s>]/i.test(html)) return html;
  return `<h1 class="sr-only">${escapeHtml(title)}</h1>${html}`;
}

function paintMarks(route: string, root: HTMLElement): void {
  const paras = new Set(bookmarksFor(route).map((mark) => mark.para));
  root.querySelectorAll<HTMLElement>("[data-i]").forEach((el) => {
    el.classList.toggle("is-marked", paras.has(Number(el.dataset.i)));
  });
}

function jumpPara(dir: number): void {
  const nodes = [...document.querySelectorAll<HTMLElement>(".sutta p, .sutta li")];
  if (!nodes.length) return;
  const y = window.scrollY + 80;
  let idx = nodes.findIndex((node) => node.offsetTop >= y - 8);
  if (idx < 0) idx = nodes.length - 1;
  nodes[Math.max(0, Math.min(nodes.length - 1, idx + dir))]?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

/**
 * Production ships no per-sutta fragments: the prerendered page of the sutta
 * carries the text between two markers. The dev server still reads public/data.
 */
async function loadSutta(route: string, path: string): Promise<string> {
  if (import.meta.env.DEV) {
    const res = await fetch(dataUrl(path));
    if (!res.ok) throw new Error("Không tải được kinh.");
    return res.text();
  }
  const res = await fetch(pathOf(route));
  if (!res.ok) throw new Error("Không tải được kinh.");
  const page = await res.text();
  const start = page.indexOf(SUTTA_OPEN);
  const end = page.indexOf(SUTTA_CLOSE);
  if (start < 0 || end < start) throw new Error("Không tải được kinh.");
  return page.slice(start + SUTTA_OPEN.length, end);
}

function framesLater(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
}

export function Reader(props: { view: ReaderView }) {
  const app = useApp();
  const navigate = useNavigate();
  const frame = createMemo(() =>
    readingFrame(app.catalog, props.view.col, props.view.vol, props.view.node, props.view.commentary, pinned()),
  );
  const key = () => `${props.view.commentary ? "note" : "read"}:${props.view.col.id}:${props.view.node.route}`;
  const [marked, setMarked] = createSignal(false);
  const [ready, setReady] = createSignal(false);
  let article: HTMLElement | undefined;
  let body: HTMLDivElement | undefined;
  let token = 0;
  let anim: Animation | undefined;
  let scrollTimer = 0;

  const placeNow = () => {
    if (!article) return null;
    return capturePlace(props.view.node.route, displayTitle(props.view.node), article);
  };

  const refreshMark = () => {
    const place = placeNow();
    if (!place || !ready()) return;
    setMarked(isBookmarked(place.route, place.para));
  };

  const toggleMark = () => {
    const place = placeNow();
    if (!place || !article || !ready()) return;
    toggleBookmark(place);
    paintMarks(place.route, article);
    setMarked(isBookmarked(place.route, place.para));
    app.bumpMarks();
  };

  const go = (dir: "back" | "forward", hop: Hop | undefined) => {
    if (!hop) return;
    arm(dir);
    setPinned(null);
    navigate(pathOf(hop.href), { scroll: false });
  };

  onMount(() => {
    const onScroll = () => {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        flushSession();
        refreshMark();
      }, 180);
    };
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      // Arrow keys inside the edition tablist move focus between tabs.
      if (target?.closest?.(".edition-tabs")) return;
      const current = frame();
      if (event.key === "ArrowLeft" && current.prev) {
        event.preventDefault();
        go("back", current.prev);
      } else if (event.key === "ArrowRight" && current.next) {
        event.preventDefault();
        go("forward", current.next);
      } else if (event.key === "t") app.toggleToc();
      else if (event.key === "b") toggleMark();
      else if (event.key === "+" || event.key === "=") app.bumpFont(0.05);
      else if (event.key === "-" || event.key === "_") app.bumpFont(-0.05);
      else if (event.key === "1") app.setTheme("paper");
      else if (event.key === "2") app.setTheme("sepia");
      else if (event.key === "3") app.setTheme("night");
      else if (event.key === "j") jumpPara(1);
      else if (event.key === "k") jumpPara(-1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    onCleanup(() => {
      window.clearTimeout(scrollTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      anim?.cancel();
      flushSession();
      setSession(null);
      token++;
    });
  });

  createEffect(
    on(key, () => {
      const job = ++token;
      void present(job, props.view, navDir());
    }),
  );

  createEffect(
    on(key, () => {
      requestAnimationFrame(() => {
        const scroller = document.querySelector<HTMLElement>("#reader-toc .rtoc");
        const active = scroller?.querySelector<HTMLElement>("a.active");
        if (!scroller || !active) return;
        const pane = scroller.getBoundingClientRect();
        if (pane.height < 8) return;
        const row = active.getBoundingClientRect();
        scroller.scrollTop += row.top - pane.top - scroller.clientHeight / 2 + row.height / 2;
      });
    }),
  );

  createEffect(
    on(
      app.tocOpen,
      (open, wasOpen) => {
        if (open || !wasOpen) return;
        if (!window.matchMedia("(max-width: 1024px)").matches) return;
        const focused = document.activeElement;
        const drawer = document.getElementById("reader-toc");
        if (!focused || !drawer?.contains(focused)) return;
        // The mobile drawer just closed (navigation or toggle). Keep keyboard
        // focus on the visible drawer button instead of dropping it to body.
        document.querySelector<HTMLElement>(".toc-drawer")?.focus({ preventScroll: true });
      },
      { defer: true },
    ),
  );

  async function present(job: number, view: ReaderView, dir: Dir) {
    const root = article;
    const el = body;
    if (!root || !el || job !== token) return;
    anim?.cancel();
    setReady(false);
    setSession({ route: view.node.route, title: displayTitle(view.node), root, ready: false });
    const first = !el.dataset.live;
    if (first && !view.commentary) el.innerHTML = `<p class="p-8 text-center text-muted">Đang mở sách…</p>`;
    const htmlPromise = view.commentary ? Promise.resolve(NOTE_HTML) : loadSutta(view.node.route, view.node.path ?? "");
    if (!first && motionOk()) {
      anim = el.animate(outFrames(dir), { duration: 150, easing: "ease", fill: "forwards" });
      await anim.finished.catch(() => undefined);
    }
    if (job !== token) return;
    let html: string;
    try {
      html = await htmlPromise;
    } catch (err) {
      if (job !== token) return;
      const title = displayTitle(view.node) || view.node.title;
      el.innerHTML = `<h1 class="sr-only">${escapeHtml(title)}</h1><p class="mx-auto max-w-xl p-12 text-center text-muted">${escapeHtml((err as Error).message)}</p>`;
      setSession(null);
      return;
    }
    if (job !== token) return;
    el.innerHTML = withHeading(html, displayTitle(view.node) || view.node.title);
    el.dataset.live = "1";
    indexNodes(root);
    const saved = takePlace(view.node.route) ?? placeFor(view.node.route);
    window.scrollTo(0, 0);
    await framesLater();
    if (job !== token || !root.isConnected) return;
    if (saved) restorePlace(saved, root);
    paintMarks(view.node.route, root);
    setSession({ route: view.node.route, title: displayTitle(view.node), root, ready: true });
    setReady(true);
    refreshMark();
    const settling = root.getAnimations().some((item) => (item as CSSAnimation).animationName === "paper-settle");
    if (motionOk() && !(first && settling)) {
      anim = el.animate(inFrames(first ? "open" : dir), {
        duration: 230,
        easing: "cubic-bezier(0.2, 0.72, 0.18, 1)",
        fill: "both",
      });
    }
  }

  const onArticleClick = (event: MouseEvent) => {
    if (!ready() || !article) return;
    const target = event.target as HTMLElement | null;
    const block = target?.closest<HTMLElement>("p, li");
    if (!block || !article.contains(block)) return;
    if (!target?.classList.contains("pn") && !target?.closest(".gutter-mark")) return;
    const place = capturePlace(props.view.node.route, displayTitle(props.view.node), article);
    place.para = Number(block.dataset.i ?? "0");
    place.pn = block.querySelector(".pn")?.textContent?.trim() || undefined;
    place.snippet = (block.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 90);
    toggleBookmark(place);
    paintMarks(place.route, article);
    setMarked(isBookmarked(place.route, place.para));
    app.bumpMarks();
  };

  return (
    <>
      <TopBar
        brand={app.catalog.title}
        sub={displayTitle(props.view.node)}
        reader
        marked={marked()}
        onMark={toggleMark}
      />
      <div
        class="reader grid min-h-[calc(100dvh-var(--top-h,3.5rem))] lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)]"
        classList={{ "toc-open": app.tocOpen() }}
      >
        <button
          class={`toc-scrim fixed inset-x-0 bottom-0 top-[var(--top-h,3.5rem)] z-20 cursor-pointer border-0 bg-ink/30 transition-opacity duration-300 lg:hidden ${
            app.tocOpen() ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
          }`}
          type="button"
          tabindex={-1}
          aria-label="Đóng mục lục"
          onClick={() => app.setTocOpen(false)}
        />
        <aside
          class={`reader-toc fixed bottom-0 right-0 top-[var(--top-h,3.5rem)] z-30 flex w-[min(22rem,86vw)] flex-col overflow-hidden border-l border-rule bg-paper shadow-2xl transition-[transform,visibility] duration-300 lg:sticky lg:top-[var(--top-h,3.5rem)] lg:z-auto lg:h-[calc(100dvh-var(--top-h,3.5rem))] lg:w-auto lg:translate-x-0 lg:visible lg:border-l-0 lg:border-r lg:bg-base-200/40 lg:shadow-none ${
            app.tocOpen() ? "visible translate-x-0" : "invisible translate-x-full"
          }`}
          classList={{ open: app.tocOpen() }}
          id="reader-toc"
        >
          <p class="rtoc-kicker px-4 pb-1 pt-4 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
            Mục lục
          </p>
          <ReaderToc
            outline={frame().outline}
            active={() => frame().here}
            hrefOf={frame().hrefOf}
            current={() => frame().current}
          />
        </aside>
        <div class="reader-main min-w-0">
          <div class="reading-row lg:mx-auto lg:mt-5 lg:grid lg:w-[min(52rem,calc(100%-1.5rem))] lg:grid-cols-[8.6rem_minmax(0,1fr)] lg:items-start lg:gap-4">
            <EditionTabs view={props.view} here={frame().currentLeaf} />
            <article
              class="paper sutta mb-20 mt-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              classList={{ "is-pali": props.view.col.id === "pali" && !props.view.commentary }}
              id="sutta"
              role="tabpanel"
              tabindex={0}
              aria-labelledby={tabId(selectedTab(props.view))}
              ref={article}
              onClick={onArticleClick}
            >
              <div class="sutta-body" ref={body} />
            </article>
          </div>
          <nav class="nav-sutta sticky bottom-0 z-20 flex items-center justify-between gap-2 border-t border-rule bg-paper/90 px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md">
            <Show when={frame().prev} fallback={<span />}>
              {(hop) => (
                <AppLink
                  class="flex min-h-11 min-w-0 flex-1 items-center justify-start rounded-lg px-2 py-2 text-left text-sm leading-snug hover:bg-primary/10 hover:text-primary [overflow-wrap:anywhere] sm:text-[0.88rem]"
                  href={pathOf(hop().href)}
                  rel="prev"
                  onClick={() => {
                    setPinned(null);
                    arm("back");
                  }}
                >
                  ← {hop().title}
                </AppLink>
              )}
            </Show>
            <span class="pos hidden shrink-0 text-xs text-muted md:block">{frame().pos}</span>
            <Show when={frame().next} fallback={<span />}>
              {(hop) => (
                <AppLink
                  class="flex min-h-11 min-w-0 flex-1 items-center justify-end rounded-lg px-2 py-2 text-right text-sm leading-snug hover:bg-primary/10 hover:text-primary [overflow-wrap:anywhere] sm:text-[0.88rem]"
                  href={pathOf(hop().href)}
                  rel="next"
                  onClick={() => {
                    setPinned(null);
                    arm("forward");
                  }}
                >
                  {hop().title} →
                </AppLink>
              )}
            </Show>
          </nav>
          <Comments />
        </div>
      </div>
    </>
  );
}

function EditionTabs(props: { view: ReaderView; here: CatNode | null }) {
  const app = useApp();
  const [focused, setFocused] = createSignal<TabId | null>(null);
  let nav!: HTMLElement;
  const hrefFor = (id: TabId): string | null => {
    const view = props.view;
    if (id === "note") return `note/${view.node.route}`;
    // The commentary is hosted on whichever edition was open. That edition's
    // own route is the text; looking up a parallel would discard it.
    if (id === view.col.id) return view.node.route;
    // Follow the sidebar row being read, so switching edition keeps the place
    // even when several rows share one page of this edition.
    const row = props.here;
    const byRow = row ? (id === "new" ? row.route : parallelEdition(app.catalog, row, view.vol.id, id)) : null;
    return byRow ?? parallelEdition(app.catalog, view.node, view.vol.id, id);
  };
  const selected = (id: TabId) => selectedTab(props.view) === id;
  const tabbable = (id: TabId) => (focused() ?? selectedTab(props.view)) === id;
  const moveFocus = (from: TabId, to: "next" | "prev" | "first" | "last") => {
    const list = [...nav.querySelectorAll<HTMLAnchorElement>('a[role="tab"]:not([aria-disabled="true"])')];
    const at = list.findIndex((el) => el.id === tabId(from));
    if (at < 0 || !list.length) return;
    const index =
      to === "first" ? 0 : to === "last" ? list.length - 1 : (at + (to === "next" ? 1 : -1) + list.length) % list.length;
    list[index].focus();
  };
  const onTabKey = (event: KeyboardEvent & { currentTarget: HTMLAnchorElement }, id: TabId) => {
    const keys: Record<string, "next" | "prev" | "first" | "last"> = {
      ArrowRight: "next",
      ArrowDown: "next",
      ArrowLeft: "prev",
      ArrowUp: "prev",
      Home: "first",
      End: "last",
    };
    if (event.key in keys) {
      event.preventDefault();
      moveFocus(id, keys[event.key]);
    } else if (event.key === " ") {
      event.preventDefault();
      event.currentTarget.click();
    }
  };
  return (
    <nav
      class="edition-tabs sticky top-[var(--top-h,3.5rem)] z-20 flex flex-row gap-1.5 overflow-x-auto bg-paper/90 px-2 py-2 backdrop-blur-md lg:top-[calc(var(--top-h,3.5rem)+1.2rem)] lg:z-auto lg:flex-col lg:overflow-visible lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
      role="tablist"
      aria-label="Phiên bản"
      ref={nav}
      onFocusOut={(event) => {
        if (!nav.contains(event.relatedTarget as Node | null)) setFocused(null);
      }}
    >
      <For each={EDITIONS}>
        {([id, label]) => {
          const href = () => hrefFor(id);
          return (
            <Show
              when={href()}
              fallback={
                <span
                  class="is-missing flex min-h-11 shrink-0 items-center justify-center rounded-full border border-rule bg-base-100/80 px-3 py-2 text-center text-[0.78rem] leading-tight text-muted opacity-40 lg:w-full lg:shrink lg:justify-start lg:rounded-xl lg:text-left"
                  role="tab"
                  aria-selected="false"
                  aria-disabled="true"
                  tabindex={-1}
                >
                  {label}
                </span>
              }
            >
              {(dest) => (
                <a
                  id={tabId(id)}
                  class="flex min-h-11 shrink-0 items-center justify-center rounded-full border border-rule bg-base-100/80 px-3 py-2 text-center text-[0.78rem] leading-tight text-muted transition hover:border-primary hover:text-ink aria-selected:border-primary aria-selected:bg-primary/15 aria-selected:text-ink lg:w-full lg:shrink lg:justify-start lg:rounded-xl lg:text-left"
                  href={pathOf(dest())}
                  role="tab"
                  aria-selected={selected(id) ? "true" : "false"}
                  aria-controls="sutta"
                  tabindex={tabbable(id) ? 0 : -1}
                  ref={(el) => el.setAttribute("noscroll", "")}
                  onClick={(event) => {
                    setPinned(props.here?.route ?? null);
                    event.currentTarget.focus({ preventScroll: true });
                    arm("fade");
                  }}
                  onFocus={() => setFocused(id)}
                  onKeyDown={(event) => onTabKey(event, id)}
                >
                  {label}
                </a>
              )}
            </Show>
          );
        }}
      </For>
    </nav>
  );
}
