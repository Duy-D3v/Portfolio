"use client";

import { Download, Volume2, VolumeX } from "lucide-react";
import type { Locale, PortfolioDictionary } from "@/data/portfolio";
import { audioEngine } from "@/lib/audio";

interface FloatingNavProps {
  content: PortfolioDictionary["nav"];
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onNavigateHash: (hash: string) => void;
}

export function FloatingNav({
  content,
  locale,
  onLocaleChange,
  isMuted,
  onToggleMute,
  onNavigateHash,
}: FloatingNavProps) {
  const navLinks = [
    { href: "#projects", label: content.projects },
    { href: "#skills", label: content.skills },
    { href: "#credentials", label: content.credentials },
    { href: "#contact", label: content.contact },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-b from-[#090d1a]/85 via-[#090d1a]/45 to-transparent pb-3">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 pt-4 sm:px-6 sm:pt-5"
      >
        {/* Left: Dual-dot glowing brand mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            audioEngine.playClick();
            onNavigateHash("#top");
          }}
          className="flex min-h-[44px] min-w-0 items-center gap-2 rounded-full px-1 text-[#f5f4f0] transition-opacity hover:opacity-90 sm:gap-2.5 sm:px-2"
        >
          <span
            aria-hidden="true"
            className="relative flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#f8b07e] via-[#d7a9d4] to-[#6f8cff] shadow-[0_0_16px_rgba(248,176,126,0.55)] sm:h-4 sm:w-4"
          >
            <span className="h-3 w-[1px] bg-[#090d1a]/35 sm:h-3.5" />
          </span>
          <span className="font-mono-tech truncate text-[10.5px] font-medium tracking-tight text-[#f5f4f0] sm:text-sm">
            {content.domain}
          </span>
        </a>

        {/* Center: Dark frosted floating pill */}
        <div className="twilight-pill hidden items-center gap-1 rounded-full px-2 py-1 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={() => audioEngine.playHover()}
              onClick={(e) => {
                e.preventDefault();
                audioEngine.playClick();
                onNavigateHash(item.href);
              }}
              className="flex min-h-[38px] items-center rounded-full px-3.5 text-[13px] font-medium text-[#cbd5e1] transition-colors hover:bg-white/[0.08] hover:text-[#f5f4f0]"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right: Sound, VI/EN, Ivory CV CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-pressed={!isMuted}
            aria-label={isMuted ? content.soundOff : content.soundOn}
            title={isMuted ? content.soundOff : content.soundOn}
            className="twilight-pill flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full text-[#cbd5e1] transition-colors hover:border-white/20 hover:text-[#f5f4f0]"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#f8b07e]" aria-hidden="true" />
            )}
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="twilight-pill flex min-h-[44px] items-center rounded-full p-1"
          >
            {(["vi", "en"] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onLocaleChange(code);
                  }}
                  aria-pressed={active}
                  className={`flex min-h-[34px] min-w-[34px] cursor-pointer items-center justify-center rounded-full px-2 text-[11px] font-semibold uppercase tracking-wider transition-all ${
                    active
                      ? "bg-[#f5f4f0] text-[#090d1a]"
                      : "text-[#94a3b8] hover:text-[#f5f4f0]"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <a
            href="/DangHoangAnhDuy_CV.pdf"
            download="DangHoangAnhDuy_CV.pdf"
            onClick={() => audioEngine.playClick()}
            className="ivory-cta flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold sm:px-4 sm:text-[13px]"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{content.downloadCv}</span>
            <span className="sm:hidden">CV</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
