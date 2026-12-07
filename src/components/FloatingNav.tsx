"use client";

import type { PortfolioDictionary } from "@/data/portfolio";

interface FloatingNavProps {
  content: PortfolioDictionary["nav"];
  onNavigateHash: (hash: string) => void;
}

export function FloatingNav({ content, onNavigateHash }: FloatingNavProps) {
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
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-5"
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

        <div className="obsidian-pill flex items-center gap-0.5 rounded-full px-1.5 py-1 sm:gap-1 sm:px-2">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHash(item.href);
              }}
              className="flex min-h-[38px] items-center whitespace-nowrap rounded-full px-2 text-[11px] font-medium text-[#cbd5e1] transition-colors hover:bg-white/[0.08] hover:text-[#f8fafc] sm:px-3.5 sm:text-[13px]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
