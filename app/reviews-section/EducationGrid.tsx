"use client";

import EducationCard from "./EducationCard";
import { educationDetails } from "./educationDetails";
import AnimatedWords2 from "../animations/AnimatedWords2";
import { monaSans } from "../fonts/monaSans";
import AnimatedBody from "../animations/AnimatedBody";
import { motion } from "framer-motion";

const Education = () => {
  return (
    <section
      id="education"
      className="z-10 flex w-full flex-col items-center justify-center overflow-hidden bg-[var(--bg)] bg-cover bg-center px-0 pt-16 pb-16 md:pt-20 md:pb-16 lg:pb-24"
    >
      <div
        className={`relative mb-16 flex w-full flex-col items-center justify-center gap-10 text-[var(--text)] sm:items-center lg:max-w-[1440px]`}
      >
        <AnimatedWords2
          as="h2"
          title={"Education"}
          style={`flex max-w-[500px] flex-col items-start text-left pr-2 sm:pr-5 ${monaSans.className} font-extrabold uppercase leading-[0.9em] text-[var(--text)] sm:max-w-full sm:flex-row sm:items-center sm:justify-center sm:text-center lg:text-center text-[clamp(48px,12vw,155.04px)]`}
        />
        <AnimatedBody
          text="FROM BCA IN KOLKATA TO PGDM IN MARKETING — THE FOUNDATION BEHIND MY DIGITAL MARKETING AND AUTOMATION WORK"
          className="w-[92%] text-center text-[13px] font-semibold uppercase leading-relaxed sm:w-[500px] sm:text-[14px] md:w-[650px] md:text-[16px]"
        />
      </div>
      <motion.div className="grid w-[90%] max-w-[900px] grid-cols-1 place-content-center items-stretch justify-items-center gap-x-6 gap-y-6 sm:grid-cols-2">
        {educationDetails.map((item, index) => (
          <EducationCard
            key={`${item.degree}-${index}`}
            degree={item.degree}
            institution={item.institution}
            location={item.location}
            score={item.score}
            year={item.year}
            summary={item.summary}
            points={item.points}
            index={index}
          />
        ))}
      </motion.div>
    </section>
  );
};

export default Education;
