import { site } from "@/content/site";
import { DhakaTime } from "@/components/ui/DhakaTime";
import { ScrambleLabel } from "@/components/motion/ScrambleLabel";
import { Magnetic } from "@/components/ui/Magnetic";

export function Footer() {
  return (
    <footer
      className="theme-dark flex h-full flex-col justify-between overflow-hidden bg-bg pt-24 text-fg md:pt-28"
    >
      <div className="grid-12 label gap-y-8">
        <div className="col-span-6 flex flex-col gap-1.5 md:col-span-3">
          <span className="text-muted">© 2026</span>
          <span>{site.location.city}, {site.location.country}</span>
          <span className="text-muted">
            <DhakaTime />
          </span>
        </div>

        <nav aria-label="Footer" className="col-span-6 md:col-span-3 md:col-start-7">
          <ul className="flex flex-col gap-1.5">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-accent">
                  <ScrambleLabel text={item.label} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-12 md:col-span-3 md:col-start-10 md:justify-self-end">
          <Magnetic>
            <a
              href="#hero"
              data-cursor="TOP"
              className="label inline-flex h-14 items-center rounded-pill border border-fg px-7 transition-colors duration-500 hover:bg-fg hover:text-bg"
            >
              <span data-magnetic-label className="inline-flex items-center">
                Back to top <span aria-hidden="true" className="ml-3">↑</span>
              </span>
            </a>
          </Magnetic>
        </div>
      </div>

      <p
        className="display outline-text whitespace-nowrap px-gutter pb-[1.5vw] text-center text-[12.9vw] hover:text-fg"
        aria-hidden="true"
      >
        {site.shortName}
      </p>
    </footer>
  );
}
