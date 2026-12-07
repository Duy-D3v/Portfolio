"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/lib/useMediaQuery";

interface DotGridMaskProps {
  accentColor: string;
}

export function DotGridMask({ accentColor }: DotGridMaskProps) {
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const flashlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = flashlightRef.current;
    if (!el || !isFinePointer || reducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.setProperty("--mouse-x", `${e.clientX}px`);
      el.style.setProperty("--mouse-y", `${e.clientY}px`);
      el.style.opacity = "0.22";
    };

    const handleLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [isFinePointer, reducedMotion]);

  return (
    <>
      <div className="dot-grid-ambient" aria-hidden="true" />
      {isFinePointer && !reducedMotion && (
        <div
          ref={flashlightRef}
          aria-hidden="true"
          data-testid="dot-grid-flashlight"
          style={
            {
              "--grid-accent": accentColor,
            } as React.CSSProperties
          }
          className="dot-grid-flashlight"
        />
      )}
    </>
  );
}
