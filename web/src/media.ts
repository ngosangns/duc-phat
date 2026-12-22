import { createSignal, onCleanup, type Accessor } from "solid-js";

/** Below Tailwind's `lg`: the sidebar is a drawer and the edition tabs run horizontally. */
export const NARROW = "(width < 1025px)";

export function createMediaQuery(query: string): Accessor<boolean> {
  const list = window.matchMedia(query);
  const [matches, setMatches] = createSignal(list.matches);
  const update = () => setMatches(list.matches);
  list.addEventListener("change", update);
  onCleanup(() => list.removeEventListener("change", update));
  return matches;
}
