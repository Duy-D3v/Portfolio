"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/lib/useMediaQuery";

interface ScrambleTextProps {
  text: string;
  duration?: number;
  className?: string;
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_#*";

export function ScrambleText({
  text,
  duration = 220,
  className = "",
}: ScrambleTextProps) {
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const hostRef = useRef<HTMLSpanElement>(null);
  const visualRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const visual = visualRef.current;
    const host = hostRef.current;
    if (!visual || !host) return;

    visual.textContent = text;
    if (!isFinePointer || reducedMotion) return;

    const triggerTarget = host.closest("a, button") ?? host;

    const runScramble = () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
      const start = performance.now();
      const chars = Array.from(text);
      const len = chars.length;

      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / duration);
        if (progress >= 1) {
          visual.textContent = text;
          rafRef.current = 0;
          return;
        }

        const lockedCount = Math.floor(progress * len);
        let next = "";
        for (let i = 0; i < len; i++) {
          const ch = chars[i];
          if (i < lockedCount || ch === " " || ch === "•" || ch === "/") {
            next += ch;
          } else {
            next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
        }
        visual.textContent = next;
        rafRef.current = window.requestAnimationFrame(step);
      };

      rafRef.current = window.requestAnimationFrame(step);
    };

    triggerTarget.addEventListener("mouseenter", runScramble);
    return () => {
      triggerTarget.removeEventListener("mouseenter", runScramble);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      visual.textContent = text;
    };
  }, [text, duration, isFinePointer, reducedMotion]);

  return (
    <span ref={hostRef} className={className}>
      <span className="sr-only">{text}</span>
      <span ref={visualRef} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
