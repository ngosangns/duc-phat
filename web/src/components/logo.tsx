/** The app's own mark, the same tile as the favicon (scripts/gen-icons.mjs), with its own colours.
    Decorative: the app name or section title always sits next to it. */
export function Logo(props: { class?: string }) {
  return <img class={`logo shrink-0 ${props.class ?? ""}`} src="/favicon.svg" alt="" width={32} height={32} />;
}
