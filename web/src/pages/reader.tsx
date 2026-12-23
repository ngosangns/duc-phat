import { createEffect, createMemo, createSignal, on, onCleanup, onMount, Show } from "solid-js";
import { useNavigate } from "@solidjs/router";
import ArrowLeft from "lucide-solid/icons/arrow-left";
import ArrowRight from "lucide-solid/icons/arrow-right";
import { displayTitle } from "../catalog";
import { useApp } from "../app-state";
import { arm, inFrames, motionOk, navDir, outFrames, type Dir } from "../nav";
import { dataUrl, pathOf, SUTTA_CLOSE, SUTTA_OPEN } from "../paths";
import { pinned, setPinned } from "../pin";
import { readingFrame, type Hop } from "../reading";
import type { ReaderView } from "../resolve";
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
import { EditionTabs, selectedTab, tabId } from "../components/edition-tabs";
import { AppLink } from "../components/link";
import { ReaderShell } from "../components/reader-shell";
import { ReaderToc } from "../components/toc";
import { TopBar } from "../components/top-bar";
import { Comments } from "../components/comments";

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function noteHtml(title: string): string {
  return `<h1>Giải nghĩa</h1><p><strong>${escapeHtml(title)}</strong></p><p>Thư viện chưa có bản giải nghĩa riêng cho bài này.</p>`;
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
    if (props.view.commentary) return;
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
      if (target?.closest?.(".edition-tabs, .appearance [data-part=content]")) return;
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

  async function present(job: number, view: ReaderView, dir: Dir) {
    const root = article;
    const el = body;
    if (!root || !el || job !== token) return;
    anim?.cancel();
    setReady(false);
    // Until its text is replaced, the page being left keeps the session, so
    // scrolling it while the next one loads is still saved.
    const leave = () => {
      flushSession();
      setSession(null);
    };
    const first = !el.dataset.live;
    if (first && !view.commentary) el.innerHTML = `<p class="p-8 text-center text-base-content/70">Đang mở sách…</p>`;
    const htmlPromise = view.commentary ? Promise.resolve(noteHtml(displayTitle(view.node))) : loadSutta(view.node.route, view.node.path ?? "");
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
      leave();
      el.innerHTML = `<h1 class="sr-only">${escapeHtml(title)}</h1><p class="mx-auto max-w-xl p-12 text-center text-base-content/70">${escapeHtml((err as Error).message)}</p>`;
      return;
    }
    if (job !== token) return;
    leave();
    el.innerHTML = withHeading(html, displayTitle(view.node) || view.node.title);
    el.dataset.live = "1";
    // Which page the text on screen belongs to.
    el.dataset.page = view.commentary ? `note/${view.node.route}` : view.node.route;
    indexNodes(root);
    const saved = view.commentary ? undefined : takePlace(view.node.route) ?? placeFor(view.node.route);
    window.scrollTo(0, 0);
    await framesLater();
    if (job !== token || !root.isConnected) return;
    if (saved) restorePlace(saved, root);
    if (!view.commentary) {
      paintMarks(view.node.route, root);
      setSession({ route: view.node.route, title: displayTitle(view.node), root, ready: true });
      setReady(true);
      refreshMark();
    }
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
        marked={!props.view.commentary && marked()}
        onMark={props.view.commentary ? undefined : toggleMark}
      />
      <ReaderShell
        sidebar={
          <ReaderToc
            outline={frame().outline}
            active={() => frame().here}
            hrefOf={frame().hrefOf}
            current={() => frame().current}
          />
        }
      >
        <div class="reading-row lg:mx-auto lg:mt-5 lg:grid lg:w-[min(52rem,calc(100%-1.5rem))] lg:grid-cols-[8.6rem_minmax(0,1fr)] lg:items-start lg:gap-4">
          <EditionTabs view={props.view} here={frame().currentLeaf} />
          <article
            class="paper sutta card card-border mx-auto w-[min(42rem,calc(100%-1rem))] bg-base-100 px-4 py-6 shadow-xl sm:w-[min(42rem,calc(100%-2rem))] sm:px-9 sm:py-10 mb-20 mt-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            classList={{ "is-pali": props.view.col.id === "pali" && !props.view.commentary }}
            id="sutta"
            role="tabpanel"
            tabindex={0}
            aria-labelledby={tabId(selectedTab(props.view))}
            ref={article}
            onClick={onArticleClick}
          >
            {/* Not a <p>: saved places and bookmarks count paragraphs and list items. */}
            <Show when={frame().shared > 1 ? frame().currentLeaf : null}>
              {(leaf) => (
                <div class="shared-page alert mb-4 block font-sans text-sm" role="status">
                  Trang này gộp {frame().shared} mục của mục lục. Đang chọn: <strong>{leaf().title}</strong>
                </div>
              )}
            </Show>
            <div class="sutta-body" ref={body} />
          </article>
        </div>
        <nav class="nav-sutta sticky bottom-0 z-20 flex items-center justify-between gap-2 border-t border-base-300 bg-base-100/90 px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md">
          <Show when={frame().prev} fallback={<span />}>
            {(hop) => (
              <AppLink
                class="btn btn-ghost h-auto min-h-11 min-w-0 flex-1 flex-nowrap justify-start text-left gap-2 px-2 py-2 text-sm font-normal leading-snug [overflow-wrap:anywhere]"
                href={pathOf(hop().href)}
                rel="prev"
                onClick={() => {
                  setPinned(null);
                  arm("back");
                }}
              >
                <ArrowLeft class="size-4 shrink-0" aria-hidden="true" />
                <span class="min-w-0">{hop().title}</span>
              </AppLink>
            )}
          </Show>
          <span class="pos hidden shrink-0 text-xs text-base-content/70 md:block">{frame().pos}</span>
          <Show when={frame().next} fallback={<span />}>
            {(hop) => (
              <AppLink
                class="btn btn-ghost h-auto min-h-11 min-w-0 flex-1 flex-nowrap justify-end text-right gap-2 px-2 py-2 text-sm font-normal leading-snug [overflow-wrap:anywhere]"
                href={pathOf(hop().href)}
                rel="next"
                onClick={() => {
                  setPinned(null);
                  arm("forward");
                }}
              >
                <span class="min-w-0">{hop().title}</span>
                <ArrowRight class="size-4 shrink-0" aria-hidden="true" />
              </AppLink>
            )}
          </Show>
        </nav>
        <Comments />
      </ReaderShell>
    </>
  );
}
