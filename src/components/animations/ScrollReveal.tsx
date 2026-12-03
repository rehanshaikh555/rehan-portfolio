"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { useMotionPreferences } from "./MotionProvider";
import { motionConfig } from "./motion-config";
import { scrollRevealVariants } from "./scroll-motion";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  amount?: number;
};

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  once = true,
  amount = 0.2,
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(elementRef, {
    once,
    amount,
  });

  const { reducedMotion, preferencesReady } = useMotionPreferences();

  const canAnimate = preferencesReady && !reducedMotion;

  return (
    <motion.div
      ref={elementRef}
      className={className}
      initial={canAnimate ? "hidden" : false}
      animate={!canAnimate || isInView ? "visible" : "hidden"}
      variants={scrollRevealVariants}
      transition={{
        duration: motionConfig.duration.expressive,
        ease: motionConfig.ease.standard,
        delay: canAnimate ? delay : 0,
      }}
    >
      {children}
    </motion.div>
  );
}
