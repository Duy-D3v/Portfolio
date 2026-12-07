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
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import type { PortfolioContent } from "@/data/portfolio";
import { microAudio } from "@/lib/microAudio";

interface ContactDockProps {
  section: PortfolioContent["contactSection"];
  footer: PortfolioContent["footer"];
}

export function ContactDock({ section, footer }: ContactDockProps) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (field: "email" | "phone", value: string) => {
    microAudio.playClick();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopiedField(field);
        window.setTimeout(() => {
          setCopiedField((prev) => (prev === field ? null : prev));
        }, 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <footer
      id="contact"
      className="mx-auto w-full max-w-6xl px-3 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16"
    >
      <div className="liquid-glass-elevated p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
              {section.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#334155] sm:text-base">
              {section.subtitle}
            </p>
          </div>

          <a
            href={section.cvHref}
            download="DangHoangAnhDuy_CV.pdf"
            onClick={() => microAudio.playClick()}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#1d4ed8] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(29,78,216,0.45)] transition-colors hover:bg-[#1e40af]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{section.cvLabel}</span>
          </a>
        </div>

        <div
          className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2"
          aria-live="polite"
        >
          {/* Copy Email Pill */}
          <button
            type="button"
            onClick={() => handleCopy("email", section.email)}
            onMouseEnter={() => microAudio.playHover()}
            className="liquid-pill flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-all hover:bg-white"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2563eb]/10 text-[#1d4ed8]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] font-medium text-[#475569]">
                  {section.emailLabel}
                </span>
                <span className="font-mono-tech block truncate text-xs font-semibold text-[#0f172a]">
                  {section.email}
                </span>
              </div>
            </div>
            <span className="flex shrink-0 items-center gap-1 rounded-lg bg-[#0f172a]/5 px-2 py-1 text-[11px] font-semibold text-[#1e3a8a]">
              {copiedField === "email" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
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

          {/* Copy Phone Pill */}
          <button
            type="button"
            onClick={() => handleCopy("phone", section.phone)}
            onMouseEnter={() => microAudio.playHover()}
            className="liquid-pill flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-all hover:bg-white"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0284c7]/10 text-[#0284c7]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] font-medium text-[#475569]">
                  {section.phoneLabel}
                </span>
                <span className="font-mono-tech tabular-nums block truncate text-xs font-semibold text-[#0f172a]">
                  {section.phone}
                </span>
              </div>
            </div>
            <span className="flex shrink-0 items-center gap-1 rounded-lg bg-[#0f172a]/5 px-2 py-1 text-[11px] font-semibold text-[#1e3a8a]">
              {copiedField === "phone" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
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

          {/* GitHub Pill */}
          <a
            href={section.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => microAudio.playClick()}
            onMouseEnter={() => microAudio.playHover()}
            className="liquid-pill flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-all hover:bg-white"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0f172a]/8 text-[#0f172a]">
                <GitHubIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] font-medium text-[#475569]">
                  {section.githubLabel}
                </span>
                <span className="font-mono-tech block truncate text-xs font-semibold text-[#0f172a]">
                  {section.githubHandle}
                </span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#475569]" aria-hidden="true" />
          </a>

          {/* Location Pill */}
          <div className="liquid-pill flex min-h-[60px] items-center gap-3 rounded-2xl px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#9a6418]/10 text-[#9a6418]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[11px] font-medium text-[#475569]">
                {section.locationLabel}
              </span>
              <span className="block truncate text-xs font-semibold text-[#0f172a]">
                {section.location}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-2 border-t border-slate-900/8 pt-5 text-xs text-[#475569] sm:flex-row sm:items-center">
          <span className="font-medium text-[#334155]">{footer.tagline}</span>
          <span className="font-mono-tech">https://portfolio.duydev.cloud</span>
        </div>
      </div>
    </footer>
  );
}
