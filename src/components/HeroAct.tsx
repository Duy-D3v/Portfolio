"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download, Mail, Move3d } from "lucide-react";
import type { Locale, PortfolioDictionary } from "@/data/portfolio";
import { addCoreDragDelta, setCoreDragging } from "@/lib/sceneSignals";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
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
      className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-20"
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
        className="group absolute top-24 right-0 bottom-12 z-[5] hidden w-[44%] cursor-grab items-end justify-center pb-8 select-none active:cursor-grabbing lg:flex"
      >
        <span className="font-mono-tech pointer-events-none inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#080d1a]/70 px-3 py-1 text-[11px] tracking-wider text-[#cbd5e1] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-75">
          <Move3d className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
          <span>{locale === "vi" ? "Kéo xoay lõi 3D" : "Drag 3D Core"}</span>
        </span>
      </div>

      <div className="relative z-10 max-w-2xl lg:max-w-[620px]">
        {/* Compact live availability line */}
        <div className="inline-flex flex-wrap items-center gap-2.5 text-xs text-[#cbd5e1]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-medium text-emerald-200/95">
            {hero.statusText}
          </span>
          <span aria-hidden="true" className="text-white/25">
            •
          </span>
          <span className="font-mono-tech tabular-nums text-[11px] text-[#94a3b8]">
            GMT+7 {saigonTime}
          </span>
        </div>

        {/* Oversized Personal Display Name & Role Subtitle */}
        <h1 className="mt-6">
          <span className="font-serif-editorial block text-[2.6rem] font-normal tracking-[-0.025em] text-[#f8fafc] leading-[1.05] sm:text-[3.85rem] lg:text-[4.5rem]">
            {hero.displayName}
          </span>
          <span className="signature-gradient-italic font-serif-editorial mt-2 block text-[1.45rem] font-normal tracking-[-0.015em] leading-[1.2] sm:text-[2.1rem] lg:text-[2.35rem]">
            {hero.roleSubtitle}
          </span>
        </h1>

        {/* Concise 2-line human engineering bio */}
        <ScrollWordReveal
          text={hero.intro}
          offsetStart="start 1.0"
          offsetEnd="start 0.58"
          data-cursor="text"
          className="mt-6 max-w-xl text-[15px] leading-[1.75] text-[#e2e8f0] sm:text-[17px]"
        />

        {/* Clean Action Row */}
        <div className="mt-9 flex flex-wrap items-center gap-3">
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

          <div className="flex items-center gap-1.5 pl-1">
            <a
              href="https://github.com/Duy-D3v"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (Duy-D3v)"
              data-cursor="live"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#cbd5e1] transition-colors hover:border-[#2dd4bf]/45 hover:text-[#f8fafc]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHash("#contact");
              }}
              aria-label={hero.contactCta}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#cbd5e1] transition-colors hover:border-[#fbbf24]/45 hover:text-[#f8fafc]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
