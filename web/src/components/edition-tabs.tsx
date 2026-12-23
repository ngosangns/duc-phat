import * as tabs from "@zag-js/tabs";
import { mergeProps, normalizeProps, useMachine } from "@zag-js/solid";
import { createMemo, For, Show } from "solid-js";
import { useApp } from "../app-state";
import type { Edition } from "../editions";
import { createMediaQuery, NARROW } from "../media";
import { arm } from "../nav";
import { pathOf } from "../paths";
import { editionHref, type TabId } from "../reading";
import { NOT_IN_EDITION } from "./toc";
import { setPinned } from "../pin";
import { asEdition, type ReaderView } from "../resolve";
import type { CatNode } from "../types";

const EDITIONS = [
  ["new", "Bản dịch AI"],
  ["vn", "Bản dịch sưu tầm"],
  ["pali", "Tiếng Pali gốc"],
  ["note", "Giải nghĩa"],
] as const;

export const tabId = (id: TabId): string => `edition-tab-${id}`;
export const selectedTab = (view: ReaderView): TabId => (view.commentary ? "note" : asEdition(view.col.id));

/**
 * Zag tabs over real links: every edition keeps its own URL, arrows/Home/End
 * move focus and Enter/Space/click opens the edition (manual activation).
 */
export function EditionTabs(props: { view: ReaderView; here: CatNode | null }) {
  const app = useApp();
  const narrow = createMediaQuery(NARROW);
  const service = useMachine(tabs.machine, () => ({
    id: "edition",
    ids: { trigger: (value: string) => tabId(value as TabId) },
    value: selectedTab(props.view),
    activationMode: "manual" as const,
    orientation: narrow() ? ("horizontal" as const) : ("vertical" as const),
  }));
  const api = createMemo(() => tabs.connect(service, normalizeProps));

  // The tab stop follows the focused tab and returns to the selected one on leaving.
  const tabStop = () =>
    (api().getListProps() as Record<string, unknown>)["data-focus"] !== undefined
      ? (api().focusedValue ?? api().value)
      : api().value;

  const hrefFor = (id: TabId): string | null => editionHref(app.catalog, props.view, props.here, id);

  const triggerProps = (id: TabId) => {
    const { type: _type, disabled: _disabled, ...rest } = api().getTriggerProps({ value: id }) as Record<string, unknown>;
    return rest;
  };

  const linkProps = (id: TabId) =>
    mergeProps(() => triggerProps(id), {
      onClick: (event: MouseEvent & { currentTarget: HTMLElement }) => {
        setPinned(props.here?.route ?? null);
        event.currentTarget.focus({ preventScroll: true });
        arm("fade");
      },
      onKeyDown: (event: KeyboardEvent & { currentTarget: HTMLElement }) => {
        // A link does not activate on Space by itself.
        if (event.key === " ") {
          event.preventDefault();
          event.currentTarget.click();
          return;
        }
        // Zag handles the arrows along the list's orientation; the tabs have
        // always answered to the other pair too.
        const vertical = !narrow();
        const next = vertical ? "ArrowRight" : "ArrowDown";
        const prev = vertical ? "ArrowLeft" : "ArrowUp";
        if (event.key !== next && event.key !== prev) return;
        event.preventDefault();
        if (event.key === next) api().selectNext(id);
        else api().selectPrev(id);
      },
    });

  return (
    <nav
      {...api().getListProps()}
      class="edition-tabs tabs tabs-box sticky top-[var(--top-h,4rem)] z-20 grid grid-cols-4 gap-1 rounded-none bg-base-100/90 p-2 shadow-none backdrop-blur-md lg:top-[calc(var(--top-h,4rem)+1.2rem)] lg:z-auto lg:flex lg:flex-col lg:flex-nowrap lg:rounded-box lg:bg-base-200/60 lg:p-1.5 lg:backdrop-blur-none"
      aria-label="Phiên bản"
    >
      <For each={EDITIONS}>
        {([id, label]) => {
          const href = () => hrefFor(id);
          return (
            <Show
              when={href()}
              fallback={
                <span
                  class="is-missing tab h-auto min-h-11 whitespace-normal px-1 py-1 text-center text-[0.78rem] leading-tight text-base-content/70 opacity-40 lg:w-full lg:justify-start lg:px-3 lg:text-left"
                  role="tab"
                  aria-selected="false"
                  aria-disabled="true"
                  tabindex={-1}
                  title={NOT_IN_EDITION}
                >
                  <span class="flex flex-col">
                    {label}
                    <small class="text-[0.65rem] leading-tight">{NOT_IN_EDITION}</small>
                  </span>
                </span>
              }
            >
              {(dest) => (
                <a
                  {...linkProps(id)}
                  class="tab h-auto min-h-11 whitespace-normal px-1 py-1 text-center text-[0.78rem] leading-tight text-base-content/70 hover:text-base-content aria-selected:bg-primary/15 aria-selected:font-semibold aria-selected:text-base-content lg:w-full lg:justify-start lg:px-3 lg:text-left"
                  href={pathOf(dest())}
                  aria-controls="sutta"
                  tabindex={tabStop() === id ? 0 : -1}
                  ref={(el) => el.setAttribute("noscroll", "")}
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
