"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import Footer from "../footer/Footer";
import Education from "../reviews-section/EducationGrid";
import PageTitle from "../projects-pages/PageTitle";
import Reveal from "../animations/Reveal";
import { slideInFromLeft, slideInFromRight } from "../animations/animations";
import { getAboutContent } from "../about-section/aboutContent";
import profile from "../../public/profile.webp";
import type { SanityAbout, SanitySiteSettings } from "../../sanity/lib/types";

type AboutPageProps = {
  about: SanityAbout | null;
  settings: SanitySiteSettings | null;
};

const AboutPage = ({ about, settings }: AboutPageProps) => {
  const { headline, paragraphs, tools } = getAboutContent(about);

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-screen w-full flex-col items-center overflow-x-hidden bg-[var(--bg)] text-[var(--text)]">
        <div className="flex w-[90%] flex-1 flex-col pt-8 sm:pt-10 lg:max-w-[1200px]">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 self-start text-[14px] font-bold sm:text-[16px]"
          >
            <span aria-hidden="true">←</span> Back to home
          </Link>

          <PageTitle
            text="About Me"
            className="mt-10 text-center text-[clamp(52px,14vw,155px)] leading-[0.95] md:mt-14"
          />

          <div className="mt-12 grid grid-cols-1 items-start gap-10 md:mt-16 lg:grid-cols-[380px_1fr] lg:gap-16">
            <Reveal
              variants={slideInFromLeft}
              className="mx-auto w-full max-w-[300px] lg:max-w-none"
            >
              <div className="project-card-beam p-3">
                <Image
                  src={profile}
                  alt="Ayan Dutta"
                  sizes="(max-width: 1023px) 276px, 356px"
                  className="h-auto w-full rounded-[14px]"
                  priority
                />
              </div>
            </Reveal>

            <Reveal variants={slideInFromRight}>
              <h2 className="text-[28px] leading-[1.05] tracking-tight sm:text-[38px] lg:text-[46px]">
                {headline}
              </h2>
              <div className="mt-6 flex flex-col gap-5 text-[16px] font-medium leading-relaxed sm:text-[18px] md:mt-8">
                {paragraphs.map((text) => (
                  <p key={text.slice(0, 40)}>{text}</p>
                ))}
              </div>
            </Reveal>
          </div>

          <ul className="m-0 mt-16 grid list-none grid-cols-1 gap-6 p-0 md:mt-20 md:grid-cols-3">
            {tools.map(({ title, text }) => (
              <li key={title} data-no-blobity>
                <Reveal className="h-full rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
                  <h2 className="text-[20px] leading-snug sm:text-[22px]">
                    {title}
                  </h2>
                  <p className="mt-3 text-[15px] font-semibold leading-relaxed text-[var(--muted)]">
                    {text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Education />
        <Footer settings={settings} />
      </main>
    </MotionConfig>
  );
};

export default AboutPage;
