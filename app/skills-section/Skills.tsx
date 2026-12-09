"use client";

import { motion } from "framer-motion";
import AnimatedWords2 from "../animations/AnimatedWords2";
import AnimatedBody from "../animations/AnimatedBody";
import { monaSans } from "../fonts/monaSans";
import { technicalSkills } from "./skillsDetails";

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative z-10 flex w-full flex-col items-center justify-center overflow-hidden bg-[var(--bg)] py-16 md:py-20 lg:py-20"
    >
      <div className="relative mb-12 flex w-[90%] flex-col items-center justify-center gap-8 text-[var(--text)] lg:mb-16 lg:max-w-[1440px]">
        <AnimatedWords2
          title={"Skills"}
          style={`flex max-w-[500px] flex-col items-start text-left pr-2 sm:pr-5 ${monaSans.className} font-extrabold uppercase leading-[0.9em] text-[var(--text)] sm:max-w-full sm:flex-row sm:items-center sm:justify-center sm:text-center lg:text-center text-[clamp(48px,12vw,155.04px)]`}
        />
        <AnimatedBody
          text="TOOLS AND PLATFORMS I USE ACROSS DIGITAL MARKETING, SEO, ANALYTICS, AUTOMATION, AND WEB — FROM ADS AND CRM TO AI-ASSISTED BUILDS"
          className="w-[92%] text-center text-[13px] font-semibold uppercase leading-relaxed sm:w-[500px] sm:text-[14px] md:w-[650px] md:text-[16px]"
        />
      </div>

      <motion.div
        className="project-card-beam w-[90%] max-w-[1200px]"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.7,
            ease: [0.44, 0, 0.22, 0.99],
          },
        }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="flex flex-col gap-6 p-5 sm:gap-8 sm:p-8 lg:p-12">
          <h3 className="text-[18px] font-bold uppercase tracking-[0.14em] text-[var(--text)] sm:text-[20px] md:text-[22px]">
            Technical Skills
          </h3>
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {technicalSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-[var(--border)] px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-[var(--text)] sm:px-3 sm:text-[12px] md:text-[13px]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
