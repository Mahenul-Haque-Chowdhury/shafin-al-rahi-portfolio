"use client";
import { useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP, MQ } from "@/lib/gsap";
import { ManifestHeader } from "@/components/ui/ManifestHeader";
import { Reveal } from "@/components/motion/Reveal";
import { useFinePointer } from "@/hooks/useFinePointer";

type Stop = { el: HTMLElement; at: number; on: boolean };

export function Experience() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const [card, setCard] = useState(0);

  // Route line, vehicle and stops (DESIGN.md 7.4).
  useGSAP(
    () => {
      const wrap = list.current!;
      const svg = wrap.querySelector<SVGSVGElement>("[data-route-svg]")!;
      const path = svg.querySelector<SVGPathElement>("[data-route-path]")!;
      const vehicle = wrap.querySelector<HTMLElement>("[data-route-vehicle]")!;
      const rows = gsap.utils.toArray<HTMLElement>("[data-exp-row]", wrap);
      const nodes = gsap.utils.toArray<HTMLElement>("[data-route-node]", wrap);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let stops: Stop[] = [];
      let len = 1;

      // Find the length along the path where it reaches a given y (y grows monotonically).
      const lengthAtY = (y: number) => {
        let lo = 0;
        let hi = len;
        for (let i = 0; i < 24; i++) {
          const mid = (lo + hi) / 2;
          if (path.getPointAtLength(mid).y < y) lo = mid;
          else hi = mid;
        }
        return (lo + hi) / 2;
      };

      // Rebuild the path in real pixels (no stretched viewBox, so DrawSVG dashes stay exact).
      const build = () => {
        const w = svg.clientWidth;
        const h = wrap.clientHeight;
        const x = w / 2;
        const curve = window.innerWidth >= 768 && !reduced;
        const a = w * 0.32;
        svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
        path.setAttribute(
          "d",
          curve
            ? `M ${x} 0 C ${x + a} ${h * 0.12}, ${x + a} ${h * 0.3}, ${x} ${h * 0.42} S ${x - a} ${h * 0.75}, ${x} ${h}`
            : `M ${x} 0 L ${x} ${h}`,
        );
        len = path.getTotalLength();
        const top = wrap.getBoundingClientRect().top;
        stops = rows.map((row, i) => {
          const title = row.querySelector("h3")!.getBoundingClientRect();
          const y = title.top - top + Math.min(title.height, parseFloat(getComputedStyle(row.querySelector("h3")!).fontSize)) * 0.45;
          const at = lengthAtY(y);
          const pt = path.getPointAtLength(at);
          gsap.set(nodes[i], { x: pt.x, y: pt.y, xPercent: -50, yPercent: -50 });
          return { el: nodes[i], at: at / len, on: stops[i]?.on ?? false };
        });
      };

      const setStop = (s: Stop, on: boolean) => {
        if (s.on === on) return;
        s.on = on;
        gsap.to(s.el, {
          scale: on ? 1 : 0.45,
          backgroundColor: on ? "var(--accent)" : "var(--bg)",
          borderColor: on ? "var(--accent)" : "var(--fg-muted)",
          duration: reduced ? 0 : 0.5,
          ease: on ? "back.out(3)" : "power2.out",
          overwrite: true,
        });
      };

      const update = (progress: number) => {
        const pt = path.getPointAtLength(progress * len);
        gsap.set(vehicle, { x: pt.x, y: pt.y, xPercent: -50, yPercent: -50 });
        stops.forEach((s) => setStop(s, progress >= s.at - 0.002));
      };

      build();
      gsap.set(nodes, { scale: 0.45 });

      if (reduced) {
        gsap.set(path, { drawSVG: "0% 100%" });
        stops.forEach((s) => setStop(s, true));
        gsap.set(vehicle, { autoAlpha: 0 });
        return;
      }

      gsap.fromTo(
        path,
        { drawSVG: "0% 0%" },
        {
          drawSVG: "0% 100%",
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top 65%",
            end: "bottom 65%",
            scrub: true,
            onRefreshInit: build,
            onUpdate: (self) => update(self.progress),
            onRefresh: (self) => update(self.progress),
          },
        },
      );
    },
    { scope: list },
  );

  // Row reveal and desktop hover (wipe, colour flip, role shift). Keyboard focus highlights without the card.
  useGSAP(
    (_ctx, contextSafe) => {
      const wrap = list.current!;
      const rows = gsap.utils.toArray<HTMLElement>("[data-exp-row]", wrap);
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        rows.forEach((row) => {
          gsap.from(row.querySelectorAll("[data-exp-rise]"), {
            yPercent: 110,
            duration: 1.1,
            stagger: 0.06,
            scrollTrigger: { trigger: row, start: "top 85%", once: true },
          });
        });
      });

      const highlight = contextSafe!((row: HTMLElement, on: boolean) => {
        gsap.to(row.querySelector("[data-exp-wipe]"), {
          clipPath: on ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
          duration: 0.6,
          ease: "power3.out",
          overwrite: true,
        });
        gsap.to(row, {
          "--fg": on ? "#0e0e0e" : "#f2f0eb",
          "--fg-muted": on ? "rgba(14, 14, 14, 0.7)" : "#8f8c85",
          duration: 0.4,
          ease: "power3.out",
          overwrite: true,
          onComplete: () => {
            if (!on) row.style.removeProperty("--fg");
            if (!on) row.style.removeProperty("--fg-muted");
          },
        });
        gsap.to(row.querySelector("h3"), { x: on ? 24 : 0, duration: 0.6, ease: "power3.out", overwrite: true });
      });

      const handlers = rows.map((row) => {
        const enter = () => highlight(row, true);
        const leave = () => highlight(row, false);
        const focusIn = () => highlight(row, true);
        const focusOut = () => highlight(row, false);
        const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (hover) {
          row.addEventListener("pointerenter", enter);
          row.addEventListener("pointerleave", leave);
        }
        row.addEventListener("focusin", focusIn);
        row.addEventListener("focusout", focusOut);
        return () => {
          row.removeEventListener("pointerenter", enter);
          row.removeEventListener("pointerleave", leave);
          row.removeEventListener("focusin", focusIn);
          row.removeEventListener("focusout", focusOut);
        };
      });
      return () => handlers.forEach((off) => off());
    },
    { scope: list },
  );

  return (
    <section ref={root} id="experience" data-theme="dark" aria-labelledby="experience-title" className="py-section">
      <ManifestHeader items={[site.experienceManifest, `${site.experience.length} Stops`]} />

      <Reveal as="h2" type="chars" id="experience-title" className="display mt-12 px-gutter text-h1 md:mt-20">
        {site.experienceHeading}
      </Reveal>

      <div ref={list} className="relative mt-16 md:mt-24">
        <ol>
          {site.experience.map((job, i) => (
            <li
              key={`${job.role}-${job.company}`}
              data-exp-row
              data-cursor={job.link ? "VIEW" : undefined}
              onPointerEnter={() => setCard(i)}
              className="relative"
            >
              {/* Accent wipe behind the row content. */}
              <div
                data-exp-wipe
                aria-hidden="true"
                className="absolute inset-0 bg-accent"
                style={{ clipPath: "inset(100% 0% 0% 0%)" }}
              />
              <div className="relative grid-12 gap-y-3 py-8 pl-[calc(var(--gutter)*2.25)] text-fg md:py-11">
                <div className="col-span-12 md:col-span-7">
                  <Reveal as="h3" type="lines" className="display text-h2">
                    {job.role}
                  </Reveal>
                  <div className="mt-4 overflow-hidden">
                    <p data-exp-rise className="max-w-xl text-muted">
                      {job.desc}
                    </p>
                  </div>
                </div>

                <div className="label col-span-8 flex flex-col gap-1.5 overflow-hidden md:col-span-3 md:pt-3">
                  <div data-exp-rise className="flex flex-col gap-1.5">
                    {job.link ? (
                      <a href={job.link} target="_blank" rel="noopener noreferrer" className="w-fit underline-offset-4 hover:underline">
                        {job.company} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span>{job.company}</span>
                    )}
                    {job.subtitle && <span className="text-muted">{job.subtitle}</span>}
                    {job.tag && <span className="mt-1 w-fit rounded-pill border border-current px-2.5 py-0.5">{job.tag}</span>}
                  </div>
                </div>

                <div className="label col-span-4 overflow-hidden text-right md:col-span-2 md:pt-3">
                  <span data-exp-rise className="block text-muted">
                    {job.period}
                  </span>
                </div>
              </div>
              <div className="relative ml-[calc(var(--gutter)*3.25)] mr-gutter h-px bg-rule" />
            </li>
          ))}
        </ol>

        {/* Route line, stops and the vehicle, over the rows (so the wipe never hides them). */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[calc(var(--gutter)*2.25)]">
          <svg data-route-svg className="absolute inset-0 size-full overflow-visible">
            <path data-route-path fill="none" stroke="var(--fg)" strokeWidth="1.25" strokeLinecap="round" />
          </svg>
          {site.experience.map((job) => (
            <span
              key={job.company}
              data-route-node
              className="absolute left-0 top-0 block size-3.5 rounded-full border border-muted bg-bg"
            />
          ))}
          <span data-route-vehicle className="absolute left-0 top-0 block size-2.5 bg-accent" />
        </div>

        {fine && <MonogramCard listRef={list} index={card} />}
      </div>
    </section>
  );
}

