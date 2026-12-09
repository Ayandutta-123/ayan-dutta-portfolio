"use client";

import ProjectGrid from "./ProjectGrid";
import AnimatedWords2 from "../animations/AnimatedWords2";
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
    </section>
  );
};

export default Work;
