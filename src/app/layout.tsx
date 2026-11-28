import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import { preloaderBootScript } from "@/components/motion/Preloader";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Shafin Al Rahi | Logistics & Brand Management",
  description:
    "Shafin Al Rahi, Dhaka-based logistics, freight dispatch, events and brand management professional. Open to business opportunities.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Shafin Al Rahi", title: "Shafin Al Rahi | Logistics & Brand Management" },
  twitter: { card: "summary_large_image", title: "Shafin Al Rahi | Logistics & Brand Management" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Head of Marketing",
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Liberal Arts Bangladesh" },
  worksFor: { "@type": "Organization", name: "GrayVally Software Solutions", url: "https://grayvally.tech" },
  sameAs: site.socials.map((s) => s.href),
};

export const viewport: Viewport = {
  themeColor: "#f2f0eb",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderBootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <noscript>
          <style>{`.preloader{display:none!important}[data-hero-intro]{visibility:visible!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="skip-link label">
          Skip to content
        </a>
        <SmoothScroll>
          <div className="overflow-x-clip">{children}</div>
        </SmoothScroll>
        <div className="grain" aria-hidden="true" />
        {/* Direct child of body: no transformed ancestor can break position: fixed. */}
        <Cursor />
      </body>
    </html>
  );
}
