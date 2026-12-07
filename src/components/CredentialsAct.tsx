"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Award,
  BadgeCheck,
  ChevronDown,
  GraduationCap,
  Trophy,
} from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TiltCertCard } from "@/components/ui/TiltCertCard";

interface CredentialsActProps {
  section: PortfolioDictionary["credentialsSection"];
}

function RadialGauge({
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
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(1, Math.max(0, value / max));
  const targetOffset = circumference * (1 - progress);

  return (
    <div className="flex flex-col items-center rounded-2xl border border-white/12 bg-[#060913]/75 p-4 text-center">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="6"
          />
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke={strokeHex}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: targetOffset }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            style={{ color: strokeHex }}
            className="font-mono-tech tabular-nums text-lg font-bold"
          >
            {value.toFixed(value === 9.5 ? 1 : 2)}
          </span>
          <span className="font-mono-tech text-[10px] text-[#94a3b8]">
            / {max.toFixed(1)}
          </span>
        </div>
      </div>
      <span className="mt-2 text-xs font-medium text-[#e2e8f0]">{label}</span>
    </div>
  );
}

export function CredentialsAct({ section }: CredentialsActProps) {
  const { education, competitions, certifications } = section;
  const [expandedComp, setExpandedComp] = useState<string>(competitions[0].name);
  const [hoveredCourse, setHoveredCourse] = useState<string | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 35%"],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  return (
    <section
      id="credentials"
      data-theme="credentials"
      className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#fbbf24]">
          {section.eyebrow}
        </p>
        <h2 className="font-serif-editorial mt-3 text-3xl font-normal tracking-[-0.02em] text-[#f8fafc] leading-[1.12] sm:text-5xl">
          <span className="block">{section.titleLine1}</span>
          <span className="signature-gradient-italic block">
            {section.titleLine2Italic}
          </span>
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-[#cbd5e1] sm:text-base">
          {section.subtitle}
        </p>
      </div>

      {/* 1. Education: Asymmetric Metric Bento with Animated Radial Gauges */}
      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        <SpotlightCard
          accentColor="rgba(251, 191, 36, 0.36)"
          className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-7"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.06] text-[#38bdf8]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-serif-editorial text-xl font-medium text-[#f8fafc] sm:text-2xl">
                  {section.educationTitle}
                </h3>
              </div>
              <span className="font-mono-tech tabular-nums rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-xs text-[#2dd4bf]">
                {education.period}
              </span>
            </div>

            <div className="mt-5">
              <p className="font-serif-editorial text-lg font-medium leading-snug text-[#f8fafc] sm:text-xl">
                {education.university}
              </p>
              <p className="mt-1 text-[15px] text-[#e2e8f0]">
                {education.faculty} • {education.major}
              </p>
            </div>

            {/* Animated SVG Radial Gauges */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <RadialGauge
                value={parseFloat(education.gpaValue)}
                max={10}
                label={education.gpaLabel}
                strokeHex="#fbbf24"
              />
              <RadialGauge
                value={parseFloat(education.oopValue)}
                max={10}
                label={education.oopLabel}
                strokeHex="#2dd4bf"
              />
            </div>
          </div>

          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#94a3b8]">
              {education.foundationsLabel}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {education.foundations.map((course) => (
                <button
                  key={course.name}
                  type="button"
                  onMouseEnter={() => setHoveredCourse(course.focus)}
                  onFocus={() => setHoveredCourse(course.focus)}
                  onMouseLeave={() => setHoveredCourse(null)}
                  onBlur={() => setHoveredCourse(null)}
                  onClick={() => setHoveredCourse(course.focus)}
                  className="font-mono-tech min-h-[34px] cursor-pointer rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-xs text-[#e2e8f0] transition-colors hover:border-[#38bdf8]/50 hover:text-white"
                >
                  {course.name}
                </button>
              ))}
            </div>
            {hoveredCourse && (
              <p className="mt-2 text-xs text-[#38bdf8]">{hoveredCourse}</p>
            )}
          </div>
        </SpotlightCard>

        {/* 2. Activities & Competitions: Scroll-Lit Interactive Vertical Timeline */}
        <SpotlightCard
          accentColor="rgba(56, 189, 248, 0.34)"
          className="p-6 sm:p-7 lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.06] text-[#fbbf24]">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif-editorial text-xl font-medium text-[#f8fafc] sm:text-2xl">
                  {section.competitionsTitle}
                </h3>
                <p className="text-[11px] text-[#94a3b8]">
                  {section.competitionsHint}
                </p>
              </div>
            </div>
          </div>

          <div ref={timelineRef} className="relative mt-6 pl-6">
            {/* Static track + scroll-lit glowing spine */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 w-[2px] rounded-full bg-white/10"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: spineScaleY, transformOrigin: "top" }}
              className="absolute top-2 bottom-2 left-2 w-[2px] rounded-full bg-gradient-to-b from-[#fbbf24] via-[#2dd4bf] to-[#38bdf8]"
            />

            <ul className="space-y-3">
              {competitions.map((comp) => {
                const isOpen = expandedComp === comp.name;
                return (
                  <li key={comp.name} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute top-4 -left-[21px] h-3 w-3 rounded-full border-2 border-[#060913] transition-colors ${
                        isOpen
                          ? "bg-[#fbbf24] shadow-[0_0_12px_rgba(251,191,36,0.85)]"
                          : "bg-[#2dd4bf]"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedComp(isOpen ? "" : comp.name)
                      }
                      aria-expanded={isOpen}
                      className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition-colors ${
                        isOpen
                          ? "border-[#fbbf24]/40 bg-[#060913]/85"
                          : "border-white/10 bg-[#060913]/60 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#f8fafc]">
                          {comp.name}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono-tech tabular-nums rounded-full border border-white/12 bg-white/[0.05] px-2 py-0.5 text-[11px] text-[#2dd4bf]">
                            {comp.year}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 text-[#94a3b8] transition-transform ${
                              isOpen ? "rotate-180 text-[#fbbf24]" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                      <p className="mt-0.5 text-xs text-[#cbd5e1]">
                        {comp.focus}
                      </p>

                      {isOpen && (
                        <div className="mt-2.5 space-y-1 border-t border-white/10 pt-2.5 text-xs leading-relaxed text-[#e2e8f0]">
                          <p>{comp.role}</p>
                          <p className="text-[#fbbf24]">{comp.outcome}</p>
                        </div>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </SpotlightCard>
      </div>

      {/* 3. Certifications: 3D Perspective Tilt Holographic Cards */}
      <div className="mt-6">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-[#2dd4bf]">
            <Award className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="font-serif-editorial text-xl font-medium text-[#f8fafc] sm:text-2xl">
            {section.certificationsTitle}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert) => (
            <TiltCertCard
              key={cert.title}
              accentHex={cert.accentHex}
              className="p-5"
            >
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-start gap-2.5">
                  <BadgeCheck
                    style={{ color: cert.accentHex }}
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-[15px] font-medium leading-snug text-[#f8fafc]">
                    {cert.title}
                  </p>
                </div>

                <div className="font-mono-tech mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-[#cbd5e1]">
                  <span>{cert.issuer}</span>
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
