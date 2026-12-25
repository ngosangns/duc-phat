import ChevronRight from "lucide-solid/icons/chevron-right";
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
    <nav class="crumb" aria-label="Vị trí">
      <ol class="breadcrumbs flex-wrap">
        <li class="breadcrumbs__item">
          <AppLink class="breadcrumbs__link inline-flex items-center" href="/">
            Kệ sách
          </AppLink>
        </li>
        <For each={crumbParts(node().route)}>
          {(part) => {
            const id = part.split("/").pop() ?? part;
            const label = labels()[id] ?? id;
            const here = () => part === node().route;
            return (
              <li class="breadcrumbs__item min-w-0 shrink">
                <ChevronRight class="breadcrumbs__separator" aria-hidden="true" />
                <Show
                  when={here()}
                  fallback={
                    <AppLink class="breadcrumbs__link inline-flex items-center" href={pathOf(part)}>
                      {label}
                    </AppLink>
                  }
                >
                  <span
                    class="here breadcrumbs__link inline-flex items-center text-foreground"
                    data-current="true"
                    aria-current="page"
                  >
                    {label}
                  </span>
                </Show>
              </li>
            );
          }}
        </For>
      </ol>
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
      <main class="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 pb-16 md:p-8" ref={pane}>
        <Crumbs view={props.view} />
        <header>
          <h1 class="text-2xl font-semibold tracking-tight wrap-anywhere md:text-3xl">
            {props.view.shown.title || props.view.vol.title}
          </h1>
          <Show when={props.view.shown.pali}>
            <p class="pali text-sm text-muted italic">{props.view.shown.pali}</p>
          </Show>
          <p class="toc-meta text-sm text-muted">{countLeaves(props.view.shown)} mục</p>
        </header>
        <div class="search-field search-field--full-width">
          <div class="search-field__group toc-filter h-12">
            <Search class="search-field__search-icon ms-3 size-4 shrink-0 text-muted" data-slot="search-field-search-icon" aria-hidden="true" />
            <input
              type="search"
              class="search-field__input h-full min-w-0"
              placeholder="Lọc tên kinh trong tập này…"
              aria-label="Lọc mục lục"
              value={query()}
              onInput={(event) => setQuery(event.currentTarget.value)}
            />
          </div>
        </div>
        <VolumeToc view={props.view} query={query().trim().toLowerCase()} />
      </main>
    </>
  );
}
