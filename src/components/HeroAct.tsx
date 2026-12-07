"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download, Mail, Move3d } from "lucide-react";
import type { Locale, PortfolioDictionary } from "@/data/portfolio";
import { addCoreDragDelta, setCoreDragging } from "@/lib/sceneSignals";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { ScrollWordReveal } from "@/components/ui/ScrollWordReveal";

interface HeroActProps {
  hero: PortfolioDictionary["hero"];
  locale: Locale;
  onNavigateHash: (hash: string) => void;
}

export function HeroAct({ hero, locale, onNavigateHash }: HeroActProps) {
  const [saigonTime, setSaigonTime] = useState<string>("--:--:--");
  const [draggingCore, setDraggingCore] = useState(false);
  const lastDragPointRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setSaigonTime(formatter.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCorePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    lastDragPointRef.current = { x: e.clientX, y: e.clientY };
    setDraggingCore(true);
    setCoreDragging(true);
  };

  const handleCorePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!lastDragPointRef.current) return;
    const dx = e.clientX - lastDragPointRef.current.x;
    const dy = e.clientY - lastDragPointRef.current.y;
    lastDragPointRef.current = { x: e.clientX, y: e.clientY };
    addCoreDragDelta(dx, dy);
  };

  const handleCorePointerEnd = () => {
    if (!lastDragPointRef.current) return;
    lastDragPointRef.current = null;
    setDraggingCore(false);
    setCoreDragging(false);
  };

  return (
    <section
      id="top"
      data-theme="hero"
      className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-4 pt-28 pb-14 sm:px-6 sm:pt-32 sm:pb-16"
    >
      {/* Desktop Hero direct-drag 3D core inertia zone */}
      <div
        role="presentation"
        data-interactive="true"
        data-testid="hero-drag-zone"
        data-cursor={draggingCore ? "grabbing" : "grab"}
        onPointerDown={handleCorePointerDown}
        onPointerMove={handleCorePointerMove}
        onPointerUp={handleCorePointerEnd}
        onPointerCancel={handleCorePointerEnd}
        className="group absolute top-24 right-0 bottom-12 z-[5] hidden w-[45%] cursor-grab items-end justify-center pb-6 select-none active:cursor-grabbing lg:flex"
      >
        <span className="font-mono-tech pointer-events-none inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#080d1a]/70 px-3 py-1 text-[11px] tracking-wider text-[#cbd5e1] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-75">
          <Move3d className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
          <span>{locale === "vi" ? "Kéo xoay lõi 3D" : "Drag 3D Core"}</span>
        </span>
      </div>

      <div className="relative z-10 max-w-xl lg:max-w-[580px]">
        <div className="inline-flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[#2dd4bf] to-[#fbbf24] shadow-[0_0_10px_rgba(45,212,191,0.75)]"
          />
          <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#cbd5e1] sm:text-xs">
            {hero.eyebrow}
          </span>
        </div>

        <h1 className="font-serif-editorial mt-5 text-[2.65rem] font-normal tracking-[-0.02em] text-[#f8fafc] leading-[1.08] sm:text-[3.75rem] lg:text-[4.35rem]">
          <span className="block">{hero.headlineLine1}</span>
          <span className="signature-gradient-italic mt-1 block">
            {hero.headlineLine2Italic}
          </span>
        </h1>

        <ScrollWordReveal
          text={hero.intro}
          offsetStart="start 1.0"
          offsetEnd="start 0.58"
          data-cursor="text"
          className="mt-6 max-w-lg text-[15px] leading-[1.74] text-[#e2e8f0] sm:text-base"
        />

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <MagneticButton
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHash("#projects");
            }}
            className="alabaster-cta flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-semibold"
          >
            <ScrambleText text={hero.primaryCta} />
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>

          <MagneticButton
            href="/DangHoangAnhDuy_CV.pdf"
            download="DangHoangAnhDuy_CV.pdf"
            className="obsidian-pill flex min-h-[48px] items-center gap-2 rounded-full px-5 text-sm font-medium text-[#f8fafc] transition-colors hover:border-[#2dd4bf]/45 hover:bg-white/[0.08]"
          >
            <Download className="h-4 w-4 text-[#2dd4bf]" aria-hidden="true" />
            <span>{hero.secondaryCta}</span>
          </MagneticButton>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHash("#contact");
            }}
            className="flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-sm font-medium text-[#cbd5e1] transition-colors hover:text-[#f8fafc]"
          >
            <Mail className="h-4 w-4 text-[#fbbf24]" aria-hidden="true" />
            <span>{hero.contactCta}</span>
          </a>
        </div>

        {/* Interactive Engineer Telemetry & Live Status Strip */}
        <div className="mt-8 space-y-3 border-t border-white/10 pt-5">
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-500/[0.08] px-3.5 py-1.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-medium text-emerald-200">
              {hero.statusText}
            </span>
            <span className="font-mono-tech tabular-nums rounded-full bg-black/30 px-2 py-0.5 text-[11px] text-[#f8fafc]">
              {saigonTime}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {hero.statPills.map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => onNavigateHash(`#${pill.target}`)}
                className="obsidian-pill group flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl px-3.5 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-[#2dd4bf]/40"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#94a3b8] group-hover:text-[#2dd4bf]">
                  {pill.label}
                </span>
                <span className="font-mono-tech tabular-nums text-xs font-semibold text-[#f8fafc]">
                  {pill.value}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
