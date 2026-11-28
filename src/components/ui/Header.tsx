"use client";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { Magnetic } from "@/components/ui/Magnetic";
import { DhakaTime } from "@/components/ui/DhakaTime";

const SECTIONS = [
  ["hero", "Hero"],
  ["about", "About"],
  ["highlights", "Highlights"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"],
] as const;

const pad = (n: number) => String(n).padStart(2, "0");
const INITIAL_LABEL = `01 / ${SECTIONS[0][1]}`;
const scrollEase = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * Nav (DESIGN.md 6.4): difference-blended bar that hides on scroll down past 100vh, a live
 * section indicator that scrambles on change, and the full-screen GSAP menu. The menu sits
 * outside the blended <header> (z-menu above z-nav) and carries its own Close button.
 */
export function Header() {
  const scope = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const api = useRef<{ open: () => void; close: (target?: string) => void } | null>(null);
  const lenisRef = useRef<ReturnType<typeof useLenis>>(undefined);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  useGSAP(
    (_ctx, contextSafe) => {
      const header = bar.current!;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const html = document.documentElement;

      // Hide on scroll down past 100vh, show on any scroll up.
      let hidden = false;
      const setHidden = (next: boolean) => {
        if (next === hidden) return;
        hidden = next;
        gsap.to(header, { yPercent: next ? -100 : 0, duration: reduced ? 0 : 0.6, ease: "power3.out", overwrite: true });
      };
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (html.classList.contains("menu-is-open")) return;
          if (self.direction === 1 && self.scroll() > window.innerHeight) setHidden(true);
          else if (self.direction === -1) setHidden(false);
        },
      });

      // Section indicator. overwrite: true kills any running scramble, so fast scrolling
      // always lands on the last section's label.
      const el = indicator.current!;
      let current = INITIAL_LABEL;
      const setLabel = (text: string) => {
        if (text === current) return;
        current = text;
        el.dataset.target = text;
        if (reduced) {
          gsap.killTweensOf(el);
          el.textContent = text;
          return;
        }
        gsap.to(el, { duration: 0.6, ease: "none", overwrite: true, scrambleText: { text, chars: "upperCase", speed: 0.6 } });
      };
      el.dataset.target = current;
      SECTIONS.forEach(([id, name], i) => {
        const section = document.getElementById(id);
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => self.isActive && setLabel(`${pad(i + 1)} / ${name}`),
        });
      });

      // Menu timeline: accent circle expanding from the MENU button, then the links rise.
      const m = menu.current!;
      gsap.set(m, { autoAlpha: 0 });
      tl.current = gsap
        .timeline({ paused: true })
        .set(m, { autoAlpha: 1 })
        .fromTo(m, { "--p": 0 }, { "--p": 1, duration: 1, ease: "expo.inOut" })
        .from(m.querySelectorAll("[data-menu-item]"), { yPercent: 110, duration: 0.9, stagger: 0.06, ease: "expo.out" }, "-=0.45")
        .from(m.querySelectorAll("[data-menu-fade]"), { autoAlpha: 0, duration: 0.5, ease: "power2.out" }, "-=0.6");
      const baseSpeed = reduced ? 12 : 1;
      tl.current.timeScale(baseSpeed);

      const openMenu = contextSafe!(() => {
        const t = tl.current;
        const m = menu.current;
        const btn = menuButton.current;
        if (!t || !m || !btn) return;
        const r = btn.getBoundingClientRect();
        m.style.setProperty("--ox", `${r.left + r.width / 2}px`);
        m.style.setProperty("--oy", `${r.top + r.height / 2}px`);
        m.style.setProperty("--rmax", `${Math.hypot(window.innerWidth, window.innerHeight)}px`);
        document.documentElement.classList.add("menu-is-open");
        const lenis = lenisRef.current;
        if (lenis) lenis.stop();
        else document.documentElement.classList.add("menu-open");
        setOpen(true);
        t.eventCallback("onReverseComplete", null);
        t.timeScale(baseSpeed).play(0);
        requestAnimationFrame(() => m.querySelector<HTMLElement>("[data-menu-focus]")?.focus());
      });

      const closeMenu = contextSafe!((target?: string) => {
        const t = tl.current;
        if (!t) return;
        t.eventCallback("onReverseComplete", () => {
          const lenis = lenisRef.current;
          document.documentElement.classList.remove("menu-is-open", "menu-open");
          setOpen(false);
          if (lenis) lenis.start();
          if (target) {
            const el = document.querySelector<HTMLElement>(target);
            if (!el) return;
            if (lenis) lenis.scrollTo(el, { duration: 1.6, easing: scrollEase });
            else el.scrollIntoView();
            el.setAttribute("tabindex", "-1");
            el.focus({ preventScroll: true });
          } else {
            menuButton.current?.focus();
          }
        });
        // Close faster than it opens.
        t.timeScale(baseSpeed * 1.8).reverse();
      });

      api.current = { open: openMenu, close: closeMenu };
    },
    { scope },
  );

  // Keyboard: Escape closes, Tab is trapped inside the open menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        api.current?.close();
        return;
      }
      if (e.key !== "Tab" || !menu.current) return;
      const items = Array.from(menu.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (active === first || !menu.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !menu.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const onMenuLink = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    api.current?.close(href);
  };

  return (
    <div ref={scope}>
      <header
        ref={bar}
        className="label pointer-events-none fixed inset-x-0 top-0 grid grid-cols-3 items-center px-gutter py-5 text-white mix-blend-difference"
        style={{ zIndex: "var(--z-nav)" }}
      >
        <a href="#hero" className="pointer-events-auto justify-self-start">
          {site.shortName}
        </a>
        <p className="hidden justify-self-center tabular-nums md:block">
          <span className="sr-only">Current section</span>
          <span ref={indicator} aria-hidden="true">
            {INITIAL_LABEL}
          </span>
        </p>
        <div className="pointer-events-auto col-start-3 justify-self-end">
          <Magnetic>
            <button
              ref={menuButton}
              type="button"
              data-cursor="MENU"
              className="label -m-3 p-3"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-haspopup="dialog"
              onClick={() => api.current?.open()}
            >
              <span data-magnetic-label className="inline-block">
                Menu
              </span>
            </button>
          </Magnetic>
        </div>
      </header>

      <div
        ref={menu}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="invisible fixed inset-0 flex flex-col bg-accent text-accent-ink"
        style={{ zIndex: "var(--z-menu)", clipPath: "circle(calc(var(--p, 0) * var(--rmax, 150vmax)) at var(--ox, 100%) var(--oy, 0%))" }}
      >
        <div className="label grid grid-cols-2 items-center px-gutter py-5" data-menu-fade>
          <span>{site.shortName}</span>
          <button type="button" className="label -m-3 justify-self-end p-3" onClick={() => api.current?.close()}>
            Close
          </button>
        </div>

        <nav aria-label="Primary" className="flex flex-1 flex-col justify-center px-gutter">
          <ul>
            {site.nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden border-b border-accent-ink/20">
                <a
                  href={item.href}
                  onClick={(e) => onMenuLink(e, item.href)}
                  data-menu-item
                  {...(i === 0 ? { "data-menu-focus": "" } : {})}
                  className="group flex items-baseline gap-4 py-1 md:gap-8"
                >
                  <span className="label w-8 shrink-0">{pad(i + 1)}</span>
                  <span className="display text-h1 transition-transform duration-500 group-hover:translate-x-6 group-focus-visible:translate-x-6">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="label flex flex-wrap items-end justify-between gap-6 px-gutter pb-8 pt-6" data-menu-fade>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <span>
            {site.location.city} <DhakaTime />
          </span>
        </div>
      </div>
    </div>
  );
}
