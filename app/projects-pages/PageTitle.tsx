"use client";

import { motion } from "framer-motion";
import { monaSans } from "../fonts/monaSans";

const word = {
  initial: { opacity: 0, y: "110%" },
  animate: {
    opacity: 1,
    y: 0,
    transition: { ease: [0.2, 0.65, 0.3, 0.9], duration: 0.9 },
  },
};

/** Big heading whose words slide up, like the titles on the home page. */
const PageTitle = ({ text, className }: { text: string; className: string }) => (
  <motion.h1
    className={`${monaSans.className} font-extrabold uppercase text-[var(--text)] ${className}`}
    initial="initial"
    animate="animate"
    transition={{ delayChildren: 0.15, staggerChildren: 0.08 }}
    aria-label={text}
  >
    {text.split(" ").map((part, index) => (
      <span
        key={index}
        aria-hidden="true"
        className="mr-[0.22em] inline-block overflow-hidden align-top last:mr-0"
      >
        <motion.span className="inline-block" variants={word}>
          {part}
        </motion.span>
      </span>
    ))}
  </motion.h1>
);

export default PageTitle;
