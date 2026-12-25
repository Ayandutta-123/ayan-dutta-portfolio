"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ProjectGrid from "./ProjectGrid";
import AnimatedWords2 from "../animations/AnimatedWords2";
import { riseWithFade } from "../animations/animations";
import AnimatedBody from "../animations/AnimatedBody";
import { monaSans } from "../fonts/monaSans";
import type { SanityProject } from "../../sanity/lib/types";

type WorkProps = {
  projects?: SanityProject[] | null;
};

const Work = ({ projects }: WorkProps) => {
  return (
    <section
      className="relative z-10 flex w-full flex-col items-center justify-center overflow-hidden bg-[var(--bg)] bg-cover bg-center py-16 md:py-20 lg:py-20"
      id="work"
    >
      <div
        className={`relative mb-16 flex w-[90%] flex-col items-center justify-center gap-10 text-[var(--text)] sm:items-center lg:max-w-[1440px]`}
      >
        <AnimatedWords2
          title={"MyProjects"}
          style={`flex max-w-[500px] flex-col items-start text-left pr-2 sm:pr-5 ${monaSans.className} font-extrabold uppercase leading-[0.9em] text-[var(--text)] sm:max-w-full sm:flex-row sm:items-center sm:justify-center sm:text-center lg:text-center text-[clamp(48px,12vw,155.04px)]`}
        />
        <AnimatedBody
          text="From AI-powered SEO automation and WhatsApp campaign engines to Shopify rebrands and performance marketing — every project here drives measurable growth."
          className="w-[92%] text-center text-[13px] font-semibold leading-relaxed sm:w-[500px] sm:text-[14px] md:w-[650px] md:text-[16px] lg:max-w-[800px]"
        />
      </div>

      <ProjectGrid projects={projects} />

      <motion.div
        className="mt-12 md:mt-16"
        variants={riseWithFade}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-md border-2 border-[var(--text)] px-5 py-3 text-[14px] font-bold uppercase tracking-wide text-[var(--text)] sm:px-7 sm:text-[16px]"
        >
          More projects
          <span aria-hidden="true">→</span>
        </Link>
      </motion.div>
    </section>
  );
};

export default Work;
