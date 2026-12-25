import * as popover from "@zag-js/popover";
import { normalizeProps, useMachine } from "@zag-js/solid";
import ALargeSmall from "lucide-solid/icons/a-large-small";
import { createMemo, For, Show } from "solid-js";
import { themeLabel, useApp } from "../app-state";
import type { Theme } from "../types";

const THEMES: Theme[] = ["paper", "sepia", "night"];

/** Reading settings: HeroUI popover, button group and toggle-button group over a Zag popover. */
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
        class="appearance-toggle button button--ghost button--icon-only"
        aria-label={label()}
        title="Cỡ chữ và nền giấy"
      >
        <ALargeSmall aria-hidden="true" />
      </button>
      <div {...api().getPositionerProps()}>
        <div {...api().getContentProps()} class="popover z-50 w-72">
          <div class="popover__dialog flex flex-col gap-3">
            <Show when={props.reader}>
              <p {...api().getTitleProps()} class="popover__heading">
                Cỡ chữ
              </p>
              <div class="button-group button-group--horizontal button-group--full-width">
                <button
                  type="button"
                  class="button button--tertiary flex-1"
                  title="Chữ nhỏ hơn (-)"
                  aria-label="Chữ nhỏ hơn"
                  onClick={() => app.bumpFont(-0.05)}
                >
                  A−
                </button>
                <button
                  type="button"
                  class="button button--tertiary flex-1"
                  title="Chữ lớn hơn (+)"
                  aria-label="Chữ lớn hơn"
                  onClick={() => app.bumpFont(0.05)}
                >
                  A+
                </button>
              </div>
            </Show>
            <p class="popover__heading">Nền giấy</p>
            <div
              class="toggle-button-group toggle-button-group--horizontal toggle-button-group--full-width"
              role="group"
              aria-label="Nền giấy"
            >
              <For each={THEMES}>
                {(theme) => (
                  <button
                    type="button"
                    class="toggle-button"
                    aria-pressed={app.settings().theme === theme ? "true" : "false"}
                    data-selected={app.settings().theme === theme ? "true" : undefined}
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
