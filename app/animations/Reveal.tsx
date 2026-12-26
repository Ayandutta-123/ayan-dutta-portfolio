"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { riseWithFade, slideInFromLeft } from "./animations";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variants?: typeof riseWithFade | typeof slideInFromLeft;
};

/** Animates its content in the first time it scrolls into view. */
const Reveal = ({
  children,
  className,
  variants = riseWithFade,
}: RevealProps) => (
  <motion.div
    className={className}
    variants={variants}
    initial="initial"
    whileInView="animate"
    viewport={{ once: true, amount: 0.1 }}
  >
    {children}
  </motion.div>
);

export default Reveal;
