"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, ChevronDown, GraduationCap } from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";
import { TiltCertCard } from "@/components/ui/TiltCertCard";

interface CredentialsActProps {
  section: PortfolioDictionary["credentialsSection"];
}

function MicroGauge({
  value,
  max,
  label,
  strokeHex,
}: {
  value: number;
  max: number;
  label: string;
  strokeHex: string;
}) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(1, Math.max(0, value / max));
  const targetOffset = circumference * (1 - progress);

  return (
    <div className="flex items-center gap-3.5">
      <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center">
        <svg className="h-[68px] w-[68px] -rotate-90" viewBox="0 0 68 68">
          <circle
            cx="34"
            cy="34"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="4.5"
          />
          <motion.circle
            cx="34"
            cy="34"
            r={radius}
            fill="none"
            stroke={strokeHex}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: targetOffset }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span
          style={{ color: strokeHex }}
          className="font-mono-tech tabular-nums absolute text-sm font-bold"
        >
          {value.toFixed(value === 9.5 ? 1 : 2)}
        </span>
      </div>
      <div>
        <p className="font-mono-tech tabular-nums text-[11px] text-[#94a3b8]">
          / {max.toFixed(1)}
        </p>
        <p className="text-xs font-medium text-[#f8fafc]">{label}</p>
      </div>
    </div>
  );
}

export function CredentialsAct({ section }: CredentialsActProps) {
  const { education, competitions, certifications } = section;
  const [expandedComp, setExpandedComp] = useState<string>(competitions[0].name);
  const [hoveredCourse, setHoveredCourse] = useState<string | null>(null);

  return (
    <section
      id="credentials"
      data-theme="credentials"
      className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Swiss-editorial header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-[#fbbf24]">
          {section.indexLabel}
        </p>
        <span className="font-mono-tech text-xs text-[#94a3b8]">
          UIT • 2025–2026
        </span>
      </div>

      {/* 1. Compact High-Signal Education Banner */}
      <div className="border-b border-white/10 py-8 sm:py-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#94a3b8]">
              <span className="inline-flex items-center gap-1.5 font-mono-tech uppercase tracking-wider text-[#38bdf8]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                {section.educationTitle}
              </span>
              <span aria-hidden="true">•</span>
              <span className="font-mono-tech tabular-nums text-[#2dd4bf]">
                {education.period}
              </span>
            </div>

            <h2 className="font-serif-editorial mt-2 text-2xl font-normal text-[#f8fafc] sm:text-3xl">
              {education.university}
            </h2>
            <p className="mt-1 text-sm text-[#cbd5e1] sm:text-[15px]">
              {education.faculty} • {education.major}
            </p>

            {/* Tight inline core CS subjects row */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {education.foundations.map((course) => (
                <button
                  key={course.name}
                  type="button"
                  onMouseEnter={() => setHoveredCourse(course.focus)}
                  onFocus={() => setHoveredCourse(course.focus)}
                  onMouseLeave={() => setHoveredCourse(null)}
                  onBlur={() => setHoveredCourse(null)}
                  onClick={() => setHoveredCourse(course.focus)}
                  className="font-mono-tech min-h-[34px] cursor-pointer rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-[#cbd5e1] transition-colors hover:border-[#38bdf8]/55 hover:text-[#f8fafc]"
                >
                  {course.name}
                </button>
              ))}
            </div>
            {hoveredCourse && (
              <p className="mt-2.5 text-xs text-[#38bdf8]">{hoveredCourse}</p>
            )}
          </div>

          {/* Inline Animated SVG Micro-Gauges */}
          <div className="flex shrink-0 flex-wrap items-center gap-6 sm:gap-8">
            <MicroGauge
              value={parseFloat(education.gpaValue)}
              max={10}
              label={education.gpaLabel}
              strokeHex="#fbbf24"
            />
            <MicroGauge
              value={parseFloat(education.oopValue)}
              max={10}
              label={education.oopLabel}
              strokeHex="#2dd4bf"
            />
          </div>
        </div>
      </div>

      {/* 2. Competitions & Tech Events: Swiss-Editorial Hairline List */}
      <div className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#cbd5e1]">
            {section.competitionsTitle}
          </h3>
          <span className="text-xs text-[#94a3b8]">
            {section.competitionsHint}
          </span>
        </div>

        <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
          {competitions.map((comp) => {
            const isOpen = expandedComp === comp.name;
            return (
              <li key={comp.name}>
                <button
                  type="button"
                  onClick={() => setExpandedComp(isOpen ? "" : comp.name)}
                  aria-expanded={isOpen}
                  className="group w-full cursor-pointer px-2 py-4 text-left transition-colors hover:bg-white/[0.03] sm:px-3"
                >
                  <div className="grid grid-cols-12 items-center gap-2 sm:gap-4">
                    <span className="font-mono-tech tabular-nums col-span-2 text-xs font-medium text-[#2dd4bf] sm:col-span-1">
                      {comp.year}
                    </span>
                    <span className="col-span-9 text-sm font-semibold text-[#f8fafc] transition-colors group-hover:text-[#fbbf24] sm:col-span-5 sm:text-base">
                      {comp.name}
                    </span>
                    <span className="font-mono-tech col-span-10 col-start-3 text-xs text-[#94a3b8] sm:col-span-5 sm:col-start-auto sm:text-right">
                      {comp.focus}
                    </span>
                    <span className="col-span-1 col-start-12 row-start-1 flex justify-end sm:row-start-auto">
                      <ChevronDown
                        className={`h-4 w-4 text-[#94a3b8] transition-transform ${
                          isOpen ? "rotate-180 text-[#fbbf24]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  {isOpen && (
                    <div className="mt-3 grid grid-cols-12">
                      <p className="col-span-12 text-xs leading-relaxed text-[#cbd5e1] sm:col-span-11 sm:col-start-2 sm:text-sm">
                        {comp.role}{" "}
                        <span className="text-[#fbbf24]">— {comp.outcome}</span>
                      </p>
                    </div>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* 3. Certifications: Compact 2x2 Tilt Badges */}
      <div className="mt-14">
        <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#cbd5e1]">
          {section.certificationsTitle}
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {certifications.map((cert) => (
            <TiltCertCard
              key={cert.title}
              accentHex={cert.accentHex}
              className="p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <BadgeCheck
                    style={{ color: cert.accentHex }}
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="truncate text-sm font-medium text-[#f8fafc] sm:text-[15px]">
                    {cert.title}
                  </p>
                </div>

                <div className="font-mono-tech flex shrink-0 items-center gap-2 text-xs">
                  <span className="text-[#94a3b8]">{cert.issuer}</span>
                  <span aria-hidden="true" className="text-white/20">
                    •
                  </span>
                  <span
                    style={{ color: cert.accentHex }}
                    className="tabular-nums font-semibold"
                  >
                    {cert.date}
                  </span>
                </div>
              </div>
            </TiltCertCard>
          ))}
        </div>
      </div>
    </section>
  );
}
