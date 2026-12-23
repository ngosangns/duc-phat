import { onCleanup, onMount, Show } from "solid-js";
import Bookmark from "lucide-solid/icons/bookmark";
import List from "lucide-solid/icons/list";
import { useApp } from "../app-state";
import { AppLink } from "./link";
import { Appearance } from "./appearance";
import { Logo } from "./logo";

export function TopBar(props: {
  brand: string;
  sub: string;
  reader?: boolean;
  marked?: boolean;
  onMark?: () => void;
}) {
  const app = useApp();
  const label = () => (props.marked ? "Bỏ đánh dấu (B)" : "Đánh dấu chỗ đang đọc (B)");
  let bar!: HTMLElement;
  onMount(() => {
    // Publish the real rendered height (incl. safe-area + wrapped rows) so
    // sticky elements below can anchor to it instead of a hardcoded guess.
    const set = () =>
      document.documentElement.style.setProperty("--top-h", `${bar.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(bar);
    onCleanup(() => ro.disconnect());
  });
  return (
    <header
      class="top navbar sticky top-0 z-40 gap-1 border-b border-base-300 bg-base-100/90 py-2 pt-[calc(0.5rem+env(safe-area-inset-top))] backdrop-blur-md"
      style={{ "padding-left": "max(0.75rem, env(safe-area-inset-left))", "padding-right": "max(0.75rem, env(safe-area-inset-right))" }}
      ref={bar}
    >
      <AppLink
        class="brand flex min-h-11 min-w-0 flex-1 items-center gap-2 min-[430px]:gap-2.5 font-serif text-[0.92rem] leading-tight min-[430px]:text-base tracking-[0.02em] md:text-[1.05rem]"
        classList={{ "max-[429px]:gap-1.5 max-[429px]:text-[0.8rem] max-[429px]:tracking-normal": props.reader }}
        href="/"
      >
        <Logo class={props.reader ? "size-6 min-[430px]:size-7 md:size-8" : "size-7 md:size-8"} />
        <span class="min-w-0">
          <span class="block truncate">{props.brand}</span>
          <Show when={props.sub}>
            <small class="block truncate font-sans text-[0.72rem] font-normal uppercase tracking-[0.08em] text-base-content/70">
              {props.sub}
            </small>
          </Show>
        </span>
      </AppLink>
      <div class="flex shrink-0 items-center gap-1">
        <Show when={props.reader}>
          <button
            class="toc-drawer btn btn-circle btn-ghost size-11 lg:hidden"
            type="button"
            title="Mục lục (T)"
            aria-label="Mục lục"
            aria-haspopup="dialog"
            aria-controls="reader-toc"
            aria-expanded={app.tocOpen() ? "true" : "false"}
            onClick={() => app.toggleToc()}
          >
            <List class="size-5" aria-hidden="true" />
          </button>
          <Show when={props.onMark}>
            <button
              class="mark-toggle btn btn-circle btn-ghost size-11"
              classList={{ "bg-primary/15 text-primary": Boolean(props.marked) }}
              type="button"
              title={label()}
              aria-label={label()}
              aria-pressed={props.marked ? "true" : "false"}
              onClick={() => props.onMark?.()}
            >
              <Bookmark class="size-5" classList={{ "fill-current": Boolean(props.marked) }} aria-hidden="true" />
            </button>
          </Show>
        </Show>
        <Appearance reader={props.reader} />
      </div>
    </header>
  );
}
