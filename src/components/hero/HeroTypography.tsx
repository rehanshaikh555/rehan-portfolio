"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { siteConfig } from "@/data/site-config";
import { useMotionPreferences } from "@/components/animations/MotionProvider";
import {
  textContainerVariants,
  textRevealVariants,
} from "@/components/animations/text-motion";

export default function HeroTypography() {
  const typographyRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(typographyRef, {
    once: true,
    amount: 0.2,
  });

  const { reducedMotion, preferencesReady } = useMotionPreferences();
  const canAnimate = preferencesReady && !reducedMotion;

  return (
    <motion.div
      ref={typographyRef}
      className="poster-typography"
      initial={false}
      animate={!canAnimate || isInView ? "visible" : "hidden"}
      variants={textContainerVariants}
    >
      <motion.p
        className="poster-eyebrow"
        variants={textRevealVariants}
      >
        <span aria-hidden="true" />
        {siteConfig.hero.eyebrow}
      </motion.p>

      <motion.h1 variants={textContainerVariants}>
        {siteConfig.hero.headlineLines.map((line, index) => (
          <motion.span
            key={line}
            className={index === 2 ? "poster-outline" : undefined}
            variants={textRevealVariants}
          >
            {line}
          </motion.span>
        ))}
      </motion.h1>

      <motion.p
        className="poster-tagline"
        variants={textRevealVariants}
      >
        {siteConfig.hero.description}
      </motion.p>
    </motion.div>
  );
}