/** Floating card that follows the cursor over the list (desktop pointer only). */
function MonogramCard({ listRef, index }: { listRef: React.RefObject<HTMLDivElement | null>; index: number }) {
  const card = useRef<HTMLDivElement>(null);
  const job = site.experience[index];

  useGSAP(
    () => {
      const el = card.current!;
      const ol = listRef.current!.querySelector("ol")!;
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
      const mm = gsap.matchMedia();

      mm.add(MQ.desktop, () => {
        const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
        const rot = gsap.quickTo(el, "rotation", { duration: 0.6, ease: "power3.out" });
        let lastX = 0;
        let shown = false;

        const show = (on: boolean) => {
          if (on === shown) return;
          shown = on;
          gsap.to(el, { scale: on ? 1 : 0, autoAlpha: on ? 1 : 0, duration: on ? 0.5 : 0.35, ease: on ? "expo.out" : "power3.in", overwrite: "auto" });
        };
        const move = (e: PointerEvent) => {
          if (!shown) gsap.set(el, { x: e.clientX, y: e.clientY });
          x(e.clientX);
          y(e.clientY);
          rot(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6));
          lastX = e.clientX;
          show(true);
        };
        const leave = () => {
          show(false);
          rot(0);
        };
        // Hide if the list scrolls out from under a still pointer.
        const st = ScrollTrigger.create({ trigger: ol, start: "top bottom", end: "bottom top", onToggle: (self) => !self.isActive && leave() });

        ol.addEventListener("pointermove", move);
        ol.addEventListener("pointerleave", leave);
        window.addEventListener("blur", leave);
        return () => {
          st.kill();
          ol.removeEventListener("pointermove", move);
          ol.removeEventListener("pointerleave", leave);
          window.removeEventListener("blur", leave);
        };
      });
    },
    { scope: card },
  );

  return (
    <div
      ref={card}
      data-exp-card
      aria-hidden="true"
      className="pointer-events-none invisible fixed left-0 top-0 flex h-[300px] w-[240px] flex-col justify-between bg-paper p-5 text-ink"
      style={{ zIndex: 70 }}
    >
      <span className="label">{job.company}</span>
      <span className="display self-end text-[180px] leading-[0.8]">{job.company.charAt(0)}</span>
    </div>
  );
}
