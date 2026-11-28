"use client";
import { useRef } from "react";
import { gsap } from "@/lib/gsap";

/** Click copies the email (Clipboard API, with an execCommand fallback) and scrambles a toast. */
export function CopyEmail({ email }: { email: string }) {
  const root = useRef<HTMLDivElement>(null);
  const toast = useRef<HTMLSpanElement>(null);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    show(ok ? "Copied to clipboard" : "Copy failed, use the link");
  };

  // Event-driven one-shot (not scroll or mount), killed on every new click.
  const show = (text: string) => {
    const el = toast.current;
    if (!el) return;
    gsap.killTweensOf(el);
    gsap.timeline()
      .set(el, { autoAlpha: 1 })
      .to(el, { duration: 0.6, ease: "none", scrambleText: { text, chars: "upperCase", speed: 0.6 } })
      .to(el, { autoAlpha: 0, duration: 0.4, delay: 1.6 });
  };

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={copy}
        data-cursor="COPY"
        className="display block break-all text-left text-[clamp(1.75rem,5.5vw,6.5rem)] normal-case leading-none transition-colors duration-500 hover:text-accent"
      >
        {email}
      </button>
      <span ref={toast} role="status" aria-live="polite" className="label invisible absolute -top-7 left-0 text-accent" />
    </div>
  );
}
