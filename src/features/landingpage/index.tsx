import { useEffect, useRef } from "react";
import LandingNavbar from "./Components/LandingNavbar";
import Hero from "./Components/Hero";
import Manifesto from "./Components/Manifesto";
import HowItWorks from "./Components/HowItWorks";
import Features from "./Components/Features";
import Settlement from "./Components/Settlement";
import FAQ from "./Components/FAQ";
import LandingFooter from "./Components/LandingFooter";

export default function Landing() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.removeAttribute("data-reveal-pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    root.current?.querySelectorAll("[data-reveal]").forEach((element) => {
      element.setAttribute("data-reveal-pending", "");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="[&_[data-reveal-pending]]:opacity-0 [&_[data-reveal-pending]]:translate-y-5 [&_[data-reveal]]:transition-[opacity,transform] [&_[data-reveal]]:[transition-duration:650ms] [&_[data-reveal]]:[transition-timing-function:ease] motion-reduce:[&_*]:!transition-none motion-reduce:[&_*]:!animate-none motion-reduce:[&_[data-reveal-pending]]:!opacity-100 motion-reduce:[&_[data-reveal-pending]]:!translate-y-0 bg-white text-[#163d34] font-['DM_Sans',sans-serif] text-base leading-[1.6] pt-[0] px-[24px] pb-[24px] overflow-clip [&_:is(a,_button,_summary):focus-visible]:[outline:3px_solid_#47a58b] [&_:is(a,_button,_summary):focus-visible]:[outline-offset:5px] max-[701px]:pt-[0] max-[701px]:px-[18px] max-[701px]:pb-[18px] motion-reduce:[&_*::before]:![animation:none] motion-reduce:[&_*::before]:![transition:none] motion-reduce:[&_*::after]:![animation:none] motion-reduce:[&_*::after]:![transition:none] [&_:is(#how-it-works,_#features,_#faq)]:scroll-mt-[96px] max-[701px]:[&_:is(#how-it-works,_#features,_#faq)]:scroll-mt-[96px]"
      ref={root}
    >
      <a
        className="no-underline absolute top-[-100px] left-[20px] z-[10] bg-white p-[12px] text-[#064d3e] focus:top-[10px]"
        href="#main"
      >
        Skip to content
      </a>
      <LandingNavbar />
      <main id="main">
        <Hero />
        <Manifesto />
        <HowItWorks />
        <Features />
        <Settlement />
        <FAQ />
      </main>
      <LandingFooter />
    </div>
  );
}
