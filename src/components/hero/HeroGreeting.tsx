"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import {
  textContainerVariants,
  textRevealVariants,
} from "@/components/animations/text-motion";

export default function HeroGreeting() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="poster-greeting"
      initial={shouldReduceMotion ? false : "hidden"}
      animate="visible"
      variants={textContainerVariants}
    >
      <motion.p
        className="poster-greeting__eyebrow"
        variants={textRevealVariants}
      >
        CYBERSECURITY ENGINEERING / INDEPENDENT RESEARCH
      </motion.p>

      <motion.h1 variants={textContainerVariants}>
        <motion.span variants={textRevealVariants}>
          Hello, I&apos;m
        </motion.span>

        <motion.span variants={textRevealVariants}>
          {siteConfig.name}.
        </motion.span>
      </motion.h1>

      <motion.p
        className="poster-greeting__role"
        variants={textRevealVariants}
      >
        CYBERSECURITY ENGINEER
      </motion.p>
    </motion.div>
  );
}
