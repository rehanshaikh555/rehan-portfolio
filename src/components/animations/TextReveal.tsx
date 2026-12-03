"use client";

import { motion } from "framer-motion";
import { useMotionPreferences } from "./MotionProvider";
import { motionConfig } from "./motion-config";
import { textRevealVariants } from "./text-motion";

type TextRevealProps = {
  text: string;
  mode?: "word" | "character";
  className?: string;
  delay?: number;
};

export default function TextReveal({
  text,
  mode = "word",
  className,
  delay = 0,
}: TextRevealProps) {
  const { reducedMotion, preferencesReady } = useMotionPreferences();

  const parts =
    mode === "character"
      ? Array.from(text)
      : text.match(/\s+|\S+/g) ?? [];

  const canAnimate = preferencesReady && !reducedMotion;
  let staggerIndex = 0;

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>

      <span aria-hidden="true">
        {parts.map((part, index) => {
          if (/^\s+$/u.test(part)) {
            return part;
          }

          const currentStaggerIndex = staggerIndex++;

          return (
            <motion.span
              key={`${index}-${part}`}
              style={{ display: "inline-block" }}
              initial={canAnimate ? "hidden" : false}
              animate="visible"
              variants={textRevealVariants}
              transition={{
                duration: motionConfig.duration.expressive,
                ease: motionConfig.ease.standard,
                delay: canAnimate
                  ? delay + currentStaggerIndex * 0.045
                  : 0,
              }}
            >
              {part}
            </motion.span>
          );
        })}
      </span>
    </span>
  );
}
