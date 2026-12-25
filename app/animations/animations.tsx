import { INTRO_SECONDS } from "../utils/intro";

export const riseWithFade = {
  initial: {
    y: 100,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      ease: [0.65, 0, 0.35, 1],
      duration: 0.7,
    },
  },
};

export const imageAnimation = {
  initial: {
    y: 50,
    opacity: 0,
    scale: 0.8,
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: `0em`,
    transition: {
      delay: INTRO_SECONDS + 0.3,
      duration: 1,
      ease: [0.2, 0.65, 0.3, 0.9],
    },
  },
};

export const staggerChildren = {
  animate: {
    transition: {
      delayChildren: 0.4,
      staggerChildren: 0.1,
    },
  },
};

export const wordAnimation = {
  initial: {
    opacity: 0,
    y: 150,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 1,
      ease: [0.2, 0.65, 0.3, 0.9],
      duration: 1,
    },
  },
};

export const wordAnimation2 = {
  initial: {
    opacity: 0,
    y: 150,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      // delay: 1,
      ease: [0.2, 0.65, 0.3, 0.9],
      duration: 1,
    },
  },
};

export const slideInFromLeft = {
  initial: {
    opacity: 0,
    x: -28,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 0.61, 0.36, 1],
    },
  },
};

export const slideInFromRight = {
  initial: {
    opacity: 0,
    x: 28,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 0.61, 0.36, 1],
    },
  },
};

export const projectImageAnimation = {
  initial: {
    opacity: 0,
    scale: 0.92,
    y: 40,
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: 0.15,
      duration: 0.9,
      ease: [0.22, 0.61, 0.36, 1],
    },
  },
};

export const bodyAnimation = {
  initial: {
    opacity: 0,
    y: `1em`,
  },
  animate: {
    opacity: 1,
    y: `0em`,
    transition: {
      delay: INTRO_SECONDS,
      duration: 1,
      ease: [0.2, 0.65, 0.3, 0.9],
    },
  },
};
