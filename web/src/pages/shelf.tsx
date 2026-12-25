import X from "lucide-solid/icons/x";
import { For, Show } from "solid-js";
import { countLeaves } from "../catalog";
import { useApp } from "../app-state";
import { pathOf } from "../paths";
import { armPlace } from "../session";
import { loadBookmarks, mostRecent, placeLabel, removeBookmark, type Place } from "../store";
import type { CatNode } from "../types";
import { AppLink } from "../components/link";
import { TopBar } from "../components/top-bar";

function Cover(props: { vol: CatNode }) {
  return (
    <AppLink class="cover card card--default min-h-36" href={pathOf(props.vol.route)}>
      <span class="card__header gap-1">
        <Show when={props.vol.pali}>
          <span class="cover-pali card__description italic">{props.vol.pali}</span>
        </Show>
        <span class="cover-title card__title text-lg leading-snug">{props.vol.title}</span>
      </span>
      <span class="cover-meta chip chip--default chip--soft mt-auto">
        <span class="chip__label">{countLeaves(props.vol)} mục</span>
      </span>
    </AppLink>
  );
}

function Continue(props: { place: Place }) {
  const extra = () => [placeLabel(props.place), props.place.snippet].filter(Boolean).join(" · ");
  return (
    <section>
      <AppLink class="continue card card--default gap-1" href={pathOf(props.place.route)}>
        <span class="card__title text-base">
          Đọc tiếp · <em class="text-accent not-italic">{props.place.title}</em>
        </span>
        <Show when={extra()}>
          <span class="card__description break-words">{extra()}</span>
        </Show>
      </AppLink>
    </section>
  );
}

export function Shelf() {
  const app = useApp();
  const recent = () => {
    app.markRev();
    const place = mostRecent();
    return place?.route.startsWith("new/") ? place : undefined;
  };
  const marks = () => {
    app.markRev();
    return loadBookmarks().filter((mark) => mark.route.startsWith("new/"));
  };
  const cols = app.catalog.collections.filter((col) => col.id === "new");
  return (
    <>
      <TopBar brand={app.catalog.title} sub={app.catalog.subtitle} />
      <main class="mx-auto flex w-full max-w-4xl flex-col gap-4 p-4 md:gap-6 md:p-8">
        <h1 class="sr-only">{app.catalog.title}</h1>
        <Show when={recent()}>{(place) => <Continue place={place()} />}</Show>
        <Show when={marks().length > 0}>
          <section class="marks-shelf flex flex-col gap-2">
            <h2 class="text-lg font-semibold">Đánh dấu</h2>
            <ul class="card card--default gap-1 p-2">
              <For each={marks()}>
                {(mark) => (
                  <li class="flex items-center gap-2">
                    <AppLink
                      class="list-box-item min-w-0 flex-1 flex-col items-start gap-0.5"
                      href={pathOf(mark.route)}
                      onClick={() => armPlace(mark)}
                    >
                      <strong class="block text-sm font-medium break-words">{mark.title}</strong>
                      <span class="block text-sm break-words text-muted">
                        {placeLabel(mark)}
                        {mark.snippet ? ` · ${mark.snippet}` : ""}
                      </span>
                    </AppLink>
                    <button
                      type="button"
                      class="mark-remove button button--ghost button--icon-only shrink-0"
                      title="Xóa dấu"
                      aria-label="Xóa dấu"
                      onClick={() => {
                        removeBookmark(mark.id);
                        app.bumpMarks();
                      }}
                    >
                      <X aria-hidden="true" />
                    </button>
                  </li>
                )}
              </For>
            </ul>
          </section>
        </Show>
        <For each={cols}>
          {(col) => (
            <section class={`shelf col-${col.id}`} id={`shelf-${col.id}`}>
              <div class="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
                <For each={col.volumes}>{(vol) => <Cover vol={vol} />}</For>
              </div>
            </section>
          )}
        </For>
      </main>
    </>
  );
}
