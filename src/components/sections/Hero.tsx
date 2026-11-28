"use client";
import Image from "next/image";
import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, SplitText, useGSAP, MQ } from "@/lib/gsap";
import { useFitText } from "@/hooks/useFitText";
import { Button } from "@/components/ui/Button";
import { DhakaTime } from "@/components/ui/DhakaTime";
import { Magnetic } from "@/components/ui/Magnetic";
import { PRELOADER_DONE } from "@/components/motion/Preloader";

/** Name line split into masked chars in the server markup, so nothing reflows on hydration. */
function NameLine({ text }: { text: string }) {
  return (
    <span data-fit className="inline-block whitespace-nowrap">
      {text.split("").map((c, i) =>
        c === " " ? (
          <span key={i} className="inline-block w-[0.22em]" />
        ) : (
          <span key={i} className="inline-block overflow-hidden pb-[0.02em]">
            <span data-hero-char className="inline-block">
              {c}
            </span>
          </span>
        ),
      )}
    </span>
  );
}

export function Hero() {
  const { portrait } = site;
  const root = useRef<HTMLElement>(null);
  const names = useRef<HTMLDivElement>(null);

  useFitText(names, "[data-fit]");

  useGSAP(
    (_ctx, contextSafe) => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const html = document.documentElement;
      const mm = gsap.matchMedia();

      mm.add(MQ.reduced, () => {
        html.classList.add("hero-ready");
      });

      mm.add(MQ.motion, () => {
        let intro: gsap.core.Timeline | null = null;
        const splits: SplitText[] = [];

        const play = contextSafe!(() => {
          if (intro) return;
          q("[data-hero-split]").forEach((t) => splits.push(SplitText.create(t, { type: "lines", mask: "lines" })));
          const lines = splits.flatMap((s) => s.lines);

          intro = gsap
            .timeline({ onComplete: () => splits.forEach((s) => s.revert()) })
            .from(q("[data-hero-char]"), { yPercent: 110, duration: 1.4, stagger: 0.03, ease: "expo.out" })
            .fromTo(
              q("[data-hero-clip]"),
              { clipPath: "inset(100% 0% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" },
              "-=1.0",
            )
            .from(q("[data-hero-zoom]"), { scale: 1.3, duration: 1.6, ease: "expo.out" }, "<")
            .from([...q("[data-hero-rise]"), ...lines], { yPercent: 110, duration: 1.2, stagger: 0.08, ease: "expo.out" }, "-=1.2")
            .from(q("[data-hero-cta]"), { y: 20, autoAlpha: 0, duration: 1, stagger: 0.08, ease: "expo.out" }, "-=0.9")
            .from(q("[data-hero-cue]"), { autoAlpha: 0, duration: 0.6 }, "<");
          // From-states are applied above, so revealing now cannot flash the final layout.
          html.classList.add("hero-ready");
        });

        if (window.__preloaderDone) play();
        else window.addEventListener(PRELOADER_DONE, play, { once: true });

        // Scroll exit (scrubbed). Each tween targets a wrapper the intro never touches.
        const scroll = { trigger: el, start: "top top", end: "bottom top", scrub: 1 };
        gsap.timeline({ scrollTrigger: scroll, defaults: { ease: "none" } })
          .to(q("[data-hero-line='1']"), { xPercent: -12 }, 0)
          .to(q("[data-hero-line='2']"), { xPercent: 12 }, 0)
          .to(q("[data-hero-portrait]"), { yPercent: -15 }, 0)
          .to(q("[data-hero-scroll-zoom]"), { scale: 1.15 }, 0)
          .to(q("[data-hero-bottom]"), { autoAlpha: 0, y: -40 }, 0);

        // Scroll cue: a line that draws down, then retracts, on a loop.
        const cue = q("[data-hero-cue-line]");
        gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
          .fromTo(cue, { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 0.9, ease: "expo.inOut" })
          .to(cue, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "expo.inOut" });

        return () => {
          window.removeEventListener(PRELOADER_DONE, play);
          splits.forEach((s) => s.revert());
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="hero"
      data-theme="light"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col pt-16 md:pt-20"
    >
      {/* Manifest row: rises with the intro (not a scroll Reveal), the clock stays live. */}
      <div className="px-gutter">
        <div className="label overflow-hidden pb-3">
          <p data-hero-intro data-hero-rise className="text-muted">
            <span className="text-fg">
              {site.location.city}, {site.location.country}
            </span>
            <span aria-hidden="true" className="mx-3">·</span>
            {site.location.coords}
            <span aria-hidden="true" className="mx-3">·</span>
            <DhakaTime />
          </p>
        </div>
        <div className="h-px w-full bg-rule" />
      </div>

      <h1 id="hero-title" className="sr-only">
        {site.shortName}, {site.tagline}
      </h1>

      <div ref={names} className="relative mt-6 md:mt-8">
        <p
          aria-hidden="true"
          data-hero-line="1"
          data-hero-intro
          className="display relative z-10 px-gutter text-left text-[26.4vw] md:text-[27.1vw]"
        >
          <NameLine text={site.firstName} />
        </p>

        <div className="relative z-0 -my-[6vw] px-gutter md:-my-[3.5vw] md:flex md:items-end md:justify-between md:gap-gutter">
          <p
            data-hero-intro
            data-hero-split
            className="display hidden max-w-[11ch] pb-[6vw] text-[clamp(2rem,3.6vw,4rem)] leading-[0.92] tracking-[-0.02em] md:block"
          >
            {site.tagline}
          </p>
          <div data-hero-portrait className="w-full md:mr-[7vw] md:w-[28vw] md:shrink-0">
            <div data-hero-intro data-hero-clip className="group relative aspect-4/5 w-full overflow-hidden bg-rule">
              <div data-hero-zoom className="absolute inset-0">
                <div data-hero-scroll-zoom className="absolute inset-0">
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
              </div>
            </div>
            <div className="label mt-3 hidden overflow-hidden md:block">
              <p data-hero-intro data-hero-rise className="flex justify-between text-muted">
                <span>{site.shortName}</span>
                <span>
                  {site.location.city}, {site.location.country}
                </span>
              </p>
            </div>
          </div>
        </div>

        <p
          aria-hidden="true"
          data-hero-line="2"
          data-hero-intro
          className="display relative z-10 px-gutter text-right text-[24.8vw] md:text-[25.7vw]"
        >
          <NameLine text={site.lastName} />
        </p>
      </div>

      {/* Bottom row */}
      <div data-hero-bottom className="grid-12 mt-12 gap-y-10 pb-10 md:mt-16 md:items-end">
        <p
          data-hero-intro
          data-hero-split
          className="display col-span-12 text-[clamp(2rem,3.4vw,3.75rem)] leading-[0.92] tracking-[-0.02em] md:hidden"
        >
          {site.tagline}
        </p>

        <p data-hero-intro data-hero-split className="col-span-12 max-w-md text-muted md:col-span-5">
          {site.role}, based in {site.location.city}, {site.location.country}.
        </p>

        <div className="col-span-12 flex flex-col items-start gap-5 md:col-span-3 md:col-start-10 md:items-end">
          <div className="overflow-hidden">
            <p
              data-hero-intro
              data-hero-rise
              className="label inline-flex items-center gap-2.5 rounded-pill border border-rule px-4 py-2"
            >
              <span className="pulse-dot relative size-2 rounded-full bg-[#1fbf4a]" aria-hidden="true" />
              {site.availability}
            </p>
          </div>
          <div className="flex w-full flex-wrap gap-3 md:justify-end">
            <div data-hero-intro data-hero-cta className="flex flex-1 md:flex-none">
              <Magnetic className="w-full">
                <Button href={`mailto:${site.contact.email}`} data-cursor="EMAIL" className="w-full">
                  {site.ctas.primary}
                </Button>
              </Magnetic>
            </div>
            <div data-hero-intro data-hero-cta className="flex flex-1 md:flex-none">
              <Magnetic className="w-full">
                <Button href="#experience" variant="outline" className="w-full">
                  {site.ctas.secondary}
                </Button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      <div data-hero-intro data-hero-cue className="label flex items-center gap-3 px-gutter pb-8 text-muted" aria-hidden="true">
        <span className="relative block h-10 w-px overflow-hidden">
          <span data-hero-cue-line className="absolute inset-0 block bg-fg" />
        </span>
        Scroll
      </div>
    </section>
  );
}
