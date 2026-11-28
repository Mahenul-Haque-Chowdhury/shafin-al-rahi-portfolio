import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = {
  variant?: "accent" | "outline";
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

const base =
  "label inline-flex h-14 items-center justify-center gap-3 rounded-pill px-7 transition-colors duration-500";

const variants = {
  accent: "bg-accent text-accent-ink hover:bg-fg hover:text-bg",
  outline: "border border-fg text-fg hover:bg-fg hover:text-bg",
} as const;

export function Button({ variant = "accent", className = "", children, ...rest }: Props) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <span data-magnetic-label className="inline-flex items-center gap-3">
        {children}
      </span>
    </a>
  );
}
