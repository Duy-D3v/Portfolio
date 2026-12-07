"use client";

import { Download, Layers, Volume2, VolumeX } from "lucide-react";
import type { Locale, PortfolioContent } from "@/data/portfolio";
import { microAudio } from "@/lib/microAudio";

interface FloatingNavProps {
  content: PortfolioContent["nav"];
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export function FloatingNav({
  content,
  locale,
  onLocaleChange,
  isMuted,
  onToggleMute,
}: FloatingNavProps) {
  const navLinks = [
    { href: "#projects", label: content.projects },
    { href: "#skills", label: content.skills },
    { href: "#credentials", label: content.credentials },
    { href: "#contact", label: content.contact },
  ];

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="liquid-glass-elevated flex items-center justify-between gap-2 rounded-[22px] px-3 py-2 sm:px-4"
      >
        <a
          href="#top"
          onClick={() => microAudio.playClick()}
          className="flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl px-2 text-[#0f172a] transition-colors hover:bg-white/60"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#2563eb]/10 text-[#1d4ed8]">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-mono-tech truncate text-[11px] font-semibold tracking-tight sm:text-sm">
            {content.domain}
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={() => microAudio.playHover()}
              onClick={() => microAudio.playClick()}
              className="flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-[#334155] transition-colors hover:bg-white/70 hover:text-[#0f172a]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-pressed={!isMuted}
            aria-label={isMuted ? content.soundOff : content.soundOn}
            title={isMuted ? content.soundOff : content.soundOn}
            className="liquid-pill flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl px-2.5 text-[#334155] transition-colors hover:bg-white/90 hover:text-[#0f172a]"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#2563eb]" aria-hidden="true" />
            )}
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="liquid-pill flex min-h-[44px] items-center rounded-xl p-1"
          >
            {(["vi", "en"] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    microAudio.playClick();
                    onLocaleChange(code);
                  }}
                  aria-pressed={active}
                  className={`flex min-h-[34px] min-w-[36px] cursor-pointer items-center justify-center rounded-lg px-2 text-xs font-semibold uppercase tracking-wide transition-all ${
                    active
                      ? "bg-[#0f172a] text-white shadow-sm"
                      : "text-[#475569] hover:text-[#0f172a]"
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
            onClick={() => microAudio.playClick()}
            className="flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1d4ed8] px-3 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(29,78,216,0.48)] transition-all hover:bg-[#1e40af] sm:px-3.5 sm:text-sm"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{content.downloadCv}</span>
            <span className="sm:hidden">CV</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
