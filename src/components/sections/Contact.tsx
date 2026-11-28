import { site } from "@/content/site";
import { ManifestHeader } from "@/components/ui/ManifestHeader";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";

export function Contact() {
  const { email, phone, cv, blurb } = site.contact;

  return (
    <section id="contact" data-theme="light" aria-labelledby="contact-title" className="pt-section pb-16 md:pb-24">
      <ManifestHeader index="07" items={["Contact", "Available Now"]} />

      <h2 id="contact-title" className="mt-12 px-gutter md:mt-20">
        <a href={`mailto:${email}`} data-cursor="EMAIL" className="display block text-mega hover:text-accent">
          <span className="block">Let&apos;s</span>
          <span className="block text-right md:text-left md:pl-[18vw]">Talk</span>
        </a>
      </h2>

      <div className="grid-12 mt-14 gap-y-12 md:mt-20">
        <div className="col-span-12 md:col-span-8">
          <p className="mb-6 max-w-lg text-muted">{blurb}</p>
          <a
            href={`mailto:${email}`}
            data-cursor="COPY"
            className="display block break-all text-[clamp(1.75rem,5.5vw,6.5rem)] normal-case leading-none hover:text-accent"
          >
            {email}
          </a>
          <a href={`mailto:${email}`} className="label mt-4 inline-block text-muted underline underline-offset-4 hover:text-fg">
            or open mail app
          </a>
        </div>

        <div className="col-span-12 flex flex-col gap-8 md:col-span-3 md:col-start-10 md:items-end md:text-right">
          <div className="flex flex-col gap-2 md:items-end">
            <span className="label text-muted">Phone</span>
            <a href={`tel:${phone.tel}`} className="label text-fg hover:text-accent">
              {phone.display}
            </a>
          </div>

          <ul className="flex flex-col gap-2 md:items-end">
            <li className="label text-muted">Elsewhere</li>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="label text-fg hover:text-accent">
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>

          <Magnetic>
            <Button href={cv} variant="outline" download>
              Download CV
            </Button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
