"use client";

import { ArrowRight, Mail } from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";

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

        <p className="mt-6 max-w-lg text-[15px] leading-[1.74] text-[#e2e8f0] sm:text-base">
          {hero.intro}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHash("#projects");
            }}
            className="alabaster-cta flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-semibold"
          >
            <span>{hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHash("#contact");
            }}
            className="obsidian-pill flex min-h-[48px] items-center gap-2 rounded-full px-5 text-sm font-medium text-[#f8fafc] transition-colors hover:border-[#2dd4bf]/40 hover:bg-white/[0.08]"
          >
            <Mail className="h-4 w-4 text-[#2dd4bf]" aria-hidden="true" />
            <span>{hero.secondaryCta}</span>
          </a>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <div aria-hidden="true" className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#2dd4bf]" />
          <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
          <span className="h-2 w-2 rounded-full bg-[#fbbf24]" />
        </div>
        <p className="font-mono-tech text-xs tracking-wide text-[#94a3b8]">
          {hero.credentialStrip}
        </p>
      </div>
    </section>
  );
}
