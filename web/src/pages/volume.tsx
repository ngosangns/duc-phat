import Search from "lucide-solid/icons/search";
import { createEffect, createSignal, For, Show } from "solid-js";
import { countLeaves, crumbParts } from "../catalog";
import { useApp } from "../app-state";
import { motionOk } from "../nav";
import { pathOf } from "../paths";
import type { VolumeView } from "../resolve";
import type { CatNode } from "../types";
import { AppLink } from "../components/link";
import { TopBar } from "../components/top-bar";
import { VolumeToc } from "../components/toc";

function Crumbs(props: { view: VolumeView }) {
  const node = () => (props.view.shared ? props.view.vol : props.view.node);
  const labels = () => {
    const map: Record<string, string> = {
      [props.view.col.id]: props.view.col.title,
      [props.view.vol.id]: props.view.vol.title,
    };
    const walk = (item: CatNode) => {
      map[item.id] = item.title;
      item.children?.forEach(walk);
    };
    walk(props.view.vol);
    return map;
  };
  return (
    <nav class="crumb breadcrumbs text-sm text-base-content/70" aria-label="Vị trí">
      <ul>
        <li>
          <AppLink class="inline-flex min-h-11 items-center hover:text-primary" href="/">
            Kệ sách
          </AppLink>
        </li>
        <For each={crumbParts(node().route)}>
          {(part) => {
            const id = part.split("/").pop() ?? part;
            const label = labels()[id] ?? id;
            const here = () => part === node().route;
            return (
              <li>
                <Show
                  when={here()}
                  fallback={
                    <AppLink class="inline-flex min-h-11 items-center hover:text-primary" href={pathOf(part)}>
                      {label}
                    </AppLink>
                  }
                >
                  <span class="here inline-flex min-h-11 items-center font-medium text-base-content" aria-current="page">
                    {label}
                  </span>
                </Show>
              </li>
            );
          }}
        </For>
      </ul>
    </nav>
  );
}

export function Volume(props: { view: VolumeView }) {
  const app = useApp();
  const [query, setQuery] = createSignal("");
  let pane: HTMLElement | undefined;
  let seen = "";
  createEffect(() => {
    const route = props.view.node.route;
    if (seen && seen !== route) setQuery("");
    if (pane && seen && seen !== route && motionOk()) {
      pane.animate(
        [
          { opacity: 0.45, transform: "translateY(10px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 240, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
      );
    }
    seen = route;
  });
  return (
    <>
      <TopBar brand={app.catalog.title} sub={props.view.col.title} />
      <main class="wrap toc-page mx-auto w-full max-w-3xl px-4 pb-20 pt-6 md:px-6" ref={pane}>
        <Crumbs view={props.view} />
        <header class="toc-head mt-4">
          <h1 class="font-serif text-3xl font-semibold tracking-tight md:text-4xl">
            {props.view.shown.title || props.view.vol.title}
          </h1>
          <Show when={props.view.shown.pali}>
            <p class="pali mt-1 font-serif italic text-base-content/70">{props.view.shown.pali}</p>
          </Show>
          <p class="toc-meta mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-base-content/70">
            {countLeaves(props.view.shown)} mục
          </p>
        </header>
        <label class="input toc-filter my-4 h-12 w-full gap-2 rounded-full text-base">
          <Search class="size-4 shrink-0 text-base-content/70" aria-hidden="true" />
          <input
            type="search"
            class="h-full"
            placeholder="Lọc tên kinh trong tập này…"
            aria-label="Lọc mục lục"
            value={query()}
            onInput={(event) => setQuery(event.currentTarget.value)}
          />
        </label>
        <VolumeToc view={props.view} query={query().trim().toLowerCase()} />
      </main>
    </>
  );
}
