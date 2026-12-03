"use client";

import TextReveal from "./TextReveal";

type AnimatedHeadingProps = {
  text: string;
  level?: 1 | 2 | 3 | 4;
  mode?: "word" | "character";
  className?: string;
  delay?: number;
};

export default function AnimatedHeading({
  text,
  level = 2,
  mode = "word",
  className,
  delay = 0,
}: AnimatedHeadingProps) {
  const content = (
    <TextReveal
      text={text}
      mode={mode}
      delay={delay}
    />
  );

  switch (level) {
    case 1:
      return <h1 className={className}>{content}</h1>;
    case 3:
      return <h3 className={className}>{content}</h3>;
    case 4:
      return <h4 className={className}>{content}</h4>;
    default:
      return <h2 className={className}>{content}</h2>;
  }
}
