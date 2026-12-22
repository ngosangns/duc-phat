import { createEffect, createSignal, onCleanup, onMount } from "solid-js";
import { useLocation } from "@solidjs/router";
import { useApp } from "../app-state";

const COMMENTS_ORIGIN = "https://comments.sang.id.vn";
const SLOT_ID = "phat-comments";
const REPO = "ngosangns/phat.gnas.dev-comments";
const REPO_ID = "R_kgDOU5D_UA";
const CATEGORY = "Announcements";
const CATEGORY_ID = "DIC_kwDOU5D_UM4DG5Et";

type CommentPage = {
  repo: string;
  repoId: string;
  category: string;
  categoryId: string;
  origin: string;
  backLink: string;
  term: string;
  strict: boolean;
  description: string;
};

type CommentAppearance = {
  theme: string;
  lang: string;
  reactionsEnabled: boolean;
  inputPosition: "top" | "bottom";
};

type MountedComments = {
  updateAppearance(appearance: Partial<CommentAppearance>): void;
  replacePage(page: CommentPage): void;
  dispose(): void;
};

type CommentsModule = {
  mountComments(
    target: HTMLElement,
    options: { service: string; page: CommentPage; appearance: CommentAppearance },
  ): MountedComments;
};

function giscusTheme(theme: string): string {
  if (theme === "night") return "dark";
  if (theme === "sepia") return "gruvbox_light";
  return "light";
}

/** Same pathname mapping the iframe used, so existing discussion threads stay attached. */
function termOf(pathname: string): string {
  return pathname.length < 2 ? "index" : pathname.slice(1).replace(/\.\w+$/, "");
}

function pageUrl(): string {
  const url = new URL(window.location.href);
  url.searchParams.delete("giscus");
  url.hash = "";
  return url.toString();
}

function pageDescription(): string {
  return (document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? "")
    .replace(/\s+/g, " ")
    .slice(0, 2000);
}

function pageFor(pathname: string): CommentPage {
  const url = pageUrl();
  return {
    repo: REPO,
    repoId: REPO_ID,
    category: CATEGORY,
    categoryId: CATEGORY_ID,
    origin: url,
    backLink: url,
    term: termOf(pathname),
    strict: true,
    description: pageDescription(),
  };
}

let modulePromise: Promise<CommentsModule> | undefined;

function loadComments(): Promise<CommentsModule> {
  if (!modulePromise) {
    modulePromise = import(/* @vite-ignore */ `${COMMENTS_ORIGIN}/native.js`) as Promise<CommentsModule>;
    modulePromise.catch(() => {
      modulePromise = undefined;
    });
  }
  return modulePromise;
}

function ensureStyles(): void {
  if (document.querySelector(`link[data-comments-style="${COMMENTS_ORIGIN}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `${COMMENTS_ORIGIN}/native.css`;
  link.dataset.commentsStyle = COMMENTS_ORIGIN;
  document.head.append(link);
}

/**
 * Native giscusflare rendering (comments.sang.id.vn), not the iframe embed.
 * Cloudflare injects its RUM beacon into HTML widget responses served from
 * sang.id.vn, and the widget's own CSP blocks that script. Rendering natively
 * removes the iframe document and its CSP from the page.
 */
export function Comments() {
  const location = useLocation();
  const app = useApp();
  const [comments, setComments] = createSignal<CommentsModule | null>(null);
  let slot!: HTMLDivElement;
  let mounted: MountedComments | undefined;
  let mountedPath = "";

  onMount(() => {
    let alive = true;
    void loadComments()
      .then((mod) => {
        if (alive) setComments(() => mod);
      })
      .catch(() => {
        if (alive) slot.textContent = "Không tải được bình luận.";
      });
    onCleanup(() => {
      alive = false;
      mounted?.dispose();
      mounted = undefined;
    });
  });

  createEffect(() => {
    const mod = comments();
    const pathname = location.pathname;
    const theme = giscusTheme(app.settings().theme);
    if (!mod || !slot) return;
    if (!mounted) {
      ensureStyles();
      mounted = mod.mountComments(slot, {
        service: COMMENTS_ORIGIN,
        page: pageFor(pathname),
        appearance: { theme, lang: "vi", reactionsEnabled: true, inputPosition: "bottom" },
      });
      mountedPath = pathname;
      return;
    }
    if (mountedPath !== pathname) {
      mounted.replacePage(pageFor(pathname));
      mountedPath = pathname;
    }
    mounted.updateAppearance({ theme });
  });

  return (
    <section
      id="comments"
      class="comments mx-auto mb-16 w-full max-w-2xl px-4 md:px-6"
      aria-labelledby="comments-heading"
    >
      <h2 id="comments-heading" class="mb-3 mt-8 font-sans text-lg font-semibold tracking-wide">
        Bình luận
      </h2>
      <div id={SLOT_ID} class="min-h-16" ref={slot} />
    </section>
  );
}
