import { createSignal } from "solid-js";

/**
 * Canon route of the sidebar row the reader picked. Several rows can share one
 * Pali or collected page; the pin keeps the chosen row current and survives an
 * edition switch. It only applies while that row links to the open page.
 */
const [pinned, setPinned] = createSignal<string | null>(null);

export { pinned, setPinned };
