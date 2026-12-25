import { createEffect, createSignal, onCleanup, Show } from "solid-js";
import { useLocation } from "@solidjs/router";
import { useApp } from "../app-state";

const COMMENTS_ORIGIN: string = import.meta.env.VITE_COMMENTS_ORIGIN || "https://comments.gnas.dev";
const SCRIPT_MARK = "data-comment-widget";

function slugFor(pathname: string): string {
  const path = decodeURI(pathname).replace(/\/+$/, "").replace(/[^a-zA-Z0-9_\-./]+/g, "-");
  return `phat${path}`.slice(0, 200);
}

export function Comments(props: { ready: boolean }) {
  const location = useLocation();
  const app = useApp();
  const [down, setDown] = createSignal(false);
  const [attempt, setAttempt] = createSignal(0);
  const [pending, setPending] = createSignal<HTMLDivElement | null>(null);
  let section!: HTMLElement;
  let holder!: HTMLDivElement;

  const dark = () => (app.settings().theme === "night" ? "dark" : "light");

  createEffect(() => {
    const pathname = location.pathname;
    attempt();
    setDown(false);
    const slot = document.createElement("div");
    slot.id = "garrul";
    slot.className = "min-h-16";
    slot.dataset.slug = slugFor(pathname);
    slot.dataset.api = COMMENTS_ORIGIN;
    slot.dataset.lang = "vi";
    slot.dataset.url = `${window.location.origin}${pathname}`;
    holder.replaceChildren(slot);
    setPending(slot);
  });

  createEffect(() => {
    const slot = pending();
    if (!slot || !props.ready) return;

    const load = () => {
      setPending(null);
      slot.dataset.title = document.title;
      document.querySelector(`script[${SCRIPT_MARK}]`)?.remove();
      const script = document.createElement("script");
      script.src = `${COMMENTS_ORIGIN}/embed.js`;
      script.defer = true;
      script.setAttribute(SCRIPT_MARK, "");
      script.addEventListener("error", () => {
        script.remove();
        if (slot.isConnected) setDown(true);
      });
      document.head.append(script);
    };

    if (/^#(garrul-comment-|comments$)/.test(window.location.hash)) {
      load();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        load();
      },
      { rootMargin: "200px" },
    );
    observer.observe(section);
    onCleanup(() => observer.disconnect());
  });

  createEffect(() => {
    const theme = dark();
    location.pathname;
    attempt();
    queueMicrotask(() => holder.firstElementChild?.setAttribute("data-theme", theme));
  });

  return (
    <section
      id="comments"
      ref={section}
      class="comments mx-auto mb-16 flex w-full max-w-3xl flex-col gap-3 px-4 pt-8"
      classList={{ "card card--default mt-6": app.settings().theme !== "night" }}
      aria-labelledby="comments-heading"
    >
      <h2 id="comments-heading" class="text-lg font-semibold">
        Bình luận
      </h2>
      <p class="text-sm text-muted">
        Bình luận hiện sau khi được duyệt. Lưu lại: tên, nội dung, IP đã băm và loại trình duyệt.
      </p>
      <a class="inline-flex min-h-11 items-center self-start text-sm underline" href="/quyen-rieng-tu" target="_blank" rel="external">
        Quyền riêng tư
      </a>
      <div ref={holder} />
      <Show when={down()}>
        <p role="status" class="flex flex-wrap items-center gap-2">
          <span>Không tải được phần bình luận.</span>
          <button type="button" class="button button--secondary min-h-11" onClick={() => setAttempt((n) => n + 1)}>
            Thử lại
          </button>
        </p>
      </Show>
    </section>
  );
}
