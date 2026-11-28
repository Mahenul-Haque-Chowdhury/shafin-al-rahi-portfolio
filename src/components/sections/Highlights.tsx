"use client";
import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { ManifestHeader } from "@/components/ui/ManifestHeader";

const HIDDEN = "inset(0% 100% 0% 0%)";
const SHOWN = "inset(0% 0% 0% 0%)";

export function Highlights() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const rows = gsap.utils.toArray<HTMLElement>("[data-hl-row]", el);
      const mm = gsap.matchMedia();

      // Desktop: pin and fill each word in turn on one scrubbed timeline (DESIGN.md 7.3).
      mm.add(MQ.desktop, () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=250%",
            pin: true,
            scrub: 1,
            // Refresh before the triggers below (theme, nav, Experience) so they include the pin spacing.
            refreshPriority: 1,
          },
        });
        rows.forEach((row, i) => {
          const at = i * 1.2;
          tl.fromTo(row.querySelector("[data-hl-solid]"), { clipPath: HIDDEN }, { clipPath: SHOWN, duration: 1 }, at);
          tl.fromTo(row.querySelector("[data-hl-desc]"), { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: "power2.out" }, at + 0.3);
          if (i > 0) tl.to(rows[i - 1].querySelector("[data-hl-word]"), { opacity: 0.25, duration: 0.6 }, at);
        });
        tl.to({}, { duration: 0.4 }); // short hold on the last word before release
      });

      // Mobile: no pin, each word fills as it enters.
      mm.add(MQ.mobile, () => {
        rows.forEach((row) => {
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 85%", end: "top 45%", scrub: true } })
            .fromTo(row.querySelector("[data-hl-solid]"), { clipPath: HIDDEN }, { clipPath: SHOWN, ease: "none" })
            .fromTo(row.querySelector("[data-hl-desc]"), { yPercent: 110 }, { yPercent: 0, ease: "power2.out" }, 0.3);
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="highlights"
      data-theme="light"
      aria-labelledby="highlights-title"
      className="flex min-h-svh flex-col justify-center py-section md:py-16"
    >
      <ManifestHeader items={["Highlights", `${site.highlights.length} Lanes`]} />
      <h2 id="highlights-title" className="sr-only">
        Highlights
      </h2>

      <ol className="mt-12 md:mt-16">
        {site.highlights.map((item) => (
          <li key={item.label} data-hl-row className="grid-12 items-end gap-y-4 border-b border-rule py-6 md:py-7">
            <div data-hl-word className="relative col-span-12 md:col-span-9">
              {/* Outline layer with the solid layer wiping over it. */}
              <p className="display outline-text text-h1" aria-hidden="true">
                {item.label}
              </p>
              <p data-hl-solid className="display absolute inset-0 text-h1" style={{ clipPath: SHOWN }}>
                {item.label}
              </p>
            </div>
            <div className="col-span-12 overflow-hidden md:col-span-3 md:text-right">
              <p data-hl-desc className="label text-fg">
                {item.sub}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
