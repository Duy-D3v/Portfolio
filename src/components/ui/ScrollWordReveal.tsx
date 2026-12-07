"use client";

import { useRef } from "react";
import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { useMediaQuery } from "@/lib/useMediaQuery";

type ScrollOffsetSpec = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

interface ScrollWordRevealProps {
  text: string;
  className?: string;
  offsetStart?: string;
  offsetEnd?: string;
  "data-cursor"?: string;
}

function RevealWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / Math.max(1, total)) * 0.72;
  const end = Math.min(1, start + 0.28);
  const opacity = useTransform(progress, [start, end], [0.24, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className="mr-[0.26em] inline-block will-change-[opacity]"
    >
      {word}
    </motion.span>
  );
}

export function ScrollWordReveal({
  text,
  className = "",
  offsetStart = "start 0.96",
  offsetEnd = "start 0.34",
  "data-cursor": dataCursor,
}: ScrollWordRevealProps) {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: [offsetStart, offsetEnd] as ScrollOffsetSpec,
  });

  if (reducedMotion) {
    return (
      <p ref={containerRef} data-cursor={dataCursor} className={className}>
        {text}
      </p>
    );
  }

  const words = text.split(/\s+/).filter(Boolean);

  return (
    <p ref={containerRef} data-cursor={dataCursor} className={className}>
      {words.map((word, idx) => (
        <RevealWord
          key={`${idx}-${word}`}
          word={word}
          index={idx}
          total={words.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}
