"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionPreferences } from "./MotionProvider";

type ParallaxLayerProps = {
  children: ReactNode;
  className?: string;
  distance?: number;
};

export default function ParallaxLayer({
  children,
  className,
  distance = 40,
}: ParallaxLayerProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: elementRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [distance, -distance]
  );

  const { reducedMotion, preferencesReady } = useMotionPreferences();
  const enableParallax = preferencesReady && !reducedMotion;

  return (
    <motion.div
      ref={elementRef}
      className={className}
      style={enableParallax ? { y } : undefined}
    >
      {children}
    </motion.div>
  );
}
