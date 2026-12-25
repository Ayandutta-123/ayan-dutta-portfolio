"use client";

import Link from "next/link";
import Image from "next/image";
import { monaSans } from "../fonts/monaSans";
import { motion } from "framer-motion";
import { imageAnimation, bodyAnimation } from "../animations/animations";
import AnimatedWords from "../animations/AnimatedWords";
import profile from "../../public/profile.webp";
import type { SanityHero, SanitySiteSettings } from "../../sanity/lib/types";

const DEFAULT_LINKEDIN = "https://www.linkedin.com/in/ayan-dutta-840b981a0/";

type HeroProps = {
  hero?: SanityHero | null;
  settings?: SanitySiteSettings | null;
  /** True when the visitor comes back from another page */
  skipIntro?: boolean;
};

/** Same animation, without the wait for the intro to finish. */
const withoutWait = (variants: typeof bodyAnimation | typeof imageAnimation) => ({
  ...variants,
  animate: {
    ...variants.animate,
    transition: { ...variants.animate.transition, delay: 0.3 },
  },
});

const Hero = ({ hero, settings, skipIntro = false }: HeroProps) => {
  const bodyVariants = skipIntro ? withoutWait(bodyAnimation) : bodyAnimation;
  const imageVariants = skipIntro
    ? withoutWait(imageAnimation)
    : imageAnimation;
  const name = hero?.name || settings?.title || "Ayan Dutta";
  const bookCallUrl =
    hero?.bookCallUrl ||
    settings?.bookCallUrl ||
    "https://calendly.com/ayandutta406/30min";
  const linkedinUrl = settings?.linkedinUrl || DEFAULT_LINKEDIN;
  const companyName = hero?.companyName || "Hyperthinks System";
  const companyUrl = hero?.companyUrl || "#";
  const leftText =
    hero?.leftText ||
    `I currently work as an Associate Digital Marketer at ${companyName}, currently available for work.`;
  const rightText =
    hero?.rightText ||
    "Focused on performance marketing, AI-powered SEO automation, and B2B growth from Bengaluru, India.";
  const profileSrc = profile;
  const profileAlt = `${name} — Digital Marketing & AI Automation`;

  const showCompanyLink =
    Boolean(hero?.companyName || !hero?.leftText) &&
    Boolean(companyUrl) &&
    companyUrl !== "#";

  const blurbClass =
    "text-[14px] font-medium leading-[1.45] text-[var(--text)] sm:text-[16px] md:text-[18px] lg:text-[20px]";

  return (
    <motion.section
      className="relative z-10 flex min-h-[100svh] w-full flex-col items-stretch justify-between overflow-hidden bg-[url('.//../public/hero.webp')] bg-cover bg-center py-0 sm:min-h-[90vh] md:min-h-[100vh] 3xl:min-h-[85vh]"
      id="home"
      initial="initial"
      animate="animate"
    >
      <motion.div className="hero-overlay absolute inset-0 z-0 h-full w-full" />

      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-[5%] pt-6 sm:absolute sm:top-10 sm:left-1/2 sm:w-[90%] sm:-translate-x-1/2 sm:px-0 sm:pt-0">
        <Link href={bookCallUrl} target="_blank" aria-label="BOOK A CALL">
          <motion.button
            className="rounded-md border-2 border-[var(--text)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text)] sm:px-4 sm:py-2 sm:text-[14px] md:text-[16px]"
            variants={bodyVariants}
          >
            BOOK A CALL
          </motion.button>
        </Link>

        <Link
          href={linkedinUrl}
          target="_blank"
          aria-label="View LinkedIn Profile"
          className="inline-flex min-h-[36px] items-center sm:min-h-[42px]"
        >
          <motion.p
            className="text-[14px] font-bold text-[var(--text)] sm:text-[16px]"
            variants={bodyVariants}
          >
            LinkedIn
          </motion.p>
        </Link>
      </div>

      {/* Mobile: stacked. Desktop: name with overlapping profile */}
      <div className="relative z-[1] flex flex-1 flex-col items-center justify-center px-[5%] py-10 sm:py-0">
        <div
          className={`relative flex flex-col items-center justify-center ${monaSans.className}`}
        >
          <AnimatedWords
            title={name}
            style="inline-block pt-1"
            delay={skipIntro ? 0.2 : undefined}
          />
          <motion.div
            className="relative z-10 mt-5 sm:absolute sm:bottom-[-100px] sm:left-1/2 sm:mt-0 sm:-translate-x-1/2 md:bottom-[-130px] lg:bottom-[-106px]"
            variants={imageVariants}
          >
            <Link href={bookCallUrl} target="_blank" aria-label="Book a call">
              <Image
                src={profileSrc}
                priority
                width={736}
                height={736}
                alt={profileAlt}
                data-blobity-tooltip="Open to digital marketing & AI automation work — DM or Book a Call"
                data-blobity-invert="false"
                className="h-auto w-[110px] rounded-[14px] object-cover object-top sm:w-[150px] sm:rounded-[16px] md:w-[200px] md:rounded-[32px] lg:w-[170px]"
              />
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="relative z-20 mx-auto mb-28 grid w-full max-w-[1440px] grid-cols-1 items-start gap-4 px-[5%] pb-4 sm:absolute sm:bottom-10 sm:left-1/2 sm:mb-0 sm:w-[90%] sm:-translate-x-1/2 sm:px-0 md:bottom-12 lg:grid-cols-2 lg:gap-12">
        <motion.div
          className="w-full max-w-[420px] justify-self-center lg:justify-self-start"
          variants={bodyVariants}
        >
          <p className={`z-50 text-center lg:text-left ${blurbClass}`}>
            {showCompanyLink && !hero?.leftText ? (
              <>
                I currently work as an Associate Digital Marketer at{" "}
                <Link
                  href={companyUrl}
                  target="_blank"
                  className="underline underline-offset-2 hover:no-underline"
                  aria-label={`${companyName} Website`}
                >
                  {companyName}
                </Link>
                , currently available for work.
              </>
            ) : (
              leftText
            )}
          </p>
        </motion.div>

        <motion.div
          className="hidden w-full max-w-[420px] justify-self-end lg:block"
          variants={bodyVariants}
        >
          <p className={`text-right ${blurbClass}`}>{rightText}</p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
