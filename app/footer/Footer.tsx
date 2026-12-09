"use client";

import { motion } from "framer-motion";
import AnimatedBody from "../animations/AnimatedBody";
import type { SanitySiteSettings } from "../../sanity/lib/types";

type FooterProps = {
  settings?: SanitySiteSettings | null;
};

const Footer = ({ settings }: FooterProps) => {
  const name = (settings?.title || "Ayan Dutta").toUpperCase();

  return (
    <motion.section
      className="w-full items-center justify-center border-t-[3px] border-[var(--text)]/30 bg-[var(--bg)] px-[5%] pt-10 pb-[7.5rem] font-bold uppercase sm:pb-28 md:py-16 md:pb-28 lg:pt-6 lg:pb-24"
      initial="initial"
      animate="animate"
    >
      <motion.div className="mx-auto flex w-[90%] flex-col items-center justify-between gap-4 text-center text-[12px] text-[var(--text)] sm:flex-row sm:gap-2 sm:text-[12px] md:text-[14px] lg:max-w-[1440px] lg:text-[14px]">
        <AnimatedBody text={"Copyright 2026"} className={"m-0 p-0"} />
        <AnimatedBody
          text={"NEED A HELP IN WEBSITE DM ME"}
          className={"m-0 p-0"}
        />
        <AnimatedBody text={name} className={"m-0 p-0"} />
      </motion.div>
    </motion.section>
  );
};

export default Footer;
