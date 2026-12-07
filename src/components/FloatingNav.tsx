"use client";

import { Download } from "lucide-react";
import type { Locale, PortfolioDictionary } from "@/data/portfolio";

interface FloatingNavProps {
  content: PortfolioDictionary["nav"];
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  onNavigateHash: (hash: string) => void;
}

export function FloatingNav({
  content,
  locale,
  onLocaleChange,
  onNavigateHash,
}: FloatingNavProps) {
  const navLinks = [
    { href: "#projects", label: content.projects },
    { href: "#skills", label: content.skills },
    { href: "#credentials", label: content.credentials },
    { href: "#contact", label: content.contact },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-b from-[#060913] via-[#060913]/85 to-transparent pb-5">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 pt-4 sm:px-6 sm:pt-5"
      >
        {/* Top-left: Clean personal wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHash("#top");
          }}
          className="flex min-h-[44px] items-center rounded-full px-1 text-[#f8fafc] transition-opacity hover:opacity-85"
        >
          <span className="font-serif-editorial text-xl font-semibold tracking-tight sm:text-2xl">
            {content.brand}
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-2 w-2 rounded-full bg-gradient-to-r from-[#2dd4bf] to-[#fbbf24] align-baseline shadow-[0_0_10px_rgba(45,212,191,0.75)]"
            />
          </span>
        </a>

        {/* Center: Obsidian frosted floating pill */}
        <div className="obsidian-pill hidden items-center gap-1 rounded-full px-2 py-1 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHash(item.href);
              }}
              className="flex min-h-[38px] items-center rounded-full px-3.5 text-[13px] font-medium text-[#cbd5e1] transition-colors hover:bg-white/[0.08] hover:text-[#f8fafc]"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Top-right: Compact VI | EN + Tải CV */}
        <div className="flex shrink-0 items-center gap-2">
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

          <a
            href="/DangHoangAnhDuy_CV.pdf"
            download="DangHoangAnhDuy_CV.pdf"
            className="alabaster-cta flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold sm:text-[13px]"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{content.downloadCv}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
