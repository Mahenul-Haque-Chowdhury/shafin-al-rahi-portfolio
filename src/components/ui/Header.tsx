import { site } from "@/content/site";

/** Static nav bar. Scroll hide/show, the live indicator and the menu arrive in Prompt 3. */
export function Header() {
  return (
    <header
      className="label pointer-events-none fixed inset-x-0 top-0 grid grid-cols-3 items-center px-gutter py-5 text-white mix-blend-difference"
      style={{ zIndex: "var(--z-nav)" }}
    >
      <a href="#hero" className="pointer-events-auto justify-self-start">
        {site.shortName}
      </a>
      <p className="hidden justify-self-center md:block" aria-live="polite">
        01 / Hero
      </p>
      <button
        type="button"
        className="pointer-events-auto col-start-3 justify-self-end"
        aria-expanded={false}
        aria-controls="site-menu"
      >
        Menu
      </button>
    </header>
  );
}
