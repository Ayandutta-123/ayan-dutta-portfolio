"use client";

import SongCarousel from "./SongCarousel";
import "../animations/animate.css";
import AnimatedBody from "../animations/AnimatedBody";
import AnimatedTitle from "../animations/AnimatedTitle";
import type { SanityAbout, SanitySong } from "../../sanity/lib/types";

type AboutProps = {
  about?: SanityAbout | null;
  songs?: SanitySong[] | null;
};

const DEFAULT_PARAS = [
  "I specialize in performance marketing, B2B digital marketing, and AI-powered SEO automation. From Google Ads campaigns across GCC and Indian Tier-1 cities to high-converting website content, I help brands generate qualified leads and scale organic growth.",
  "I blend Semrush, Ubersuggest, Meta Ads, HubSpot CRM, and Google Analytics with hands-on creative production in Canva, Adobe Photoshop, and Lightroom — so strategy and execution stay in one loop.",
  "Beyond paid media, I build AI content automation systems, social media engines, and WhatsApp campaign platforms using Next.js, FastAPI, Claude API, n8n, and the Meta WhatsApp Cloud API — cutting manual marketing effort by up to 90%.",
  "I've shipped Shopify brand repositioning, Webflow CMS publishing pipelines, product marketing for AI startups, and email nurture programs that drive engagement across B2B funnels.",
  "I'm currently building growth systems at Hyperthinks System and always open to collaborations in digital marketing, SEO strategy, and marketing automation.",
];

const About = ({ about, songs }: AboutProps) => {
  const headline =
    about?.headline ||
    "I BUILD GROWTH ENGINES, AUTOMATE MARKETING, SCALE BRANDS.";
  const paragraphs =
    about?.paragraphs && about.paragraphs.length > 0
      ? about.paragraphs
      : DEFAULT_PARAS;
  const frontendTools =
    about?.frontendTools ||
    "Canva, Microsoft Office Suite (Word, Advanced Excel, PowerPoint), Adobe Photoshop & Lightroom, WordPress, Shopify, Semrush, SEO, Meta Ads, Google Ads, Reddit Ads, HubSpot CRM.";
  const backendTools =
    about?.backendTools ||
    "SQL, Python, Postman, N8N, Webflow, Cursor AI, Emergent, Meta API, Railway.app, Brevo, Vercel.";
  const uiLibraries =
    about?.uiLibraries ||
    "Google Analytics, Power BI, Looker Studio, JIRA, Ubersuggest.";
  const songsNote =
    about?.songsNote ||
    "A few songs I can recommend if you're looking for some fresh tunes :)";

  return (
    <section
      className="relative z-10 w-full items-center justify-center overflow-hidden bg-[var(--bg)] bg-cover bg-center pt-14 pb-28 md:pt-20 md:pb-44 lg:pt-20 lg:pb-56"
      id="about"
    >
      <div className="mx-auto flex w-[90%] flex-col items-center justify-center lg:max-w-[1212.8px]">
        <AnimatedTitle
          text={headline}
          className={
            "mb-8 text-left text-[clamp(28px,9vw,40px)] font-bold leading-[0.95em] tracking-tighter text-[var(--text)] sm:mb-10 sm:text-[45px] md:mb-16 md:text-[60px] lg:text-[80px]"
          }
          wordSpace={"mr-[14px]"}
          charSpace={"mr-[0.001em]"}
        />

        <div className="mx-auto flex w-[100%] flex-col lg:max-w-[1200px] lg:flex-row lg:gap-20">
          <div className="mb-10 flex w-[100%] flex-col gap-4 text-[16px] font-medium leading-relaxed tracking-wide text-[var(--text)] sm:text-[18px] md:mb-16 md:gap-6 md:text-[20px] md:leading-relaxed lg:mb-16 lg:max-w-[90%] lg:text-[24px]">
            {paragraphs.map((text, index) => (
              <AnimatedBody
                key={`${index}-${text.slice(0, 24)}`}
                text={text}
                className={
                  index === 1 && !about?.paragraphs ? "hidden" : undefined
                }
              />
            ))}
          </div>

          <div className="mb-24 flex w-[100%] flex-col gap-4 text-[18px] font-normal leading-relaxed tracking-wide text-[var(--text)]/80 sm:mb-32 md:mb-40 md:gap-6 md:text-[16px] md:leading-normal lg:mt-0 lg:mb-16 lg:max-w-[30%] lg:text-[18px]">
            <div className="flex flex-col gap-4 md:gap-3">
              <AnimatedTitle
                text={"Marketing Tools"}
                className={
                  "text-[24px] text-[var(--text)] md:text-[30px] lg:text-[20px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <AnimatedBody text={frontendTools} />
            </div>
            <div className="flex flex-col gap-3">
              <AnimatedTitle
                text={"Automation Stack"}
                className={
                  "text-[24px] text-[var(--text)] md:text-[30px] lg:text-[20px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <AnimatedBody text={backendTools} />
            </div>
            <div className="flex flex-col gap-3">
              <AnimatedTitle
                text={"Analytics & Ads"}
                className={
                  "text-[24px] text-[var(--text)] md:text-[30px] lg:text-[20px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <AnimatedBody text={uiLibraries} />
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col md:-mt-0 lg:mt-28">
          <SongCarousel songs={songs} />
          <AnimatedBody
            text={songsNote}
            className="absolute bottom-10 right-0 left-0 mx-auto w-[90%] text-center text-[14px] font-semibold uppercase text-[var(--text)] sm:w-[500px] md:bottom-12 md:w-[550px] md:text-[16px] "
          />
        </div>
      </div>
    </section>
  );
};

export default About;
