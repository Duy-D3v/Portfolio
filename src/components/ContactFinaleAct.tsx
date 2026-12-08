"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Phone } from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrambleText } from "@/components/ui/ScrambleText";

interface ContactFinaleActProps {
  section: PortfolioDictionary["contactFinale"];
  onNotify: (message: string) => void;
}

export function ContactFinaleAct({ section, onNotify }: ContactFinaleActProps) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (field: "email" | "phone", value: string) => {
    const toastMsg =
      field === "email" ? section.toastEmailCopied : section.toastPhoneCopied;

    const triggerSuccess = () => {
      window.dispatchEvent(new CustomEvent("portfolio:cursor-copied"));
      setCopiedField(field);
      onNotify(toastMsg);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    };

    try {
      await navigator.clipboard.writeText(value);
      triggerSuccess();
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        triggerSuccess();
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <footer
      id="contact"
      data-theme="contact"
      className="relative mx-auto w-full max-w-6xl px-4 pt-20 pb-10 sm:px-6 sm:pt-28 sm:pb-14"
    >
      {/* Swiss-editorial header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-[#2dd4bf]">
          {section.indexLabel}
        </p>
        <span className="font-mono-tech text-xs text-[#94a3b8]">
          {section.location}
        </span>
      </div>

      {/* Oversized Editorial Invitation */}
      <div className="pt-12 sm:pt-16">
        <h2 className="font-serif-editorial max-w-4xl text-4xl font-normal tracking-[-0.025em] text-[#f8fafc] leading-[1.08] sm:text-5xl lg:text-[4rem]">
          <span>{section.headlineLine1} </span>
          <span className="signature-gradient-italic">
            {section.headlineLine2Italic}
          </span>
        </h2>

        <p
          data-cursor="text"
          className="mt-5 max-w-xl text-[15px] leading-[1.74] text-[#cbd5e1] sm:text-base"
        >
          {section.subtitle}
        </p>

        {/* Oversized Direct Clickable Email */}
        <div className="mt-10">
          <button
            type="button"
            data-cursor="copy"
            onClick={() => handleCopy("email", section.email)}
            className="group inline-flex min-h-[52px] max-w-full cursor-pointer items-center gap-3 text-left transition-colors"
          >
            <span className="font-serif-editorial break-all border-b border-white/25 pb-1 text-2xl font-normal tracking-tight text-[#f8fafc] transition-colors group-hover:border-[#2dd4bf] group-hover:text-[#2dd4bf] sm:text-3xl lg:text-4xl">
              {section.email}
            </span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#cbd5e1] transition-colors group-hover:border-[#2dd4bf]/60 group-hover:text-[#2dd4bf]">
              {copiedField === "email" ? (
                <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
          </button>
        </div>

        {/* Action Strip: Prominent Download CV CTA + Quick Phone Copy */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <MagneticButton
            href={section.cvHref}
            download="DangHoangAnhDuy_CV.pdf"
            className="alabaster-cta inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 text-sm font-semibold"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <ScrambleText text={section.cvLabel} />
          </MagneticButton>

          <button
            type="button"
            data-cursor="copy"
            onClick={() => handleCopy("phone", section.phone)}
            className="obsidian-pill font-mono-tech tabular-nums inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-5 text-xs font-medium text-[#e2e8f0] transition-colors hover:border-[#2dd4bf]/45 hover:text-[#f8fafc] sm:text-sm"
          >
            {copiedField === "phone" ? (
              <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            ) : (
              <Phone className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
            )}
            <span>{section.phone}</span>
          </button>
        </div>
      </div>

      {/* Clean 1-Row Editorial Footer Bar */}
      <div className="mt-20 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs text-[#94a3b8]">
        <span>{section.footerLine}</span>

        <div className="font-mono-tech flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={section.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="live"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-[#cbd5e1] transition-colors hover:text-[#f8fafc]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>{section.githubLabel}</span>
          </a>

          <span aria-hidden="true" className="text-white/20">
            •
          </span>

          <span className="tabular-nums text-[#cbd5e1]">{section.phone}</span>

          <span aria-hidden="true" className="text-white/20">
            •
          </span>

          <span>{section.location}</span>

          <span aria-hidden="true" className="text-white/20">
            •
          </span>

          <a
            href={section.studioUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="live"
            className="inline-flex min-h-[36px] items-center gap-1 text-[#2dd4bf] transition-colors hover:text-[#f8fafc]"
          >
            <span>{section.studioHost}</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
