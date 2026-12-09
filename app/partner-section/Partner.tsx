"use client";

import Link from "next/link";
import AnimatedBody from "../animations/AnimatedBody";
import { motion } from "framer-motion";

const Partner = () => {
  return (
    <section
      id="partner"
      className="relative z-10 flex min-h-[400px] w-full flex-col items-center justify-center bg-[var(--bg)] px-[5%] py-16 text-[var(--text)] md:py-24"
    >
      <motion.div
        className="mx-auto flex w-full max-w-[900px] flex-col items-center gap-6 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.7,
            ease: [0.44, 0, 0.22, 0.99],
          },
        }}
        viewport={{ amount: "some", once: true }}
      >
        <h2 className="text-[clamp(28px,8vw,36px)] font-bold leading-tight md:text-[48px] lg:text-[56px]">
          Let&apos;s Grow Together.{" "}
          <span className="font-extrabold">Scale Fast.</span>
        </h2>
        <AnimatedBody
          text="I help brands with performance marketing, AI-powered SEO automation, social media engines, and B2B lead generation — strategy plus systems that compound."
          className="max-w-[640px] text-[16px] font-medium md:text-[18px]"
        />
        <AnimatedBody
          text="Open to freelance digital marketing, SEO consulting, marketing automation builds, and full-time opportunities."
          className="max-w-[640px] text-[16px] font-semibold text-[var(--text)]/90 md:text-[18px]"
        />
        <Link
          href="#contact"
          className="mt-4 rounded-md border-2 border-[var(--text)] px-6 py-3 text-[14px] font-bold uppercase tracking-wide text-[var(--text)] transition hover:bg-[var(--text)] hover:text-[var(--bg)]"
        >
          Get in touch
        </Link>
      </motion.div>
    </section>
  );
};

export default Partner;
