import { onCleanup, onMount, Show } from "solid-js";
import Bookmark from "lucide-solid/icons/bookmark";
import List from "lucide-solid/icons/list";
import { useApp } from "../app-state";
import { AppLink } from "./link";
import { Appearance } from "./appearance";
import { Logo } from "./logo";

/** The header of AppShell `layout="top"` (gnasdev/infra ui-shared/src/heroui/AppShell.tsx),
    shown on phones too because this app has no bottom bar. */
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
      class="top sticky top-0 z-40 border-b bg-surface pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]"
      ref={bar}
    >
      <div
        class="flex w-full items-center gap-2 px-3 py-2 md:gap-4 md:px-8"
        classList={{ "mx-auto max-w-6xl": !props.reader, "md:px-4": props.reader }}
      >
        <AppLink class="brand flex min-h-11 min-w-0 flex-1 items-center gap-2 md:gap-3 rounded-2xl focus-visible:focus-ring" href="/">
          <Logo class={props.reader ? "size-7 min-[430px]:size-8" : "size-8"} />
          <span class="min-w-0 leading-tight">
            <span
              class="block truncate font-semibold md:text-lg"
              classList={{ "text-base": !props.reader, "text-[0.8rem] min-[430px]:text-base": props.reader }}
            >
              {props.brand}
            </span>
            <Show when={props.sub}>
              <span class="block truncate text-xs text-muted">{props.sub}</span>
            </Show>
          </span>
        </AppLink>
        <div class="flex shrink-0 items-center gap-1">
          <Show when={props.reader}>
            <button
              class="toc-drawer button button--ghost button--icon-only lg:hidden"
              type="button"
              title="Mục lục (T)"
              aria-label="Mục lục"
              aria-haspopup="dialog"
              aria-controls="reader-toc"
              aria-expanded={app.tocOpen() ? "true" : "false"}
              onClick={() => app.toggleToc()}
            >
              <List aria-hidden="true" />
            </button>
            <Show when={props.onMark}>
              <button
                class="mark-toggle button button--icon-only"
                classList={{
                  "button--secondary": Boolean(props.marked),
                  "button--ghost": !props.marked,
                }}
                type="button"
                title={label()}
                aria-label={label()}
                aria-pressed={props.marked ? "true" : "false"}
                onClick={() => props.onMark?.()}
              >
                <Bookmark classList={{ "fill-current": Boolean(props.marked) }} aria-hidden="true" />
              </button>
            </Show>
          </Show>
          <Appearance reader={props.reader} />
        </div>
      </div>
    </header>
  );
}
