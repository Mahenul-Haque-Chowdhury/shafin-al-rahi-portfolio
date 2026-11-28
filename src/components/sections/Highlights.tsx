import { site } from "@/content/site";
import { ManifestHeader } from "@/components/ui/ManifestHeader";

export function Highlights() {
  const total = String(site.highlights.length).padStart(2, "0");

  return (
    <section id="highlights" data-theme="light" aria-labelledby="highlights-title" className="py-section">
      <ManifestHeader index="03" items={["Highlights", `${total} Lanes`]} />
      <h2 id="highlights-title" className="sr-only">
        Highlights
      </h2>

      <ol className="mt-12 md:mt-20">
        {site.highlights.map((item, i) => (
          <li key={item.label} className="grid-12 items-end gap-y-4 border-b border-rule py-6 md:py-8">
            <div className="relative col-span-12 md:col-span-9">
              {/* Outline layer and the solid layer that wipes over it (Prompt 5). */}
              <p className="display outline-text text-h1" aria-hidden="true">
                {item.label}
              </p>
              <p
                className="display absolute inset-0 text-h1"
                style={{ clipPath: "inset(0 0% 0 0)" }}
              >
                {item.label}
              </p>
            </div>
            <div className="col-span-12 flex items-baseline justify-between gap-6 md:col-span-3 md:flex-col md:items-end md:gap-3 md:text-right">
              <span className="label text-muted">
                {String(i + 1).padStart(2, "0")}/{total}
              </span>
              <p className="label text-fg">{item.sub}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
