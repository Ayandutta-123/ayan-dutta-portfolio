"use client";

import Hero from "./hero-section/Hero";
import useBlobity from "blobity/lib/react/useBlobity";
import { useEffect } from "react";
import PreLoader from "./animations/PreLoader/PreLoader";
import { initialBlobityOptions } from "./utils/BlobityConfig";
import NavBar from "./navbar/NavBar";
import dynamic from "next/dynamic";
import Education from "./reviews-section/EducationGrid";
import type { PortfolioContent } from "../sanity/lib/types";
import { ThemeProvider, useTheme } from "./theme/ThemeProvider";
import HelpBubble from "./components/HelpBubble";

const Work = dynamic(() => import("./work-section/Work"));
const About = dynamic(() => import("./about-section/About"));
const Skills = dynamic(() => import("./skills-section/Skills"));
const Partner = dynamic(() => import("./partner-section/Partner"));
const Contact = dynamic(() => import("./contact-section/Contact"));
const Footer = dynamic(() => import("./footer/Footer"));

type HomeClientProps = {
  content: PortfolioContent;
};

function HomeShell({ content }: HomeClientProps) {
  const { theme } = useTheme();
  const blobityInstance = useBlobity(initialBlobityOptions);

  useEffect(() => {
    if (!blobityInstance.current) return;

    const isTouchOnly = window.matchMedia("(hover: none)").matches;
    if (isTouchOnly) {
      blobityInstance.current.destroy();
      // Forget the destroyed instance: updating it later crashes the page
      blobityInstance.current = null;
      return;
    }

    // @ts-ignore for debugging purposes or playing around
    window.blobity = blobityInstance.current;
  }, [blobityInstance]);

  useEffect(() => {
    const blobity = blobityInstance.current as
      | { updateOptions?: (o: Record<string, unknown>) => void }
      | null;
    if (!blobity?.updateOptions) return;

    if (theme === "dark") {
      blobity.updateOptions({
        color: "#e4ded7",
        dotColor: "#0e1016",
        fontColor: "#0e1016",
        invert: true,
        opacity: 1,
      });
    } else {
      // Solid black highlights break light UI — keep a soft tint instead
      blobity.updateOptions({
        color: "#0e1016",
        dotColor: "#0e1016",
        fontColor: "#0e1016",
        invert: false,
        opacity: 0.08,
      });
    }
  }, [theme, blobityInstance]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
    });
  }, []);

  return (
    <>
      <PreLoader />
      <NavBar />
      <HelpBubble hero={content.hero} settings={content.settings} />
      <main className="flex w-full max-w-full flex-col items-center justify-center overflow-x-hidden bg-[var(--bg)] text-[var(--text)]">
        <Hero hero={content.hero} settings={content.settings} />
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

export default function HomeClient({ content }: HomeClientProps) {
  return (
    <ThemeProvider>
      <HomeShell content={content} />
    </ThemeProvider>
  );
}
