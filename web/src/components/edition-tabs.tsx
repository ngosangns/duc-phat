import * as tabs from "@zag-js/tabs";
import { mergeProps, normalizeProps, useMachine } from "@zag-js/solid";
import { createMemo, For, Show } from "solid-js";
import { useApp } from "../app-state";
import type { Edition } from "../editions";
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
  const service = useMachine(tabs.machine, () => ({
    id: "edition",
    ids: { trigger: (value: string) => tabId(value as TabId) },
    value: selectedTab(props.view),
    activationMode: "manual" as const,
    orientation: "horizontal" as const,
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
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        if (event.key === "ArrowDown") api().selectNext(id);
        else api().selectPrev(id);
      },
    });

  const selected = (id: TabId) => (api().value === id ? "true" : "false");

  return (
    <div class="tabs sticky top-[var(--top-h,3.75rem)] z-20 bg-background py-2">
      <div class="tabs__list-container w-full">
        <nav {...api().getListProps()} class="edition-tabs tabs__list grid w-full grid-cols-4" aria-label="Phiên bản">
          <For each={EDITIONS}>
            {([id, label]) => {
              const href = () => hrefFor(id);
              return (
                <Show
                  when={href()}
                  fallback={
                    <span
                      class="is-missing tabs__tab h-auto min-w-0 self-stretch px-1 text-xs sm:text-sm"
                      role="tab"
                      aria-selected="false"
                      aria-disabled="true"
                      tabindex={-1}
                      title={NOT_IN_EDITION}
                    >
                      <span class="flex flex-col py-1 leading-tight">
                        {label}
                        <small class="text-xs">{NOT_IN_EDITION}</small>
                      </span>
                    </span>
                  }
                >
                  {(dest) => (
                    <a
                      {...linkProps(id)}
                      class="tabs__tab h-auto min-w-0 self-stretch px-1 text-xs sm:text-sm"
                      data-selected={selected(id)}
                      href={pathOf(dest())}
                      aria-controls="sutta"
                      tabindex={tabStop() === id ? 0 : -1}
                      ref={(el) => el.setAttribute("noscroll", "")}
                    >
                      <Show when={api().value === id}>
                        <span class="tabs__indicator" />
                      </Show>
                      <span class="min-w-0 py-1 leading-tight">{label}</span>
                    </a>
                  )}
                </Show>
              );
            }}
          </For>
        </nav>
      </div>
    </div>
  );
}
