"use client";
import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

export const PRELOADER_DONE = "preloader:done";

declare global {
  interface Window {
    __preloaderDone?: boolean;
  }
}

/** Mark the intro as released and tell the hero. Safe to call more than once. */
function release() {
  if (window.__preloaderDone) return;
  window.__preloaderDone = true;
  document.documentElement.classList.remove("is-loading");
  window.dispatchEvent(new Event(PRELOADER_DONE));
}

/** Runs in <head> before first paint: skip on repeat visits and reduced motion, else lock scroll.
 * Failsafe: if the preloader has not released after 4s (script error, slow chunk), force it. */
export const preloaderBootScript = `try{var d=document.documentElement;if(sessionStorage.getItem("seen")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("preloader-skip")}else{d.classList.add("is-loading");setTimeout(function(){if(window.__preloaderDone)return;window.__preloaderDone=true;d.classList.remove("is-loading");d.classList.add("preloader-skip");window.dispatchEvent(new Event("preloader:done"))},4000)}}catch(e){document.documentElement.classList.add("preloader-skip")}`;

const letters = site.firstName.toUpperCase().split("");

/**
 * Preloader (DESIGN.md 6.1). Server-rendered so it covers the hero from the first paint; the
 * hero markup underneath is real, so LCP is not blocked by script.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const status = useRef<HTMLSpanElement>(null);
  const lenis = useLenis();

  // Keep Lenis stopped while the preloader is up (Lenis may mount after us).
  useEffect(() => {
    if (!lenis) return;
    if (document.documentElement.classList.contains("is-loading")) lenis.stop();
    const resume = () => lenis.start();
    window.addEventListener(PRELOADER_DONE, resume);
    return () => window.removeEventListener(PRELOADER_DONE, resume);
  }, [lenis]);

  useGSAP(
    () => {
      const el = root.current!;
      if (document.documentElement.classList.contains("preloader-skip")) {
        release();
        return;
      }

      const chars = el.querySelectorAll("[data-pl-char]");
      const proxy = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(el, { display: "none" });
          try {
            sessionStorage.setItem("seen", "1");
          } catch {
            /* storage unavailable */
          }
        },
      });

      tl.from(chars, { yPercent: 110, duration: 0.9, stagger: 0.05, ease: "expo.out" }, 0)
        .to(status.current, { duration: 1.1, ease: "none", scrambleText: { text: "Loading Manifest", chars: "upperCase", speed: 0.5 } }, 0)
        .to(
          proxy,
          {
            v: 100,
            duration: 1.25,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(proxy.v)).padStart(3, "0");
            },
          },
          0.05,
        )
        .to(chars, { yPercent: -110, duration: 0.5, stagger: 0.03, ease: "expo.in" }, ">-0.05")
        .add(release, ">-0.15")
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "expo.inOut" }, "<");
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 flex items-center justify-center bg-ink text-paper"
      style={{ zIndex: "var(--z-preloader)", clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden="true"
    >
      <p className="display flex text-[clamp(4rem,16vw,14rem)]">
        {letters.map((c, i) => (
          <span key={`${c}-${i}`} className="inline-block overflow-hidden">
            <span data-pl-char className="inline-block">
              {c}
            </span>
          </span>
        ))}
      </p>
      <span ref={status} className="label absolute bottom-6 left-gutter">
        Loading Manifest
      </span>
      <span className="label absolute bottom-6 right-gutter tabular-nums">
        <span ref={count}>000</span>
      </span>
    </div>
  );
}
