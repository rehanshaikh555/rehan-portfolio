export const motionConfig = {
  intensity: "very-high" as const,

  duration: {
    fast: 0.35,
    standard: 0.7,
    expressive: 1.15,
    cinematic: 1.8,
  },

  stagger: {
    tight: 0.07,
    standard: 0.14,
    expressive: 0.2,
  },

  ease: {
    standard: [0.22, 1, 0.36, 1] as const,
    cinematic: [0.76, 0, 0.24, 1] as const,
  },
} as const;
