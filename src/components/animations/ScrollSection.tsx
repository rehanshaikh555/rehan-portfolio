"use client";

import type { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";

type ScrollSectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  reveal?: boolean;
};

export default function ScrollSection({
  children,
  id,
  className,
  reveal = true,
}: ScrollSectionProps) {
  return (
    <section id={id} className={className}>
      {reveal ? (
        <ScrollReveal>{children}</ScrollReveal>
      ) : (
        children
      )}
    </section>
  );
}
