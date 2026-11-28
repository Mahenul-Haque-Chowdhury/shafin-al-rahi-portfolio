import { Fragment } from "react";
import { site } from "@/content/site";
import { ManifestHeader } from "@/components/ui/ManifestHeader";
import { WordFill } from "@/components/motion/WordFill";
import { CountUp } from "@/components/motion/CountUp";

/** Wraps the key words in accent spans; the word fill turns them accent as they fill. */
function Statement({ text, accents }: { text: string; accents: readonly string[] }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => {
        const bare = word.replace(/[^\p{L}]/gu, "");
        const isAccent = accents.includes(bare);
        return (
          <Fragment key={`${word}-${i}`}>
            {isAccent ? <span className="text-accent" data-accent>{word}</span> : word}
            {i < words.length - 1 ? " " : ""}
          </Fragment>
        );
      })}
    </>
  );
}

export function About() {
  return (
    <section id="about" data-theme="light" aria-labelledby="about-title" className="py-section">
      <ManifestHeader items={["About", site.location.short, site.location.coords]} />

      <div className="grid-12 mt-16 gap-y-16 md:mt-24">
        <div className="col-span-12 md:col-span-10 md:col-start-2">
          <h2 id="about-title" className="label mb-8 text-muted">
            {site.bio.kicker}
          </h2>
          <WordFill className="font-display text-statement font-medium tracking-[-0.025em]">
            <Statement text={site.bio.statement} accents={site.bio.accentWords} />
          </WordFill>
        </div>

        <dl className="col-span-12 grid grid-cols-3 gap-gutter border-t border-rule pt-6 md:col-span-5 md:col-start-7">
          {site.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <dt className="label order-2 text-muted">{stat.label}</dt>
              <dd className="order-1 font-mono text-[clamp(1.75rem,3vw,3rem)] leading-none tracking-[-0.04em]">
                {stat.prefix && <span className="mr-1.5 text-[0.45em] tracking-label uppercase">{stat.prefix}</span>}
                <CountUp value={stat.value} from={stat.value > 100 ? 2000 : 0} pad={2} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
