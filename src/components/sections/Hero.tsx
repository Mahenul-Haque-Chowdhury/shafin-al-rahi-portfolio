import Image from "next/image";
import { site } from "@/content/site";
import { ManifestHeader } from "@/components/ui/ManifestHeader";
import { Button } from "@/components/ui/Button";
import { DhakaTime } from "@/components/ui/DhakaTime";
import { Magnetic } from "@/components/ui/Magnetic";

export function Hero() {
  const { portrait } = site;

  return (
    <section
      id="hero"
      data-theme="light"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col pt-16 md:pt-20"
    >
      <ManifestHeader items={[`${site.location.city}, ${site.location.country}`, site.location.coords]} trailing={<DhakaTime />} />

      <h1 id="hero-title" className="sr-only">
        {site.shortName}, {site.tagline}
      </h1>

      {/* Name lines with the portrait between them. Sizes tuned by hand until useFitText (Prompt 4). */}
      <div className="relative mt-6 px-gutter md:mt-8">
        <p aria-hidden="true" className="display relative z-10 text-left text-[26.4vw] md:text-[27.1vw]">{site.firstName}</p>

        <div className="relative z-0 -my-[6vw] md:-my-[3.5vw] md:flex md:items-end md:justify-between md:gap-gutter">
          <p className="display hidden max-w-[11ch] pb-[6vw] text-[clamp(2rem,3.6vw,4rem)] leading-[0.92] tracking-[-0.02em] md:block">
            {site.tagline}
          </p>
          <div className="w-full md:mr-[7vw] md:w-[28vw] md:shrink-0">
          <div className="group relative aspect-4/5 w-full overflow-hidden bg-rule">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              fill
              priority
              sizes="(min-width: 768px) 28vw, calc(100vw - 2rem)"
              className="object-cover grayscale"
            />
            {/* Colour layer: fades in on hover (opacity only). */}
            <Image
              src={portrait.src}
              alt=""
              fill
              sizes="(min-width: 768px) 28vw, calc(100vw - 2rem)"
              className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          </div>
          <p className="label mt-3 hidden justify-between text-muted md:flex">
            <span>{site.shortName}</span>
            <span>{site.location.city}, {site.location.country}</span>
          </p>
          </div>
        </div>

        <p aria-hidden="true" className="display relative z-10 whitespace-nowrap text-right text-[24.8vw] md:text-[25.7vw]">
          {site.lastName}
        </p>
      </div>

      {/* Bottom row */}
      <div className="grid-12 mt-12 gap-y-10 pb-10 md:mt-16 md:items-end">
        <p className="display col-span-12 text-[clamp(2rem,3.4vw,3.75rem)] leading-[0.92] tracking-[-0.02em] md:hidden">
          {site.tagline}
        </p>

        <p className="col-span-12 max-w-md text-muted md:col-span-5">
          {site.role}, based in {site.location.city}, {site.location.country}.
        </p>

        <div className="col-span-12 flex flex-col items-start gap-5 md:col-span-3 md:col-start-10 md:items-end">
          <p className="label inline-flex items-center gap-2.5 rounded-pill border border-rule px-4 py-2">
            <span className="size-2 rounded-full bg-[#1fbf4a]" aria-hidden="true" />
            {site.availability}
          </p>
          <div className="flex w-full flex-wrap gap-3 md:justify-end">
            <Magnetic className="flex-1 md:flex-none">
              <Button href={`mailto:${site.contact.email}`} data-cursor="EMAIL" className="w-full">
                {site.ctas.primary}
              </Button>
            </Magnetic>
            <Magnetic className="flex-1 md:flex-none">
              <Button href="#experience" variant="outline" className="w-full">
                {site.ctas.secondary}
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="label flex items-center gap-3 px-gutter pb-8 text-muted" aria-hidden="true">
        <span className="block h-10 w-px bg-fg" />
        Scroll
      </div>
    </section>
  );
}
