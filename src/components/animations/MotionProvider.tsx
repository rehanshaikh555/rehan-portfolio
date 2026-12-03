"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  readMotionPreferences,
  subscribeMotionPreferences,
  type MotionPreferences,
} from "./motion-preferences";

import { registerGSAP } from "./gsap-register";
import { motionConfig } from "./motion-config";

type MotionContextValue = MotionPreferences & {
  preferencesReady: boolean;
  gsapReady: boolean;
  intensity: typeof motionConfig.intensity;
};

const MotionContext = createContext<MotionContextValue | null>(null);

export function useMotionPreferences() {
  const context = useContext(MotionContext);

  if (!context) {
    throw new Error(
      "useMotionPreferences must be used inside MotionProvider."
    );
  }

  return context;
}

export default function MotionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [preferences, setPreferences] = useState<MotionPreferences>({
    reducedMotion: true,
    finePointer: false,
  });

  const [preferencesReady, setPreferencesReady] = useState(false);
  const [gsapReady, setGsapReady] = useState(false);

  useEffect(() => {
    const updatePreferences = () => {
      setPreferences(readMotionPreferences());
      setPreferencesReady(true);
    };

    updatePreferences();

    const unsubscribe = subscribeMotionPreferences(updatePreferences);

    let active = true;

    registerGSAP()
      .then(() => {
        if (active) {
          setGsapReady(true);
        }
      })
      .catch((error: unknown) => {
        console.error("GSAP registration failed:", error);
      });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const value = useMemo(
    () => ({
      ...preferences,
      preferencesReady,
      gsapReady,
      intensity: motionConfig.intensity,
    }),
    [preferences, preferencesReady, gsapReady]
  );

  return (
    <MotionContext.Provider value={value}>
      {children}
    </MotionContext.Provider>
  );
}
