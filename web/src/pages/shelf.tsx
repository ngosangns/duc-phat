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

function finePointer(): boolean {
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !window.matchMedia("(hover: none)").matches
  );
}

function tilt(event: PointerEvent): void {
  if (!finePointer()) return;
  const el = event.currentTarget as HTMLElement;
  const rect = el.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  el.style.setProperty("--tilt-x", `${(-y * 9).toFixed(2)}deg`);
  el.style.setProperty("--tilt-y", `${(x * 12 - 6).toFixed(2)}deg`);
}

function untilt(event: PointerEvent): void {
  const el = event.currentTarget as HTMLElement;
  el.style.removeProperty("--tilt-x");
  el.style.removeProperty("--tilt-y");
}

function Cover(props: { vol: CatNode }) {
  return (
    <AppLink
      class="cover group relative flex aspect-[168/230] flex-col rounded-r-lg border-l-[14px] border-black/35 bg-[var(--cover)] text-[#f6ead7] shadow-[10px_16px_28px_rgba(40,24,8,0.28)] transition duration-300 ease-out [transform:translateY(var(--lift,0px))_rotateZ(var(--lean,-1.4deg))_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,-8deg))] [transform-origin:50%_100%] [transform-style:preserve-3d] even:[--lean:1.1deg] [&:nth-child(3n)]:[--lean:-0.4deg] hover:z-10 hover:[--lean:0deg] hover:[--lift:-14px] hover:[--tilt-y:0deg] hover:shadow-[14px_28px_40px_rgba(40,24,8,0.32)] focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary focus-visible:[--lean:0deg] focus-visible:[--lift:-14px] focus-visible:[--tilt-y:0deg] active:[--lift:-4px] motion-reduce:transform-none"
      href={pathOf(props.vol.route)}
      onPointerMove={tilt}
      onPointerLeave={untilt}
    >
      <span
        class="cover-spine pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-white/15 via-black/25 to-black/50 shadow-[inset_3px_0_6px_rgba(0,0,0,0.35)]"
        aria-hidden="true"
      />
      <span class="cover-body relative flex min-w-0 flex-1 flex-col bg-[linear-gradient(160deg,rgba(255,255,255,0.14),transparent_42%),linear-gradient(90deg,rgba(0,0,0,0.18),transparent_12%),var(--cover)] p-3 pl-4">
        <Show when={props.vol.pali}>
          <span class="cover-pali text-xs italic tracking-wide opacity-80">{props.vol.pali}</span>
        </Show>
        <span class="cover-title mt-1.5 font-serif text-[1.05rem] leading-tight md:text-xl">
          {props.vol.title}
        </span>
        <span class="cover-meta mt-auto text-xs opacity-80">{countLeaves(props.vol)} mục</span>
      </span>
      <span
        class="cover-pages pointer-events-none absolute inset-y-1.5 right-0 w-1.5 rounded-r-md bg-[repeating-linear-gradient(180deg,#f4ead4_0_1px,#e7d8b8_1px_2px)] shadow-[inset_-1px_0_0_rgba(80,50,20,0.25)]"
        aria-hidden="true"
      />
    </AppLink>
  );
}

function Continue(props: { place: Place }) {
  const extra = () => [placeLabel(props.place), props.place.snippet].filter(Boolean).join(" · ");
  return (
    <section class="hero pb-4">
      <AppLink
        class="continue card card-border w-full max-w-xl border-base-300 bg-base-200/70 shadow-sm transition hover:border-primary"
        href={pathOf(props.place.route)}
      >
        <span class="card-body gap-1 p-4">
          <span class="text-base">
            Đọc tiếp · <em class="not-italic text-primary">{props.place.title}</em>
          </span>
          <Show when={extra()}>
            <small class="break-words text-sm text-base-content/70">{extra()}</small>
          </Show>
        </span>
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
    <main class="wrap mx-auto flex min-h-[calc(100dvh-var(--top-h,4rem))] w-full max-w-3xl flex-col justify-center px-3 py-6 md:px-6">
      <h1 class="sr-only">{app.catalog.title}</h1>
      <Show when={recent()}>{(place) => <Continue place={place()} />}</Show>
      <Show when={marks().length > 0}>
        <section class="marks-shelf mb-8">
          <h2 class="mb-2 font-serif text-xl font-semibold">Đánh dấu</h2>
          <ul class="list divide-y divide-base-300 overflow-hidden rounded-box border border-base-300 bg-base-100 text-base">
            <For each={marks()}>
              {(mark) => (
                <li class="list-row items-center gap-2 rounded-none p-3 after:hidden">
                  <AppLink
                    class="list-col-grow min-w-0 transition hover:text-primary"
                    href={pathOf(mark.route)}
                    onClick={() => armPlace(mark)}
                  >
                    <strong class="block break-words font-semibold">{mark.title}</strong>
                    <span class="mt-0.5 block break-words text-sm text-base-content/70">
                      {placeLabel(mark)}
                      {mark.snippet ? ` · ${mark.snippet}` : ""}
                    </span>
                  </AppLink>
                  <button
                    type="button"
                    class="mark-remove btn btn-circle btn-ghost size-11"
                    title="Xóa dấu"
                    aria-label="Xóa dấu"
                    onClick={() => {
                      removeBookmark(mark.id);
                      app.bumpMarks();
                    }}
                  >
                    <X class="size-4" aria-hidden="true" />
                  </button>
                </li>
              )}
            </For>
          </ul>
        </section>
      </Show>
      <For each={cols}>
        {(col) => (
          <section class={`shelf col-${col.id} [--cover:var(--color-cover-new)]`} id={`shelf-${col.id}`}>
            <div class="shelf-bay relative rounded-2xl border border-base-300 bg-base-200/50 px-3 pb-7 pt-5 sm:px-5">
              <div class="shelf-plank grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6">
                <For each={col.volumes}>{(vol) => <Cover vol={vol} />}</For>
              </div>
            </div>
          </section>
        )}
      </For>
    </main>
    </>
  );
}
