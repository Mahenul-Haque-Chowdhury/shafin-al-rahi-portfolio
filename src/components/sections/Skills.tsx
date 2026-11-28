import { site } from "@/content/site";
import { ManifestHeader } from "@/components/ui/ManifestHeader";
import { Reveal } from "@/components/motion/Reveal";

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const list = reverse ? [...site.skills].reverse() : site.skills;
  // Two copies so the loop (Prompt 7) can repeat at xPercent -50 with no seam.
  return (
    <div className="flex w-max">
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 items-center">
          {list.map((skill) => (
            <span key={`${copy}-${skill}`} className="display flex items-center whitespace-nowrap text-h2">
              <span className="px-[0.3em]">{skill}</span>
              <span className="text-accent text-[0.5em]">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" data-theme="dark" aria-labelledby="skills-title" className="py-section">
      <ManifestHeader index="05" items={[site.skillsHeading, `${site.skills.length} Disciplines`]} />

      <Reveal as="h2" type="chars" id="skills-title" className="display mt-12 px-gutter text-h1 md:mt-20">
        {site.skillsHeading}
      </Reveal>

      <div className="mt-14 flex flex-col gap-2 overflow-x-clip border-y border-rule py-6 md:mt-20" aria-hidden="true">
        <MarqueeRow />
        <div className="-translate-x-1/4">
          <MarqueeRow reverse />
        </div>
      </div>

      <ul className="grid-12 mt-14 gap-y-px md:mt-20">
        {site.skills.map((skill, i) => (
          <li
            key={skill}
            className="label col-span-12 flex gap-4 border-b border-rule py-4 sm:col-span-6 md:col-span-4"
          >
            <span className="text-muted">{String(i + 1).padStart(2, "0")}</span>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
