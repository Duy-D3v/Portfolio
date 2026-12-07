"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";
import { audioEngine } from "@/lib/audio";

interface HeroActProps {
  hero: PortfolioDictionary["hero"];
  onNavigateHash: (hash: string) => void;
}

export function HeroAct({ hero, onNavigateHash }: HeroActProps) {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-6xl flex-col justify-between px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16"
    >
      <div className="my-auto max-w-xl lg:max-w-[560px]">
        {/* Dual-tone dot tracked mono eyebrow */}
        <div className="inline-flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[#f8b07e] to-[#6f8cff] shadow-[0_0_12px_rgba(248,176,126,0.75)]"
          />
          <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#cbd5e1] sm:text-xs">
            {hero.eyebrow}
          </span>
        </div>

        {/* Giant editorial serif headline */}
        <h1 className="font-serif-editorial mt-5 text-[2.65rem] font-normal tracking-[-0.02em] text-[#f5f4f0] leading-[1.08] sm:text-[3.75rem] lg:text-[4.35rem]">
          <span className="block">{hero.headlineLine1}</span>
          <span className="editorial-gradient-italic mt-1 block">
            {hero.headlineLine2Italic}
          </span>
        </h1>

        <p className="mt-6 max-w-lg rounded-2xl bg-[#090d1a]/35 p-3 text-[15px] leading-[1.72] text-[#e2e8f0] backdrop-blur-[6px] sm:bg-transparent sm:p-0 sm:text-base sm:text-[#cbd5e1] sm:backdrop-blur-none">
          {hero.intro}
        </p>

        {/* Dual editorial CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <a
            href="#projects"
            onMouseEnter={() => audioEngine.playHover()}
            onClick={(e) => {
              e.preventDefault();
              audioEngine.playClick();
              onNavigateHash("#projects");
            }}
            className="ivory-cta flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-semibold"
          >
            <span>{hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#concierge"
            onMouseEnter={() => audioEngine.playHover()}
            onClick={(e) => {
              e.preventDefault();
              audioEngine.playClick();
              onNavigateHash("#concierge");
            }}
            className="twilight-pill flex min-h-[48px] items-center gap-2 rounded-full px-5 text-sm font-medium text-[#f5f4f0] transition-colors hover:border-white/25 hover:bg-white/[0.09]"
          >
            <Sparkles className="h-4 w-4 text-[#f8b07e]" aria-hidden="true" />
            <span>{hero.secondaryCta}</span>
          </a>
        </div>
      </div>

      {/* Bottom 3-dot credential strip */}
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <div aria-hidden="true" className="flex items-center -space-x-1">
          <span className="h-4 w-4 rounded-full border border-[#090d1a] bg-[#f8b07e]" />
          <span className="h-4 w-4 rounded-full border border-[#090d1a] bg-[#8ea8ff]" />
          <span className="h-4 w-4 rounded-full border border-[#090d1a] bg-[#f5f4f0]" />
        </div>
        <p className="font-mono-tech text-xs tracking-wide text-[#94a3b8]">
          {hero.credentialStrip}
        </p>
      </div>
    </section>
  );
}
