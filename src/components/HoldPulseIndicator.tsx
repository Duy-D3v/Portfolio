"use client";

import { useEffect, useRef } from "react";
import type { PortfolioDictionary } from "@/data/portfolio";
import { sceneSignals } from "@/lib/sceneSignals";

interface HoldPulseIndicatorProps {
  labels: PortfolioDictionary["holdIndicator"];
  isHolding: boolean;
}

const CIRCUMFERENCE = 2 * Math.PI * 7;

export function HoldPulseIndicator({
  labels,
  isHolding,
}: HoldPulseIndicatorProps) {
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      if (ringRef.current) {
        const energy = Math.min(1, Math.max(0, sceneSignals.holdEnergy));
        ringRef.current.style.strokeDashoffset = String(
          CIRCUMFERENCE * (1 - energy)
        );
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed right-4 bottom-4 z-30 hidden items-center gap-2.5 rounded-full px-3.5 py-2 transition-all duration-300 sm:right-6 sm:bottom-6 sm:flex ${
        isHolding
          ? "twilight-pill border-[#f8b07e]/45 text-[#f5f4f0]"
          : "twilight-pill text-[#94a3b8]"
      }`}
    >
      <svg className="h-5 w-5 -rotate-90" viewBox="0 0 20 20">
        <circle
          cx="10"
          cy="10"
          r="7"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />
        <circle
          ref={ringRef}
          cx="10"
          cy="10"
          r="7"
          fill="none"
          stroke="#f8b07e"
          strokeWidth="1.8"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
          strokeLinecap="round"
        />
        <circle
          cx="10"
          cy="10"
          r="2.4"
          fill={isHolding ? "#f8b07e" : "#9eb4ff"}
        />
      </svg>
      <span className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.18em]">
        {isHolding ? labels.active : labels.idle}
      </span>
    </div>
  );
}
