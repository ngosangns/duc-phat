import { onCleanup, onMount, Show } from "solid-js";
import { themeLabel, useApp } from "../app-state";
import { AppLink } from "./link";
import { IconBookmark, IconList } from "./icons";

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
      class="top navbar sticky top-0 z-30 flex flex-wrap items-center gap-2 border-b border-rule bg-paper/90 px-3 pb-2 pt-[calc(0.5rem+env(safe-area-inset-top))] backdrop-blur-md md:px-4"
      style={{ "padding-left": "max(0.75rem, env(safe-area-inset-left))", "padding-right": "max(0.75rem, env(safe-area-inset-right))" }}
      ref={bar}
    >
      <AppLink
        class="brand flex min-h-11 w-full min-w-0 flex-col justify-center font-serif text-[1.05rem] leading-tight tracking-[0.02em] md:w-auto md:flex-1"
        href="/"
      >
        <span class="truncate">{props.brand}</span>
        <Show when={props.sub}>
          <small class="block truncate font-sans text-[0.72rem] font-normal uppercase tracking-[0.08em] text-muted">
            {props.sub}
          </small>
        </Show>
      </AppLink>
      <Show when={props.reader}>
        <nav class="flex w-full flex-wrap items-center gap-1.5 md:ml-auto md:w-auto">
          <button
            class="icon-btn icon-only toc-drawer btn btn-circle btn-ghost min-h-11 min-w-11 border border-rule bg-base-200/70 hover:border-primary lg:hidden"
            type="button"
            title="Mục lục (T)"
            aria-label="Mục lục"
            aria-haspopup="dialog"
            aria-controls="reader-toc"
            aria-expanded={app.tocOpen() ? "true" : "false"}
            onClick={() => app.toggleToc()}
          >
            <IconList />
          </button>
          <button
            class="icon-btn icon-only btn btn-circle btn-ghost min-h-11 min-w-11 border border-rule bg-base-200/70 hover:border-primary"
            classList={{
              "is-on": Boolean(props.marked),
              "border-primary bg-primary/15 text-primary": Boolean(props.marked),
            }}
            type="button"
            title={label()}
            aria-label={label()}
            aria-pressed={props.marked ? "true" : "false"}
            onClick={() => props.onMark?.()}
          >
            <IconBookmark filled={Boolean(props.marked)} />
          </button>
          <button
            class="icon-btn type-size btn btn-ghost min-h-11 min-w-11 border border-rule bg-base-200/70 px-3 text-sm hover:border-primary"
            type="button"
            title="Chữ nhỏ hơn"
            aria-label="Chữ nhỏ hơn"
            onClick={() => app.bumpFont(-0.05)}
          >
            A−
          </button>
          <button
            class="icon-btn type-size btn btn-ghost min-h-11 min-w-11 border border-rule bg-base-200/70 px-3 text-sm hover:border-primary"
            type="button"
            title="Chữ lớn hơn"
            aria-label="Chữ lớn hơn"
            onClick={() => app.bumpFont(0.05)}
          >
            A+
          </button>
          <button
            class="icon-btn btn btn-ghost min-h-11 min-w-11 border border-rule bg-base-200/70 px-3 text-sm hover:border-primary"
            type="button"
            title="Đổi nền giấy"
            aria-label={`Đổi nền giấy, đang dùng nền ${themeLabel(app.settings().theme)}`}
            onClick={() => app.cycleTheme()}
          >
            {themeLabel(app.settings().theme)}
          </button>
        </nav>
      </Show>
    </header>
  );
}
