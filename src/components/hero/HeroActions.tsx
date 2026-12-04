"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useMotionPreferences } from "@/components/animations/MotionProvider";
import {
  textContainerVariants,
  textRevealVariants,
} from "@/components/animations/text-motion";

export default function HeroActions() {
  const actionsRef = useRef<HTMLElement>(null);

  const isInView = useInView(actionsRef, {
    once: true,
    amount: 0.2,
  });

  const { reducedMotion, preferencesReady } = useMotionPreferences();
  const canAnimate = preferencesReady && !reducedMotion;

  return (
    <motion.nav
      ref={actionsRef}
      className="hero-actions"
      aria-label="Explore portfolio"
      initial={false}
      animate={!canAnimate || isInView ? "visible" : "hidden"}
      variants={textContainerVariants}
    >
      <motion.a
        className="hero-action hero-action--primary liquid-button"
        href="#projects"
        variants={textRevealVariants}
      >
        <span className="liquid-button__content">
          Explore selected work
          <span aria-hidden="true">↗</span>
        </span>
      </motion.a>

      <motion.a
        className="hero-action hero-action--secondary"
        href="#intro"
        variants={textRevealVariants}
      >
        Discover my approach
        <span aria-hidden="true">↗</span>
      </motion.a>
    </motion.nav>
  );
}
