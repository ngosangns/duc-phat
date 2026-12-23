import { LOGO_PATH, LOGO_VIEWBOX } from "../logo";

/** Decorative: the app name or section title always sits next to it. Takes the theme's primary colour. */
export function Logo(props: { class?: string }) {
  return (
    <svg class={`logo shrink-0 fill-current text-primary ${props.class ?? ""}`} viewBox={LOGO_VIEWBOX} aria-hidden="true">
      <path d={LOGO_PATH} />
    </svg>
  );
}
