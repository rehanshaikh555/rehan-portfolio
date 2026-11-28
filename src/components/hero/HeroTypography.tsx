"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site-config";

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 38,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function HeroTypography() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="poster-typography"
      initial={shouldReduceMotion ? false : "hidden"}
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.2,
            delayChildren: 0.15,
          },
        },
      }}
    >
      <motion.p
        className="poster-eyebrow"
        variants={revealVariants}
      >
        <span aria-hidden="true" />
        {siteConfig.hero.eyebrow}
      </motion.p>

      <h1>
        {siteConfig.hero.headlineLines.map((line, index) => (
          <motion.span
            key={line}
            className={index === 2 ? "poster-outline" : undefined}
            variants={revealVariants}
          >
            {line}
          </motion.span>
        ))}
      </h1>

      <motion.p
        className="poster-tagline"
        variants={revealVariants}
      >
        {siteConfig.hero.description}
      </motion.p>
    </motion.div>
  );
}
