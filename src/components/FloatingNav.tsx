"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, Search } from "lucide-react";
import type {
  Locale,
  PortfolioDictionary,
  SectionThemeKey,
} from "@/data/portfolio";
import { useIsApplePlatform } from "@/lib/useMediaQuery";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrambleText } from "@/components/ui/ScrambleText";

interface FloatingNavProps {
  content: PortfolioDictionary["nav"];
  locale: Locale;
  activeTheme: SectionThemeKey;
  onLocaleChange: (next: Locale) => void;
  onNavigateHash: (hash: string) => void;
  onOpenPalette: () => void;
}

const PROGRESS_BAR_GRADIENTS: Record<SectionThemeKey, string> = {
  hero: "linear-gradient(90deg, #2dd4bf 0%, #fbbf24 100%)",
  about: "linear-gradient(90deg, #2dd4bf 0%, #38bdf8 100%)",
  merchant: "linear-gradient(90deg, #f59e0b 0%, #34d399 100%)",
  studio: "linear-gradient(90deg, #38bdf8 0%, #60a5fa 100%)",
  dandan: "linear-gradient(90deg, #a78bfa 0%, #f472b6 100%)",
  skills: "linear-gradient(90deg, #2dd4bf 0%, #38bdf8 100%)",
  credentials: "linear-gradient(90deg, #fbbf24 0%, #60a5fa 100%)",
  contact: "linear-gradient(90deg, #2dd4bf 0%, #fbbf24 100%)",
};

export function FloatingNav({
  content,
  locale,
  activeTheme,
  onLocaleChange,
  onNavigateHash,
  onOpenPalette,
}: FloatingNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const isApple = useIsApplePlatform();

  useEffect(() => {
    const syncHeader = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (progressBarRef.current) {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const ratio = Math.min(1, Math.max(0, y / maxScroll));
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    return () => window.removeEventListener("scroll", syncHeader);
  }, []);

  const navLinks = [
    { href: "#about", label: content.about, match: ["about"] },
    { href: "#projects", label: content.projects, match: ["merchant", "studio", "dandan"] },
    { href: "#skills", label: content.skills, match: ["skills"] },
    { href: "#credentials", label: content.credentials, match: ["credentials"] },
    { href: "#contact", label: content.contact, match: ["contact"] },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#060913]/82 shadow-[0_12px_32px_-12px_rgba(2,6,16,0.85)] backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-[#060913]/90 via-[#060913]/50 to-transparent"
      }`}
    >
      {/* Scroll-progress glowing hairline */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        style={{
          background: PROGRESS_BAR_GRADIENTS[activeTheme],
          transform: "scaleX(0)",
          transformOrigin: "left center",
        }}
        className="h-[2px] w-full transition-[background] duration-500"
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHash("#top");
          }}
          className="flex min-h-[44px] shrink-0 items-center rounded-full px-1 text-[#f8fafc] transition-opacity hover:opacity-85"
        >
          <span className="font-serif-editorial text-xl font-semibold tracking-tight sm:text-2xl">
            {content.brand}
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-2 w-2 rounded-full bg-gradient-to-r from-[#2dd4bf] to-[#fbbf24] align-baseline shadow-[0_0_10px_rgba(45,212,191,0.75)]"
            />
          </span>
        </a>

        <div className="obsidian-pill hidden items-center gap-1 rounded-full px-2 py-1 md:flex">
          {navLinks.map((item) => {
            const isActive = item.match.includes(activeTheme);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHash(item.href);
                }}
                className={`font-mono-tech relative flex min-h-[38px] items-center rounded-full px-3.5 text-[12px] font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-[#f8fafc]"
                    : "text-[#cbd5e1] hover:text-[#f8fafc]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-white/14 bg-white/[0.11] shadow-[0_0_16px_rgba(45,212,191,0.14)]"
                  />
                )}
                <ScrambleText text={item.label} className="relative z-10" />
              </a>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label={
              locale === "vi" ? "Mở bảng lệnh nhanh" : "Open command palette"
            }
            data-testid="nav-palette-trigger"
            className="obsidian-pill flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-[#2dd4bf]/45 hover:text-[#f8fafc] sm:px-3"
          >
            <Search className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
            <kbd className="font-mono-tech hidden text-[11px] font-semibold tracking-wider text-[#e2e8f0] sm:inline">
              {isApple ? "⌘K" : "Ctrl K"}
            </kbd>
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="obsidian-pill flex min-h-[44px] items-center rounded-full p-1 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => onLocaleChange("vi")}
              aria-pressed={locale === "vi"}
              className={`flex min-h-[34px] min-w-[34px] cursor-pointer items-center justify-center rounded-full px-2.5 tracking-wider transition-all ${
                locale === "vi"
                  ? "bg-[#f8fafc] text-[#060913]"
                  : "text-[#94a3b8] hover:text-[#f8fafc]"
              }`}
            >
              VI
            </button>
            <span aria-hidden="true" className="px-0.5 text-white/20">
              |
            </span>
            <button
              type="button"
              onClick={() => onLocaleChange("en")}
              aria-pressed={locale === "en"}
              className={`flex min-h-[34px] min-w-[34px] cursor-pointer items-center justify-center rounded-full px-2.5 tracking-wider transition-all ${
                locale === "en"
                  ? "bg-[#f8fafc] text-[#060913]"
                  : "text-[#94a3b8] hover:text-[#f8fafc]"
              }`}
            >
              EN
            </button>
          </div>

          <MagneticButton
            href="/DangHoangAnhDuy_CV.pdf"
            download="DangHoangAnhDuy_CV.pdf"
            className="alabaster-cta flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold sm:px-4 sm:text-[13px]"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <ScrambleText text={content.downloadCv} />
          </MagneticButton>
        </div>
      </nav>
    </header>
  );
}
