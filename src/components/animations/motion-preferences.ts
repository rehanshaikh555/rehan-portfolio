export type MotionPreferences = {
  reducedMotion: boolean;
  finePointer: boolean;
};

export function readMotionPreferences(): MotionPreferences {
  if (typeof window === "undefined") {
    return {
      reducedMotion: true,
      finePointer: false,
    };
  }

  return {
    reducedMotion: window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches,

    finePointer: window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches,
  };
}

export function subscribeMotionPreferences(
  callback: () => void
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );

  reducedMotion.addEventListener("change", callback);
  finePointer.addEventListener("change", callback);

  return () => {
    reducedMotion.removeEventListener("change", callback);
    finePointer.removeEventListener("change", callback);
  };
}
