"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useMotionPreferences } from "@/components/animations/MotionProvider";
import {
  textContainerVariants,
  textRevealVariants,
} from "@/components/animations/text-motion";

const capabilityGroups = [
  {
    number: "01",
    title: "SECURITY & RESEARCH",
    items: [
      "Cybersecurity fundamentals",
      "Threat analysis",
      "Security engine development",
      "Cryptography research",
      "Security validation",
    ],
  },
  {
    number: "02",
    title: "SOFTWARE ENGINEERING",
    items: [
      "Python development",
      "FastAPI & backend systems",
      "React & Next.js",
      "Database design",
      "API architecture",
    ],
  },
  {
    number: "03",
    title: "SYSTEMS & EXPLORATION",
    items: [
      "System architecture",
      "Technical prototyping",
      "Linux environments",
      "AI / ML exploration",
      "Research-driven problem solving",
    ],
  },
];

export default function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const { reducedMotion, preferencesReady } = useMotionPreferences();
  const canAnimate = preferencesReady && !reducedMotion;

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="home-capabilities section-spacing"
    >
      <motion.div
        className="container-main"
        initial={false}
        animate={!canAnimate || isInView ? "visible" : "hidden"}
        variants={textContainerVariants}
      >
        <motion.div
          className="home-section-heading"
          variants={textContainerVariants}
        >
          <motion.div variants={textContainerVariants}>
            <motion.p className="home-kicker" variants={textRevealVariants}>
              04 / TECHNICAL PRACTICE
            </motion.p>

            <motion.h2 className="home-heading" variants={textRevealVariants}>
              Areas of
              <br />
              <span>exploration.</span>
            </motion.h2>
          </motion.div>

          <motion.p className="home-section-note" variants={textRevealVariants}>
            A developing skill set shaped by independent building, academic
            exploration and hands-on technical work.
          </motion.p>
        </motion.div>

        <motion.div
          className="home-capabilities__grid"
          variants={textContainerVariants}
        >
          {capabilityGroups.map((group) => (
            <motion.article
              className="home-capability"
              key={group.number}
              variants={textContainerVariants}
            >
              <motion.span
                className="home-capability__number"
                variants={textRevealVariants}
              >
                {group.number}
              </motion.span>

              <motion.h3 variants={textRevealVariants}>
                {group.title}
              </motion.h3>

              <motion.ul variants={textContainerVariants}>
                {group.items.map((item) => (
                  <motion.li key={item} variants={textRevealVariants}>
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
