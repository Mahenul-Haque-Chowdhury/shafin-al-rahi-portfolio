import { site } from "@/content/site";
import { ManifestHeader } from "@/components/ui/ManifestHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/motion/Marquee";

export function Skills() {
  return (
    <section id="skills" data-theme="dark" aria-labelledby="skills-title" className="py-section">
      <ManifestHeader items={[site.skillsHeading, `${site.skills.length} Disciplines`]} />

      <Reveal as="h2" type="chars" id="skills-title" className="display mt-12 px-gutter text-h1 md:mt-20">
        {site.skillsHeading}
      </Reveal>

      <div className="mt-14 flex flex-col gap-2 overflow-x-clip border-y border-rule py-6 md:mt-20" aria-hidden="true">
        <Marquee items={site.skills} />
        <Marquee items={[...site.skills].reverse()} reverse duration={46} />
      </div>

      {/* The readable list: the marquee above is decorative (aria-hidden). */}
      <ul className="grid-12 mt-14 md:mt-20">
        {site.skills.map((skill) => (
          <li
            key={skill}
            className="col-span-12 flex items-baseline gap-4 border-b border-rule py-5 md:col-span-6 md:py-8 lg:col-span-4"
          >
            <span aria-hidden="true" className="text-sm text-accent">
              ✦
            </span>
            <span className="font-display text-[clamp(1.5rem,2.4vw,2.5rem)] font-medium uppercase leading-[0.95] tracking-[-0.02em]">
              {skill}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
