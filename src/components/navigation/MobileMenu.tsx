"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { navigationItems } from "@/data/navigation";
import { useMotionPreferences } from "@/components/animations/MotionProvider";
import { motionConfig } from "@/components/animations/motion-config";
import NavigationLink from "./NavigationLink";
import ResumeLink from "@/components/resume/ResumeLink";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const { reducedMotion, preferencesReady } = useMotionPreferences();
  const canAnimate = preferencesReady && !reducedMotion;

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const panelVariants = {
    hidden: {
      opacity: canAnimate ? 0 : 1,
      y: canAnimate ? -14 : 0,
      filter: canAnimate ? "blur(8px)" : "blur(0px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: canAnimate ? motionConfig.duration.standard : 0,
        ease: motionConfig.ease.standard,
        when: "beforeChildren" as const,
        staggerChildren: canAnimate ? motionConfig.stagger.tight : 0,
      },
    },
    exit: {
      opacity: canAnimate ? 0 : 1,
      y: canAnimate ? -8 : 0,
      filter: canAnimate ? "blur(5px)" : "blur(0px)",
      transition: {
        duration: canAnimate ? motionConfig.duration.fast : 0,
        ease: motionConfig.ease.standard,
      },
    },
  };

  const linkVariants = {
    hidden: {
      opacity: canAnimate ? 0 : 1,
      y: canAnimate ? 12 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: canAnimate ? motionConfig.duration.standard : 0,
        ease: motionConfig.ease.standard,
      },
    },
    exit: {
      opacity: canAnimate ? 0 : 1,
      y: canAnimate ? -5 : 0,
      transition: {
        duration: canAnimate ? motionConfig.duration.fast : 0,
      },
    },
  };

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls={isOpen ? "mobile-navigation" : undefined}
        className="flex size-11 items-center justify-center rounded-sm text-[var(--color-warm-white)] transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-warm-white)]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isOpen ? "close" : "open"}
            initial={canAnimate ? { opacity: 0, rotate: -45, scale: 0.8 } : false}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={canAnimate ? { opacity: 0, rotate: 45, scale: 0.8 } : undefined}
            transition={{
              duration: canAnimate ? motionConfig.duration.fast : 0,
              ease: motionConfig.ease.standard,
            }}
            className="flex items-center justify-center"
            aria-hidden="true"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.span>
        </AnimatePresence>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.nav
            key="mobile-navigation"
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mobile-navigation-panel absolute inset-x-0 top-full border-b border-[var(--color-border)] bg-[var(--color-graphite)] px-[var(--page-padding)] py-8"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={panelVariants}
          >
            <div className="flex flex-col gap-4">
              {navigationItems.map((item) => (
                <motion.div key={item.href} variants={linkVariants}>
                  <NavigationLink
                    label={item.label}
                    href={item.href}
                    onNavigate={closeMenu}
                  />
                </motion.div>
              ))}

              <motion.div variants={linkVariants}>
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="mobile-navigation__contact py-3 text-sm font-medium text-[var(--color-warm-white)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-warm-white)]"
                >
                  LET&apos;S CONNECT ↗
                </Link>
              </motion.div>

              <motion.div variants={linkVariants}>
                <ResumeLink
                  label="DOWNLOAD CV"
                  onClick={closeMenu}
                  className="mobile-navigation__download py-3 text-sm font-medium text-[var(--color-warm-white)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-warm-white)]"
                />
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
