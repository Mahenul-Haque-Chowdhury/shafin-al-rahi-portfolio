import { site } from "@/content/site";
import { ManifestHeader } from "@/components/ui/ManifestHeader";
import { Reveal } from "@/components/motion/Reveal";
import { DrawRule } from "@/components/motion/DrawRule";

export function Education() {
  return (
    <section id="education" data-theme="light" aria-labelledby="education-title" className="py-section">
      <ManifestHeader index="06" items={["Education"]} />

      <Reveal as="h2" type="chars" id="education-title" className="display mt-12 px-gutter text-h1 md:mt-20">
        Education
      </Reveal>

      <div className="mt-14 px-gutter md:mt-20">
        <DrawRule />
        {site.education.map((edu) => (
          // TODO: confirm dates with Shafin (High School Diploma, 2004 to 2018).
          <div key={edu.degree}>
            <div className="grid grid-cols-12 gap-x-gutter gap-y-3 py-8 md:items-baseline md:py-10">
              <h3 className="display col-span-12 text-h2 md:col-span-6">{edu.short}</h3>
              <div className="label col-span-8 flex flex-col gap-1.5 md:col-span-4">
                <span>{edu.school}</span>
                {edu.short !== edu.degree && <span className="text-muted">{edu.degree}</span>}
              </div>
              <p className="label col-span-4 text-right text-muted md:col-span-2">
                <span>{edu.start}</span> - <span>{edu.end}</span>
              </p>
            </div>
            <DrawRule />
          </div>
        ))}
      </div>
    </section>
  );
}
