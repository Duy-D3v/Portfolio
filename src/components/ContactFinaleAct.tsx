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
import { audioEngine } from "@/lib/audio";
import { GitHubIcon } from "@/components/icons/GitHubIcon";

interface ContactFinaleActProps {
  section: PortfolioDictionary["contactFinale"];
}

export function ContactFinaleAct({ section }: ContactFinaleActProps) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (field: "email" | "phone", value: string) => {
    audioEngine.playClick();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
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
        setCopiedField(field);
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
      className="relative mx-auto flex min-h-[78svh] w-full max-w-6xl flex-col justify-between px-4 pt-20 pb-12 sm:px-6 sm:pt-28 sm:pb-16"
    >
      <div className="twilight-glass mx-auto w-full max-w-3xl p-7 text-center sm:p-10">
        <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#f8b07e]">
          {section.eyebrow}
        </p>

        <h2 className="font-serif-editorial mt-3 text-3xl font-normal tracking-[-0.02em] text-[#f5f4f0] leading-[1.12] sm:text-5xl">
          <span className="block">{section.headlineLine1}</span>
          <span className="editorial-gradient-italic block">
            {section.headlineLine2Italic}
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
          {section.subtitle}
        </p>

        <div className="mt-7 flex justify-center">
          <a
            href={section.cvHref}
            download="DangHoangAnhDuy_CV.pdf"
            onClick={() => audioEngine.playClick()}
            className="ivory-cta inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 text-sm font-semibold"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{section.cvLabel}</span>
          </a>
        </div>

        {/* One-click copy & direct link pills */}
        <div
          className="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-2"
          aria-live="polite"
        >
          <button
            type="button"
            onClick={() => handleCopy("email", section.email)}
            onMouseEnter={() => audioEngine.playHover()}
            className="twilight-pill flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#f8b07e]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] text-[#94a3b8]">
                  {section.emailLabel}
                </span>
                <span className="font-mono-tech block truncate text-xs font-medium text-[#f5f4f0]">
                  {section.email}
                </span>
              </div>
            </div>
            <span className="flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] text-[#cbd5e1]">
              {copiedField === "email" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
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
            onClick={() => handleCopy("phone", section.phone)}
            onMouseEnter={() => audioEngine.playHover()}
            className="twilight-pill flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#9eb4ff]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] text-[#94a3b8]">
                  {section.phoneLabel}
                </span>
                <span className="font-mono-tech tabular-nums block truncate text-xs font-medium text-[#f5f4f0]">
                  {section.phone}
                </span>
              </div>
            </div>
            <span className="flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] text-[#cbd5e1]">
              {copiedField === "phone" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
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
            onClick={() => audioEngine.playClick()}
            onMouseEnter={() => audioEngine.playHover()}
            className="twilight-pill flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#f5f4f0]">
                <GitHubIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] text-[#94a3b8]">
                  {section.githubLabel}
                </span>
                <span className="font-mono-tech block truncate text-xs font-medium text-[#f5f4f0]">
                  {section.githubHandle}
                </span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94a3b8]" aria-hidden="true" />
          </a>

          <div className="twilight-pill flex min-h-[60px] items-center gap-3 rounded-2xl px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#f8b07e]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[11px] text-[#94a3b8]">
                {section.locationLabel}
              </span>
              <span className="block truncate text-xs font-medium text-[#f5f4f0]">
                {section.location}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/8 pt-5 text-xs text-[#94a3b8] sm:flex-row">
        <span>{section.footerLine}</span>
        <span className="font-mono-tech">https://portfolio.duydev.cloud</span>
      </div>
    </footer>
  );
}
