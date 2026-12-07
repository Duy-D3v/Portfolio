"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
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

    try {
      await navigator.clipboard.writeText(value);
      window.dispatchEvent(new CustomEvent("portfolio:cursor-copied"));
      setCopiedField(field);
      onNotify(toastMsg);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        window.dispatchEvent(new CustomEvent("portfolio:cursor-copied"));
        setCopiedField(field);
        onNotify(toastMsg);
        window.setTimeout(() => {
          setCopiedField((prev) => (prev === field ? null : prev));
        }, 2000);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <footer
      id="contact"
      data-theme="contact"
      className="relative mx-auto flex w-full max-w-6xl flex-col justify-between px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16"
    >
      <SpotlightCard
        accentColor="rgba(45, 212, 191, 0.38)"
        className="mx-auto w-full max-w-3xl p-7 text-center sm:p-10"
      >
        <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#2dd4bf]">
          {section.eyebrow}
        </p>

        <h2 className="font-serif-editorial mt-3 text-3xl font-normal tracking-[-0.02em] text-[#f8fafc] leading-[1.12] sm:text-5xl">
          <span className="block">{section.headlineLine1}</span>
          <span className="signature-gradient-italic block">
            {section.headlineLine2Italic}
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#e2e8f0] sm:text-base">
          {section.subtitle}
        </p>

        <div className="mt-7 flex justify-center">
          <MagneticButton
            href={section.cvHref}
            download="DangHoangAnhDuy_CV.pdf"
            className="alabaster-cta inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 text-sm font-semibold"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <ScrambleText text={section.cvLabel} />
          </MagneticButton>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
          <button
            type="button"
            data-cursor="copy"
            onClick={() => handleCopy("email", section.email)}
            className="obsidian-pill flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors hover:border-[#2dd4bf]/45 hover:bg-white/[0.07]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#2dd4bf]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] text-[#94a3b8]">
                  {section.emailLabel}
                </span>
                <span className="font-mono-tech block truncate text-xs font-medium text-[#f8fafc]">
                  {section.email}
                </span>
              </div>
            </div>
            <span className="flex shrink-0 items-center gap-1 rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[11px] text-[#e2e8f0]">
              {copiedField === "email" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
                  <span>{section.copiedLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">{section.copyLabel}</span>
                </>
              )}
            </span>
          </button>

          <button
            type="button"
            data-cursor="copy"
            onClick={() => handleCopy("phone", section.phone)}
            className="obsidian-pill flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors hover:border-[#2dd4bf]/45 hover:bg-white/[0.07]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#38bdf8]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] text-[#94a3b8]">
                  {section.phoneLabel}
                </span>
                <span className="font-mono-tech tabular-nums block truncate text-xs font-medium text-[#f8fafc]">
                  {section.phone}
                </span>
              </div>
            </div>
            <span className="flex shrink-0 items-center gap-1 rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[11px] text-[#e2e8f0]">
              {copiedField === "phone" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
                  <span>{section.copiedLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">{section.copyLabel}</span>
                </>
              )}
            </span>
          </button>

          <a
            href={section.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="live"
            className="obsidian-pill flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors hover:border-[#2dd4bf]/45 hover:bg-white/[0.07]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#f8fafc]">
                <GitHubIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] text-[#94a3b8]">
                  {section.githubLabel}
                </span>
                <span className="font-mono-tech block truncate text-xs font-medium text-[#f8fafc]">
                  {section.githubHandle}
                </span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94a3b8]" aria-hidden="true" />
          </a>

          <div className="obsidian-pill flex min-h-[60px] items-center gap-3 rounded-2xl px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#fbbf24]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[11px] text-[#94a3b8]">
                {section.locationLabel}
              </span>
              <span className="block truncate text-xs font-medium text-[#f8fafc]">
                {section.location}
              </span>
            </div>
          </div>
        </div>
      </SpotlightCard>

      <p className="mt-12 text-center text-xs text-[#94a3b8]">
        {section.footerLine}
      </p>
    </footer>
  );
}
