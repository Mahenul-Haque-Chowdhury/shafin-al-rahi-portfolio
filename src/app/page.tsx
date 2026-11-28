import { Header } from "@/components/ui/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Highlights } from "@/components/sections/Highlights";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { ThemeEngine } from "@/components/motion/ThemeEngine";
import { DevTools } from "@/components/motion/DevTools";
import { RouteProgress } from "@/components/ui/RouteProgress";
import { Preloader } from "@/components/motion/Preloader";

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <main id="main" className="relative z-1 bg-bg">
        <Hero />
        <About />
        <Highlights />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      {/* Curtain footer (DESIGN.md 5.5) */}
      <div className="footer-clip">
        <div className="footer-fixed">
          <Footer />
        </div>
      </div>
      <ThemeEngine />
      <RouteProgress />
      {process.env.NODE_ENV !== "production" && <DevTools />}
    </>
  );
}
