"use client";

import Hero from "./hero-section/Hero";
import { useEffect, useState } from "react";
import PreLoader from "./animations/PreLoader/PreLoader";
import dynamic from "next/dynamic";
import Education from "./reviews-section/EducationGrid";
import type { PortfolioContent } from "../sanity/lib/types";
import HelpBubble from "./components/HelpBubble";
import { introSeen, markIntroSeen } from "./utils/intro";

const Work = dynamic(() => import("./work-section/Work"));
const About = dynamic(() => import("./about-section/About"));
const Skills = dynamic(() => import("./skills-section/Skills"));
const Partner = dynamic(() => import("./partner-section/Partner"));
const Contact = dynamic(() => import("./contact-section/Contact"));
const Footer = dynamic(() => import("./footer/Footer"));

type HomeClientProps = {
  content: PortfolioContent;
};

/** Go to the section in the address, waiting for sections that load late. */
function scrollToHash(id: string) {
  let tries = 0;
  const stop = () => {
    window.clearInterval(timer);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchmove", stop);
  };
  const timer = window.setInterval(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
    tries += 1;
    if (tries >= 10) stop();
  }, 100);
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchmove", stop, { passive: true });
  return stop;
}

export default function HomeClient({ content }: HomeClientProps) {
  const [skipIntro] = useState(introSeen);

  useEffect(() => {
    markIntroSeen();
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) return scrollToHash(id);
    // Coming back from another page: keep the spot the browser restored
    if (skipIntro) return;
    window.scrollTo({ top: 0, left: 0 });
  }, [skipIntro]);

  return (
    <>
      {skipIntro ? null : <PreLoader />}
      <HelpBubble hero={content.hero} settings={content.settings} />
      <main className="flex w-full max-w-full flex-col items-center justify-center overflow-x-hidden bg-[var(--bg)] text-[var(--text)]">
        <Hero
          hero={content.hero}
          settings={content.settings}
          skipIntro={skipIntro}
        />
        <About about={content.about} songs={content.songs} />
        <Work projects={content.projects} />
        <Skills />
        <Partner />
        <Education />
        <Contact settings={content.settings} />
        <Footer settings={content.settings} />
      </main>
    </>
  );
}
