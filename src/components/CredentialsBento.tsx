"use client";

import { Award, BadgeCheck, GraduationCap, Trophy } from "lucide-react";
import type { PortfolioContent } from "@/data/portfolio";
import { microAudio } from "@/lib/microAudio";

interface CredentialsBentoProps {
  section: PortfolioContent["credentialsSection"];
}

export function CredentialsBento({ section }: CredentialsBentoProps) {
  const { education, competitions, certifications } = section;

  return (
    <section
      id="credentials"
      className="mx-auto w-full max-w-6xl px-3 py-8 sm:px-6 sm:py-12"
    >
      <div className="mb-6 max-w-2xl">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
          {section.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#334155] sm:text-base">
          {section.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Education */}
        <div
          onMouseEnter={() => microAudio.playHover()}
          className="liquid-glass liquid-glass-interactive flex flex-col justify-between p-6 sm:p-7 lg:col-span-7"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#2563eb]/10 text-[#1d4ed8]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold text-[#0f172a] sm:text-xl">
                  {section.educationTitle}
                </h3>
              </div>
              <span className="font-mono-tech tabular-nums rounded-full bg-white/75 px-3 py-1 text-xs font-semibold text-[#1e3a8a]">
                {education.period}
              </span>
            </div>

            <div className="mt-5">
              <p className="font-display text-base font-bold leading-snug text-[#0f172a] sm:text-lg">
                {education.university}
              </p>
              <p className="mt-1 text-sm font-medium text-[#334155]">
                {education.faculty} • {education.major}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/85 bg-white/65 p-3.5">
                <span className="text-xs font-medium text-[#475569]">
                  {education.gpaLabel}
                </span>
                <p className="font-mono-tech tabular-nums mt-1 text-xl font-bold text-[#1d4ed8]">
                  {education.gpaValue}
                </p>
              </div>
              <div className="rounded-2xl border border-white/85 bg-white/65 p-3.5">
                <span className="text-xs font-medium text-[#475569]">
                  {education.highlightLabel}
                </span>
                <p className="mt-1 text-sm font-semibold text-[#0f172a]">
                  {education.highlightValue}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-slate-900/8 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              {education.foundationsLabel}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {education.foundations.map((course) => (
                <span
                  key={course}
                  className="font-mono-tech rounded-xl border border-white/85 bg-white/70 px-2.5 py-1 text-xs font-medium text-[#0f172a]"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Competitions & Events */}
        <div
          onMouseEnter={() => microAudio.playHover()}
          className="liquid-glass liquid-glass-interactive p-6 sm:p-7 lg:col-span-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#9a6418]/10 text-[#9a6418]">
              <Trophy className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg font-bold text-[#0f172a] sm:text-xl">
              {section.competitionsTitle}
            </h3>
          </div>

          <ul className="mt-5 space-y-2.5">
            {competitions.map((comp) => (
              <li
                key={comp.name}
                className="flex items-start justify-between gap-3 rounded-2xl border border-white/75 bg-white/55 px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0f172a]">
                    {comp.name}
                  </p>
                  <p className="text-xs text-[#475569]">{comp.focus}</p>
                </div>
                <span className="font-mono-tech tabular-nums shrink-0 rounded-lg bg-white/80 px-2 py-0.5 text-xs font-medium text-[#1e3a8a]">
                  {comp.year}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Certifications */}
        <div className="liquid-glass p-6 sm:p-7 lg:col-span-12">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#0284c7]/10 text-[#0284c7]">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg font-bold text-[#0f172a] sm:text-xl">
              {section.certificationsTitle}
            </h3>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col justify-between rounded-2xl border border-white/80 bg-white/60 p-4"
              >
                <div className="flex items-start gap-2">
                  <BadgeCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb]"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold leading-snug text-[#0f172a]">
                    {cert.title}
                  </p>
                </div>
                <div className="font-mono-tech mt-3 flex items-center justify-between gap-2 border-t border-slate-900/6 pt-2.5 text-xs text-[#475569]">
                  <span>{cert.issuer}</span>
                  <span className="tabular-nums font-semibold text-[#1e3a8a]">
                    {cert.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
