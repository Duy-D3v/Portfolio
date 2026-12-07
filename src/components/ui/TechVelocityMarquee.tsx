"use client";

import { useEffect, useRef } from "react";
import { sceneSignals } from "@/lib/sceneSignals";
import { useMediaQuery } from "@/lib/useMediaQuery";

const MARQUEE_ITEMS = [
  "Python",
  "ONNX Runtime Web",
  "Next.js",
  "TypeScript",
  "Fastify",
  "Redis",
  "Docker",
  "Supabase",
  "Tailscale VPN",
  "MCP",
  "Multi-Agent",
  "AI Vision",
];

function MarqueeStrip({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5"
    >
      {MARQUEE_ITEMS.map((item, idx) => (
        <div key={`${item}-${idx}`} className="flex items-center gap-4 sm:gap-5">
          <span className="font-mono-tech whitespace-nowrap rounded-full border border-white/10 bg-[#0b1222]/85 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#e2e8f0] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            {item}
          </span>
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              idx % 2 === 0
                ? "bg-[#2dd4bf] shadow-[0_0_8px_rgba(45,212,191,0.75)]"
                : "bg-[#fbbf24] shadow-[0_0_8px_rgba(251,191,36,0.75)]"
            }`}
          />
        </div>
      ))}
    </div>
  );
}

export function TechVelocityMarquee() {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const trackRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (reducedMotion) {
      track.style.transform = "translate3d(0%, 0, 0)";
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let offsetPct = 0;
    let direction = -1;
    let velocityBoost = 0;
    let hoverFactor = 1;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const vel = sceneSignals.scrollVelocity;
      if (vel > 0.2) {
        direction = -1;
      } else if (vel < -0.2) {
        direction = 1;
      }

      const targetBoost = Math.min(28, Math.abs(vel) * 0.42);
      velocityBoost +=
        (targetBoost - velocityBoost) * (1 - Math.exp(-8.5 * dt));

      const targetHover =
        isFinePointer && hoveredRef.current ? 0 : 1;
      hoverFactor += (targetHover - hoverFactor) * (1 - Math.exp(-9.0 * dt));

      const baseSpeedPctPerSec = 2.6;
      const speed = (baseSpeedPctPerSec + velocityBoost) * hoverFactor;
      offsetPct += direction * speed * dt;

      while (offsetPct <= -50) offsetPct += 50;
      while (offsetPct > 0) offsetPct -= 50;

      const skew = Math.max(-1.8, Math.min(1.8, -vel * 0.045)) * hoverFactor;
      track.style.transform = `translate3d(${offsetPct.toFixed(4)}%, 0, 0) skewX(${skew.toFixed(2)}deg)`;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion, isFinePointer]);

  return (
    <section
      aria-label="Core engineering stack"
      data-testid="tech-velocity-marquee"
      onMouseEnter={() => {
        if (isFinePointer) hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className="marquee-mask relative mx-auto my-4 w-full max-w-6xl overflow-hidden border-y border-white/[0.08] bg-[#080d1a]/60 py-4 backdrop-blur-md"
    >
      <div
        ref={trackRef}
        className={`flex w-max items-center will-change-transform ${
          reducedMotion ? "flex-wrap justify-center gap-y-2.5 w-full px-4" : ""
        }`}
      >
        <MarqueeStrip />
        {!reducedMotion && <MarqueeStrip hidden />}
      </div>
    </section>
  );
}
