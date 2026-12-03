import { motionConfig } from "./motion-config";

export const scrollRevealVariants = {
  hidden: {
    opacity: 0,
    y: 42,
    filter: "blur(7px)",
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
