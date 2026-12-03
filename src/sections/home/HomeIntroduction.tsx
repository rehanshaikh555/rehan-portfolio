"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useMotionPreferences } from "@/components/animations/MotionProvider";
import {
  textContainerVariants,
  textRevealVariants,
} from "@/components/animations/text-motion";

export default function HomeIntroduction() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.2,
  });

  const { reducedMotion, preferencesReady } = useMotionPreferences();
  const canAnimate = preferencesReady && !reducedMotion;

  return (
    <section id="intro" className="home-intro section-spacing">
      <motion.div
        ref={sectionRef}
        className="container-main home-intro__grid"
        variants={textContainerVariants}
        initial={false}
        animate={!canAnimate || isInView ? "visible" : "hidden"}
      >
        <motion.div variants={textContainerVariants}>
          <motion.p className="home-kicker" variants={textRevealVariants}>
            01 / THE APPROACH
          </motion.p>

          <motion.h2 className="home-heading" variants={textRevealVariants}>
            Beyond the interface.
            <br />
            <span>Into the system.</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="home-intro__body"
          variants={textContainerVariants}
        >
          <motion.p
            className="home-intro__lead"
            variants={textRevealVariants}
          >
            Researching ideas. Engineering solutions. Exploring what makes
            digital systems more intelligent, reliable and secure.
          </motion.p>

          <motion.p variants={textRevealVariants}>
            I am an independent researcher and software developer interested
            in cybersecurity, system design and emerging technologies. My
            work moves between research questions, practical prototypes and
            the engineering decisions behind them.
          </motion.p>

          <motion.p variants={textRevealVariants}>
            This portfolio documents that process — including the work in
            progress, the experiments and the lessons learned along the way.
          </motion.p>

          <motion.a
            className="home-text-link"
            href="/about"
            variants={textRevealVariants}
          >
            MORE ABOUT MY APPROACH <span aria-hidden="true">↗</span>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
