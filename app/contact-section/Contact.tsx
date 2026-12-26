"use client";

import Link from "next/link";
import Image from "next/image";
import { monaSans } from "../fonts/monaSans";
import "../animations/animate.css";
import AnimatedBody from "../animations/AnimatedBody";
import AnimatedTitle from "../animations/AnimatedTitle";
import AnimatedWords2 from "../animations/AnimatedWords2";
import { motion } from "framer-motion";
import ContactForm from "./ContactForm";
import heartIcon from "../../public/heart icon.png";
import type { SanitySiteSettings } from "../../sanity/lib/types";

type ContactProps = {
  settings?: SanitySiteSettings | null;
};

const Contact = ({ settings }: ContactProps) => {
  const email = settings?.email || "ayandutta406@gmail.com";
  const bookCallUrl =
    settings?.bookCallUrl || "https://calendly.com/ayandutta406/30min";
  const linkedinUrl =
    settings?.linkedinUrl ||
    "https://www.linkedin.com/in/ayan-dutta-840b981a0/";
  const githubUrl = settings?.githubUrl || "";
  const mailto = `mailto:${email}?subject=Lets%20work%20together!&body=Hello%2C%20I%20think%20we%20need%20you%20to%20work%20on%2Fcollaborate%20this%20particular%20product...%20Reach%20out%20as%20soon%20as%20you%20can.`;

  return (
    <motion.section
      className="relative z-10 flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[var(--bg)] bg-cover bg-center px-0 py-16 pb-36 md:min-h-[80vh] md:py-20 lg:min-h-[90vh] lg:pt-0 lg:pb-28 3xl:min-h-[75vh]"
      id="contact"
      initial="initial"
      animate="animate"
    >
      <div className="mx-auto flex w-[90%] max-w-[1440px] flex-col items-center justify-center pt-6 md:pt-0">
        <div
          className={`relative flex w-full flex-col items-start justify-center ${monaSans.className} sm:items-center`}
        >
          <AnimatedWords2
            title={"Let's Talk"}
            style={
              "flex max-w-full flex-col items-start text-left text-[clamp(56px,18vw,150px)] font-extrabold uppercase leading-[0.9em] text-[var(--text)] sm:max-w-full sm:flex-row sm:items-center sm:justify-center sm:text-center sm:text-[clamp(90px,16vw,170px)] md:text-[200px] lg:text-center lg:text-[clamp(240px,24.5vw,390px)]"
            }
          />
          <Image
            src={heartIcon}
            alt="Heart Icon"
            className="heartbeat md:-bottom-18 absolute -bottom-3 left-[58%] w-[56px] sm:-bottom-14 sm:left-[40%] sm:w-[120px] md:left-[40%] md:w-[150px] lg:-bottom-16 lg:left-[42%] lg:w-[230px]"
          />
        </div>

        <div className="mt-12 grid w-full grid-cols-1 items-start gap-10 sm:mt-24 md:mt-32 md:grid-cols-2 lg:mt-20 lg:gap-16">
          <div className="flex w-full flex-col items-start gap-8 lg:gap-12">
            <div className="flex w-full max-w-[420px] flex-col items-start text-left text-[13px] font-semibold uppercase text-[var(--text)] sm:text-[14px] md:text-[16px]">
              <AnimatedBody
                text={
                  "Got a question on performance marketing, SEO automation, or want to collaborate on growth systems?"
                }
                className={
                  "-mb-1 inline-block overflow-hidden pt-1 sm:-mb-2 md:-mb-3 lg:-mb-4"
                }
              />
              <div className="mt-5 flex max-w-full flex-wrap items-center gap-x-2 gap-y-2">
                <Link
                  href={mailto}
                  target="_blank"
                  aria-label="Send me an email"
                  className="underline underline-offset-2 hover:no-underline"
                >
                  <AnimatedBody text={"Send me an email"} className={""} />
                </Link>
                <AnimatedBody text={"or"} className={"inline-block"} />
                <Link
                  href={bookCallUrl}
                  target="_blank"
                  aria-label="Book a call"
                  className="underline underline-offset-2 hover:no-underline"
                >
                  <AnimatedBody text={"Book a call"} className={""} />
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 text-[16px] font-bold text-[var(--text)] sm:gap-14 sm:text-[24px] md:gap-10 md:text-[16px] lg:gap-20 lg:text-[28px]">
              {linkedinUrl && (
                <Link
                  href={linkedinUrl}
                  target="_blank"
                  aria-label="View LinkedIn Profile"
                >
                  <AnimatedTitle
                    text={"LinkedIn"}
                    className={
                      "text-[16px] font-bold text-[var(--text)] sm:text-[20px] md:text-[16px] lg:text-[28px]"
                    }
                    wordSpace={"mr-[0.25em]"}
                    charSpace={"mr-[0.01em]"}
                  />
                </Link>
              )}
              {githubUrl && (
                <Link
                  href={githubUrl}
                  target="_blank"
                  aria-label="View GitHub Profile"
                >
                  <AnimatedTitle
                    text={"GitHub"}
                    className={
                      "text-[16px] font-bold text-[var(--text)] sm:text-[20px] md:text-[16px] lg:text-[28px]"
                    }
                    wordSpace={"mr-[0.25em]"}
                    charSpace={"mr-[0.01em]"}
                  />
                </Link>
              )}
              {!linkedinUrl && !githubUrl && (
                <Link href={mailto} aria-label="Email Ayan Dutta">
                  <AnimatedTitle
                    text={"Email"}
                    className={
                      "text-[16px] font-bold text-[var(--text)] sm:text-[20px] md:text-[16px] lg:text-[28px]"
                    }
                    wordSpace={"mr-[0.25em]"}
                    charSpace={"mr-[0.01em]"}
                  />
                </Link>
              )}
            </div>
          </div>

          <ContactForm email={email} />
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
