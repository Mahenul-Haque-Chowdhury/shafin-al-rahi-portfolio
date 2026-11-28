import { site } from "@/content/site";
import { ManifestHeader } from "@/components/ui/ManifestHeader";
import { Reveal } from "@/components/motion/Reveal";

export function Experience() {
  const stops = site.experience.length;

  return (
    <section id="experience" data-theme="dark" aria-labelledby="experience-title" className="py-section">
      <ManifestHeader index="04" items={[site.experienceManifest, `${stops} Stops`]} />

      <Reveal as="h2" type="chars" id="experience-title" className="display mt-12 px-gutter text-h1 md:mt-20">
        {site.experienceHeading}
      </Reveal>

      <div className="relative mt-16 md:mt-24">
        {/* Route line (drawn with DrawSVG in Prompt 6). */}
        <div className="absolute inset-y-0 left-gutter w-px bg-rule" aria-hidden="true" />

        <ol>
          {site.experience.map((job, i) => (
            <li key={`${job.role}-${job.company}`} className="relative">
              <span
                className="absolute left-gutter top-9 size-3.5 -translate-x-1/2 rounded-full border border-fg bg-bg md:top-12"
                aria-hidden="true"
              />
              <div className="grid-12 gap-y-3 py-8 pl-[calc(var(--gutter)*2.25)] md:py-11">
                <span className="label col-span-12 text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>

                <div className="col-span-12 md:col-span-6">
                  <h3 className="display text-h2">{job.role}</h3>
                  <p className="mt-4 max-w-xl text-muted">{job.desc}</p>
                </div>

                <div className="label col-span-8 flex flex-col gap-1.5 md:col-span-3 md:pt-3">
                  {job.link ? (
                    <a href={job.link} target="_blank" rel="noopener noreferrer" className="w-fit hover:text-accent" data-cursor="VIEW">
                      {job.company} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span>{job.company}</span>
                  )}
                  {job.subtitle && <span className="text-muted">{job.subtitle}</span>}
                  {job.tag && (
                    <span className="mt-1 w-fit rounded-pill border border-accent px-2.5 py-0.5 text-accent">{job.tag}</span>
                  )}
                </div>

                <span className="label col-span-4 text-right text-muted md:col-span-2 md:pt-3">{job.period}</span>
              </div>
              <div className="ml-[calc(var(--gutter)*3.25)] mr-gutter h-px bg-rule" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
