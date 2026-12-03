"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useMotionPreferences } from "@/components/animations/MotionProvider";
import { motionConfig } from "@/components/animations/motion-config";
import "./portrait-reveal.css";

const portraitVariants = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 1.02,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: motionConfig.duration.cinematic,
      ease: motionConfig.ease.standard,
    },
  },
};

export default function HeroPortrait() {
  const portraitRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(portraitRef, {
    once: true,
    amount: 0.15,
  });

  const { reducedMotion, preferencesReady } = useMotionPreferences();
  const canAnimate = preferencesReady && !reducedMotion;

  return (
    <div
      ref={portraitRef}
      className="poster-portrait"
      aria-label="Portrait of Rehan Shaikh"
    >
      <motion.div
        className="poster-portrait__reveal"
        initial={false}
        animate={!canAnimate || isInView ? "visible" : "hidden"}
        variants={portraitVariants}
      >
        <Image
          src="/images/portrait/rehan-cutout.png"
          alt="Rehan Shaikh"
          fill
          priority
          sizes="(max-width: 800px) 100vw, 70vw"
          className="poster-portrait__image"
        />
        <div className="poster-portrait__shade" />
      </motion.div>
    </div>
  );
}
