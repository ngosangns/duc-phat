import * as popover from "@zag-js/popover";
import { normalizeProps, useMachine } from "@zag-js/solid";
import ALargeSmall from "lucide-solid/icons/a-large-small";
import { createMemo, For, Show } from "solid-js";
import { themeLabel, useApp } from "../app-state";
import type { Theme } from "../types";

const THEMES: Theme[] = ["paper", "sepia", "night"];

/** Reading settings in a Zag popover: paper colour everywhere, type size in the reader. */
export function Appearance(props: { reader?: boolean }) {
  const app = useApp();
  const service = useMachine(popover.machine, () => ({
    id: "appearance",
    positioning: { placement: "bottom-end" as const },
  }));
  const api = createMemo(() => popover.connect(service, normalizeProps));
  const label = () => `Hiển thị, đang dùng nền ${themeLabel(app.settings().theme)}`;
  return (
    <div class="appearance">
      <button
        {...api().getTriggerProps()}
        class="appearance-toggle btn btn-circle btn-ghost size-11"
        aria-label={label()}
        title="Cỡ chữ và nền giấy"
      >
        <ALargeSmall class="size-5" aria-hidden="true" />
      </button>
      <div {...api().getPositionerProps()}>
        <div
          {...api().getContentProps()}
          class="card card-border z-50 w-64 border-base-300 bg-base-100 font-sans shadow-xl"
        >
          <div class="card-body gap-3 p-3">
            <Show when={props.reader}>
              <p {...api().getTitleProps()} class="text-xs font-semibold uppercase tracking-[0.12em] text-base-content/70">
                Cỡ chữ
              </p>
              <div class="join w-full">
                <button
                  type="button"
                  class="btn join-item min-h-11 flex-1"
                  title="Chữ nhỏ hơn (-)"
                  aria-label="Chữ nhỏ hơn"
                  onClick={() => app.bumpFont(-0.05)}
                >
                  A−
                </button>
                <button
                  type="button"
                  class="btn join-item min-h-11 flex-1 text-lg"
                  title="Chữ lớn hơn (+)"
                  aria-label="Chữ lớn hơn"
                  onClick={() => app.bumpFont(0.05)}
                >
                  A+
                </button>
              </div>
            </Show>
            <p class="text-xs font-semibold uppercase tracking-[0.12em] text-base-content/70">Nền giấy</p>
            <div class="join w-full" role="group" aria-label="Nền giấy">
              <For each={THEMES}>
                {(theme) => (
                  <button
                    type="button"
                    class="btn join-item min-h-11 flex-1 aria-pressed:btn-primary"
                    aria-pressed={app.settings().theme === theme ? "true" : "false"}
                    onClick={() => app.setTheme(theme)}
                  >
                    {themeLabel(theme)}
                  </button>
                )}
              </For>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
