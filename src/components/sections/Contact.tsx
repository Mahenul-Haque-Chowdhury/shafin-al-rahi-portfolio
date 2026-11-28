import { site } from "@/content/site";
import { ManifestHeader } from "@/components/ui/ManifestHeader";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/motion/Reveal";

export function Contact() {
  const { email, phone, cv, blurb } = site.contact;

  return (
    <section id="contact" data-theme="light" aria-labelledby="contact-title" className="pt-section pb-16 md:pb-24">
      <ManifestHeader items={["Contact", "Available Now"]} />

      <h2 id="contact-title" className="mt-12 px-gutter md:mt-20">
        <a href={`mailto:${email}`} data-cursor="EMAIL" className="display block text-mega hover:text-accent">
          <Reveal as="span" type="chars" className="block">
            Let&apos;s
          </Reveal>
          <Reveal as="span" type="chars" delay={0.1} className="block text-right md:pl-[18vw] md:text-left">
            Talk
          </Reveal>
        </a>
      </h2>

      <div className="grid-12 mt-14 gap-y-12 md:mt-20">
        <div className="col-span-12 md:col-span-8">
          <p className="mb-6 max-w-lg text-muted">{blurb}</p>
          <CopyEmail email={email} />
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
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="label group relative inline-flex items-center gap-1.5 text-fg">
                  <span className="relative">
                    {s.label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
                  </span>
                  <span aria-hidden="true" className="-translate-x-1 opacity-0 transition duration-500 group-hover:translate-x-0 group-hover:opacity-100">↗</span>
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
