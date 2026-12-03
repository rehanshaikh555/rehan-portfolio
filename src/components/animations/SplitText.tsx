"use client";

import TextReveal from "./TextReveal";

type SplitTextProps = {
  text: string;
  mode?: "word" | "character";
  className?: string;
  delay?: number;
};

export default function SplitText({
  text,
  mode = "word",
  className,
  delay = 0,
}: SplitTextProps) {
  return (
    <TextReveal
      text={text}
      mode={mode}
      className={className}
      delay={delay}
    />
  );
}
