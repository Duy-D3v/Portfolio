"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { Locale } from "@/data/portfolio";
import { useMediaQuery } from "@/lib/useMediaQuery";

export type CursorMode =
  | "default"
  | "pointer"
  | "live"
  | "inspect"
  | "copy"
  | "text"
  | "grab"
  | "grabbing";

interface MorphingCursorProps {
  locale: Locale;
  disabled?: boolean;
}

const INPUT_SELECTOR = "input, textarea, select, [contenteditable='true']";

export function MorphingCursor({
  locale,
  disabled = false,
}: MorphingCursorProps) {
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const active = isFinePointer && !reducedMotion && !disabled;

  const [mode, setMode] = useState<CursorMode>("default");
  const [pointerInside, setPointerInside] = useState(false);
  const [overInput, setOverInput] = useState(false);
  const [copiedFlash, setCopiedFlash] = useState(false);

  const modeRef = useRef<CursorMode>("default");
  const insideRef = useRef(false);
  const overInputRef = useRef(false);
  const copyTimerRef = useRef<number | null>(null);
  const copiedUntilRef = useRef(0);

  const dotX = useMotionValue(-120);
  const dotY = useMotionValue(-120);
  const ringX = useSpring(dotX, { stiffness: 520, damping: 38, mass: 0.35 });
  const ringY = useSpring(dotY, { stiffness: 520, damping: 38, mass: 0.35 });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!active) {
      document.documentElement.classList.remove("custom-cursor-active");
      return;
    }

    const syncCursorClass = (shouldHideNative: boolean) => {
      document.documentElement.classList.toggle(
        "custom-cursor-active",
        shouldHideNative
      );
    };

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return "default";
      const customEl = target.closest<HTMLElement>("[data-cursor]");
      if (customEl) {
        const val = customEl.getAttribute("data-cursor");
        if (
          val === "live" ||
          val === "inspect" ||
          val === "copy" ||
          val === "text" ||
          val === "grab" ||
          val === "grabbing"
        ) {
          return val;
        }
      }
      if (target.closest("a, button, [role='button']")) {
        return "pointer";
      }
      return "default";
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      dotX.set(e.clientX);
      dotY.set(e.clientY);

      if (!insideRef.current) {
        insideRef.current = true;
        setPointerInside(true);
      }

      const targetEl =
        e.target instanceof Element
          ? e.target
          : document.elementFromPoint(e.clientX, e.clientY);
      const isInput = Boolean(targetEl?.closest(INPUT_SELECTOR));
      if (isInput !== overInputRef.current) {
        overInputRef.current = isInput;
        setOverInput(isInput);
      }

      syncCursorClass(!isInput);

      const nextMode = resolveMode(targetEl);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
      if (copiedUntilRef.current > 0 && performance.now() >= copiedUntilRef.current) {
        copiedUntilRef.current = 0;
        setCopiedFlash(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const targetEl = e.target instanceof Element ? e.target : null;
      if (targetEl?.closest("[data-cursor='copy']")) {
        triggerCopyFlash();
      }
    };

    const triggerCopyFlash = () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copiedUntilRef.current = performance.now() + 1100;
      setCopiedFlash(true);
      copyTimerRef.current = window.setTimeout(() => {
        copiedUntilRef.current = 0;
        setCopiedFlash(false);
        copyTimerRef.current = null;
      }, 1100);
    };

    const handleHide = () => {
      insideRef.current = false;
      setPointerInside(false);
      syncCursorClass(false);
    };

    const handleCopiedEvent = () => triggerCopyFlash();

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("mouseleave", handleHide);
    window.addEventListener("blur", handleHide);
    window.addEventListener("portfolio:cursor-copied", handleCopiedEvent);

    return () => {
      syncCursorClass(false);
      insideRef.current = false;
      overInputRef.current = false;
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("mouseleave", handleHide);
      window.removeEventListener("blur", handleHide);
      window.removeEventListener("portfolio:cursor-copied", handleCopiedEvent);
    };
  }, [active, dotX, dotY]);

  if (!active || !pointerInside || overInput) {
    return null;
  }

  const isPillMode =
    mode === "live" || mode === "inspect" || mode === "copy" || copiedFlash;

  const pillText = copiedFlash
    ? "Copied ✓"
    : mode === "live"
    ? locale === "vi"
      ? "Xem Live ↗"
      : "Live ↗"
    : mode === "inspect"
    ? locale === "vi"
      ? "Khám phá"
      : "Inspect"
    : "Copy";

  const ringClass = (() => {
    if (copiedFlash) {
      return "h-8 min-w-[92px] rounded-full border border-emerald-400/70 bg-emerald-500/28 px-3 text-emerald-100 shadow-[0_8px_28px_rgba(16,185,129,0.35)]";
    }
    switch (mode) {
      case "live":
        return "h-8 min-w-[84px] rounded-full border border-[#2dd4bf]/65 bg-[#081224]/88 px-3 text-[#f8fafc] shadow-[0_8px_28px_rgba(45,212,191,0.28)]";
      case "inspect":
        return "h-8 min-w-[84px] rounded-full border border-[#38bdf8]/65 bg-[#081224]/88 px-3 text-[#f8fafc] shadow-[0_8px_28px_rgba(56,189,248,0.28)]";
      case "copy":
        return "h-8 min-w-[70px] rounded-full border border-white/30 bg-[#081224]/88 px-3 text-[#f8fafc] shadow-[0_8px_24px_rgba(2,6,16,0.6)]";
      case "text":
        return "h-6 w-[2px] rounded-full border-0 bg-[#2dd4bf]/85 shadow-[0_0_10px_rgba(45,212,191,0.55)]";
      case "grab":
        return "h-10 w-10 rounded-full border border-dashed border-[#2dd4bf]/75 bg-[#2dd4bf]/10";
      case "grabbing":
        return "h-8 w-8 rounded-full border-2 border-[#fbbf24]/85 bg-[#fbbf24]/12";
      case "pointer":
        return "h-9 w-9 rounded-full border border-[#2dd4bf]/65 bg-[#2dd4bf]/10";
      default:
        return "h-7 w-7 rounded-full border border-white/35 bg-transparent";
    }
  })();

  return (
    <div
      aria-hidden="true"
      data-testid="morphing-cursor"
      data-cursor-mode={copiedFlash ? "copied" : mode}
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Spring-damped outer ring / morphing pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className={`fixed top-0 left-0 flex items-center justify-center backdrop-blur-md transition-[width,height,background-color,border-color,box-shadow] duration-150 will-change-transform ${ringClass}`}
      >
        {isPillMode && (
          <span className="font-mono-tech whitespace-nowrap text-[11px] font-semibold tracking-wide">
            {pillText}
          </span>
        )}
      </motion.div>

      {/* Zero-lag inner luminous dot (hidden in pill & text-bar states) */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isPillMode || mode === "text" ? 0 : 1,
        }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-[#f8fafc] shadow-[0_0_12px_rgba(45,212,191,0.9)] transition-opacity duration-150 will-change-transform"
      />
    </div>
  );
}
