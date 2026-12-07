"use client";

import { Award, BadgeCheck, GraduationCap, Trophy } from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";
import { audioEngine } from "@/lib/audio";

interface CredentialsActProps {
  section: PortfolioDictionary["credentialsSection"];
}

export function CredentialsAct({ section }: CredentialsActProps) {
  const { education, competitions, certifications } = section;

  return (
    <section
      id="credentials"
      className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#f8b07e]">
          {section.eyebrow}
        </p>
        <h2 className="font-serif-editorial mt-3 text-3xl font-normal tracking-[-0.02em] text-[#f5f4f0] leading-[1.12] sm:text-5xl">
          <span className="block">{section.titleLine1}</span>
          <span className="editorial-gradient-italic block">
            {section.titleLine2Italic}
          </span>
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#94a3b8] sm:text-base">
          {section.subtitle}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Education */}
        <div
          onMouseEnter={() => audioEngine.playHover()}
          className="twilight-glass twilight-glass-hover flex flex-col justify-between p-6 sm:p-7 lg:col-span-7"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-[#9eb4ff]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-serif-editorial text-xl font-medium text-[#f5f4f0] sm:text-2xl">
                  {section.educationTitle}
                </h3>
              </div>
              <span className="font-mono-tech tabular-nums rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#f8b07e]">
                {education.period}
              </span>
            </div>

            <div className="mt-5">
              <p className="font-serif-editorial text-lg font-medium leading-snug text-[#f5f4f0] sm:text-xl">
                {education.university}
              </p>
              <p className="mt-1 text-sm text-[#cbd5e1]">
                {education.faculty} • {education.major}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#090d1a]/55 p-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#94a3b8]">
                  {education.gpaLabel}
                </span>
                <p className="font-mono-tech tabular-nums mt-1 text-2xl font-semibold text-[#f8b07e]">
                  {education.gpaValue}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#090d1a]/55 p-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#94a3b8]">
                  {education.highlightLabel}
                </span>
                <p className="mt-1 text-sm font-medium text-[#f5f4f0]">
                  {education.highlightValue}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-white/8 pt-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#94a3b8]">
              {education.foundationsLabel}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {education.foundations.map((course) => (
                <span
                  key={course}
                  className="font-mono-tech rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#cbd5e1]"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Competitions & Events */}
        <div
          onMouseEnter={() => audioEngine.playHover()}
          className="twilight-glass twilight-glass-hover p-6 sm:p-7 lg:col-span-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-[#f8b07e]">
              <Trophy className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-serif-editorial text-xl font-medium text-[#f5f4f0] sm:text-2xl">
              {section.competitionsTitle}
            </h3>
          </div>

          <ul className="mt-5 space-y-2.5">
            {competitions.map((comp) => (
              <li
                key={comp.name}
                className="flex items-start justify-between gap-3 rounded-2xl border border-white/8 bg-[#090d1a]/50 px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#f5f4f0]">
                    {comp.name}
                  </p>
                  <p className="text-xs text-[#94a3b8]">{comp.focus}</p>
                </div>
                <span className="font-mono-tech tabular-nums shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#9eb4ff]">
                  {comp.year}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Certifications */}
        <div className="twilight-glass p-6 sm:p-7 lg:col-span-12">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-[#9eb4ff]">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-serif-editorial text-xl font-medium text-[#f5f4f0] sm:text-2xl">
              {section.certificationsTitle}
            </h3>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#090d1a]/55 p-4"
              >
                <div className="flex items-start gap-2">
                  <BadgeCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#f8b07e]"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium leading-snug text-[#f5f4f0]">
                    {cert.title}
                  </p>
                </div>
                <div className="font-mono-tech mt-3 flex items-center justify-between gap-2 border-t border-white/8 pt-2.5 text-xs text-[#94a3b8]">
                  <span>{cert.issuer}</span>
                  <span className="tabular-nums text-[#9eb4ff]">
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
