"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site-config";

export default function HeroGreeting() {
  const shouldReduceMotion = useReducedMotion();

  const initial = shouldReduceMotion ? false : { opacity: 0, y: 12 };

  const transition = (delay: number) =>
    shouldReduceMotion
      ? { duration: 0 }
      : {
          duration: 1.4,
          delay,
          ease: [0.22, 1, 0.36, 1] as const,
        };

  return (
    <div className="poster-greeting">
      <motion.p
        className="poster-greeting__eyebrow"
        initial={initial}
        animate={{ opacity: 1, y: 0 }}
        transition={transition(0.2)}
      >
        CYBERSECURITY ENGINEERING / INDEPENDENT RESEARCH
      </motion.p>

      <h1>
        <motion.span
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.55)}
        >
          Hello, I&apos;m
        </motion.span>

        <motion.span
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.9)}
        >
          {siteConfig.name}.
        </motion.span>
      </h1>

      <motion.p
        className="poster-greeting__role"
        initial={initial}
        animate={{ opacity: 1, y: 0 }}
        transition={transition(1.25)}
      >
        CYBERSECURITY ENGINEER
      </motion.p>
    </div>
  );
}