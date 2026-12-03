import { motionConfig } from "./motion-config";

export const textRevealVariants = {
  hidden: {
    opacity: 0,
    y: 34,
    filter: "blur(8px)",
  },

  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: motionConfig.duration.expressive,
      ease: motionConfig.ease.standard,
    },
  },
};

export const textContainerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: motionConfig.stagger.expressive,
      delayChildren: 0.08,
    },
  },
};
