import { createMediaQuery } from "@solid-primitives/media";
import * as dialog from "@zag-js/dialog";
import { normalizeProps, useMachine } from "@zag-js/solid";
import X from "lucide-solid/icons/x";
import { createEffect, createMemo, Show, type JSX } from "solid-js";
import { useApp } from "../app-state";
import { NARROW } from "../media";

/**
 * List + detail: the list column of gnasdev/infra's AppShell beside the reading column.
 * Below `lg` the list is HeroUI's `drawer`, driven by a Zag modal dialog
 * (focus trap, Escape, scroll lock, focus return).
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
    // The classes drive visibility, so the sidebar keeps its slide-out transition.
    const { hidden: _hidden, id: _id, style: _style, ...rest } = api().getContentProps() as Record<string, unknown>;
    return rest;
  };

  const closed = () => narrow() && !app.tocOpen();
  const under = "top-[var(--top-h,3.75rem)]! h-[calc(100dvh-var(--top-h,3.75rem))]!";

  return (
    <div class="reader flex flex-1 items-start" classList={{ "toc-open": open() }}>
      <div class="reader-main flex min-w-0 flex-1 flex-col self-stretch">{props.children}</div>
      <Show when={narrow()}>
        <div
          class={`toc-scrim drawer__backdrop drawer__backdrop--opaque z-30! ${under}`}
          classList={{
            "pointer-events-auto": !closed(),
            "invisible opacity-0 transition-[opacity,visibility]": closed(),
          }}
          aria-hidden="true"
          onClick={() => app.setTocOpen(false)}
        />
      </Show>
      {/* Visibility only transitions on the way out: opening must be visible at once to take focus. */}
      {/* HeroUI's drawer classes take no breakpoint variant, so the width is read from the media query. */}
      <div
        class={
          narrow()
            ? `drawer__content drawer__content--right z-30! ${under}`
            : "sticky top-[var(--top-h,3.75rem)] order-first h-[calc(100dvh-var(--top-h,3.75rem))] w-80 shrink-0"
        }
        classList={{ "invisible transition-[visibility] duration-200": closed() }}
        data-exiting={closed() ? "true" : undefined}
      >
        {/* A div: an aside may not take the dialog role the drawer has. */}
        <div
          {...dialogProps()}
          class={`reader-toc flex min-h-0 flex-col overflow-hidden bg-surface ${narrow() ? "drawer__dialog p-0!" : "h-full w-full border-r"}`}
          classList={{ open: open() }}
          data-placement="right"
          id="reader-toc"
        >
          <div class="flex min-h-14 items-center justify-between gap-2 px-4">
            <p class="text-sm font-semibold text-muted">Mục lục</p>
            <button
              {...api().getCloseTriggerProps()}
              class="toc-close button button--ghost button--icon-only -mr-2 lg:hidden"
              aria-label="Đóng mục lục"
              title="Đóng mục lục (Esc)"
            >
              <X aria-hidden="true" />
            </button>
          </div>
          {props.sidebar}
        </div>
      </div>
    </div>
  );
}
