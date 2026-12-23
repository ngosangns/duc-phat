import * as dialog from "@zag-js/dialog";
import { normalizeProps, useMachine } from "@zag-js/solid";
import X from "lucide-solid/icons/x";
import { createEffect, createMemo, type JSX } from "solid-js";
import { useApp } from "../app-state";
import { createMediaQuery, NARROW } from "../media";
import { Logo } from "./logo";

/**
 * Sidebar + reading column. Layout is daisyUI's `drawer`; below `lg` the open
 * sidebar is a Zag modal dialog (focus trap, Escape, scroll lock, focus return).
 */
export function ReaderShell(props: { sidebar: JSX.Element; children: JSX.Element }) {
  const app = useApp();
  const narrow = createMediaQuery(NARROW);
  const open = () => narrow() && app.tocOpen();
  createEffect(() => {
    if (!narrow()) app.setTocOpen(false);
  });

  const service = useMachine(dialog.machine, () => ({
    id: "reader-toc",
    ids: { content: "reader-toc", closeTrigger: "reader-toc-close" },
    open: open(),
    onOpenChange: (details: { open: boolean }) => app.setTocOpen(details.open),
    "aria-label": "Mục lục",
    initialFocusEl: () => document.querySelector<HTMLElement>("#reader-toc a.active"),
    finalFocusEl: () => document.querySelector<HTMLElement>(".toc-drawer"),
    // The top bar stays usable above the drawer, including its own toggle button.
    persistentElements: [() => document.querySelector<HTMLElement>(".top")],
  }));
  const api = createMemo(() => dialog.connect(service, normalizeProps));

  // Only the open drawer is a dialog; on desktop the same element is a plain sidebar.
  const dialogProps = () => {
    if (!open()) return {};
    // daisyUI's drawer drives visibility, so the sidebar keeps its slide-out transition.
    const { hidden: _hidden, id: _id, style: _style, ...rest } = api().getContentProps() as Record<string, unknown>;
    return rest;
  };

  return (
    <div
      class="reader drawer min-h-[calc(100dvh-var(--top-h,3.5rem))] max-lg:drawer-end max-lg:grid-cols-[minmax(0,1fr)] lg:drawer-open lg:grid-cols-[22rem_minmax(0,1fr)]"
      classList={{ "toc-open": open() }}
    >
      <input class="drawer-toggle" type="checkbox" checked={open()} tabindex={-1} aria-hidden="true" />
      <div class="drawer-content reader-main">{props.children}</div>
      {/* Visibility only transitions on the way out: opening must be visible at once to take focus. */}
      <div
        class="drawer-side top-[var(--top-h,3.5rem)] z-30 h-[calc(100dvh-var(--top-h,3.5rem))] delay-0 lg:z-auto"
        classList={{ "[transition-property:opacity]": open() }}
      >
        <div class="drawer-overlay toc-scrim bg-base-content/30" aria-hidden="true" onClick={() => app.setTocOpen(false)} />
        <aside
          {...dialogProps()}
          class="reader-toc flex h-full w-[min(22rem,86vw)] flex-col overflow-hidden border-l border-base-300 bg-base-100 shadow-2xl lg:w-full lg:border-l-0 lg:border-r lg:bg-base-200/40 lg:shadow-none"
          classList={{ open: open() }}
          id="reader-toc"
        >
          <div class="flex items-center justify-between gap-2 px-4 pb-1 pt-4 max-lg:pt-1">
            <p class="rtoc-kicker flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-base-content/70">
              <Logo class="size-4" />
              Mục lục
            </p>
            <button
              {...api().getCloseTriggerProps()}
              class="toc-close btn btn-circle btn-ghost -mr-2 size-11 lg:hidden"
              aria-label="Đóng mục lục"
              title="Đóng mục lục (Esc)"
            >
              <X class="size-5" aria-hidden="true" />
            </button>
          </div>
          {props.sidebar}
        </aside>
      </div>
    </div>
  );
}
