"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Code2,
  Container,
  RotateCcw,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  type PortfolioDictionary,
  SKILL_PROJECT_LINKS,
  type SkillFilterKey,
} from "@/data/portfolio";
import { setSkillAccentIndex } from "@/lib/sceneSignals";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

interface SkillsActProps {
  section: PortfolioDictionary["skillsSection"];
  onOpenProject: (projectId: string) => void;
}

const PILLAR_ICONS = {
  "agent-engineering": Bot,
  "core-languages": Code2,
  "deployment-infra": Container,
  "tools-language": Wrench,
};

export function SkillsAct({ section, onOpenProject }: SkillsActProps) {
  const [filter, setFilter] = useState<SkillFilterKey>("all");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(
    "ONNX Runtime Web"
  );
  const [activeStepIndex, setActiveStepIndex] = useState<number>(
    section.traceSteps.length - 1
  );
  const [isReplaying, setIsReplaying] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const replayTrace = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }
    setIsReplaying(true);
    setActiveStepIndex(0);
    let idx = 0;
    timerRef.current = window.setInterval(() => {
      idx += 1;
      if (idx >= section.traceSteps.length - 1) {
        setActiveStepIndex(section.traceSteps.length - 1);
        setIsReplaying(false);
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      } else {
        setActiveStepIndex(idx);
      }
    }, 340);
  };

  const selectedLink = selectedSkill
    ? SKILL_PROJECT_LINKS[selectedSkill] ?? null
    : null;

  return (
    <section
      id="skills"
      data-theme="skills"
      className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#2dd4bf]">
          {section.eyebrow}
        </p>
        <h2 className="font-serif-editorial mt-3 text-3xl font-normal tracking-[-0.02em] text-[#f8fafc] leading-[1.12] sm:text-5xl">
          <span>{section.titleLine1} </span>
          <span className="signature-gradient-italic">
            {section.titleLine2Italic}
          </span>
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-[#cbd5e1] sm:text-base">
          {section.subtitle}
        </p>
      </div>

      {/* Interactive Category Filter Pills */}
      <div
        role="group"
        aria-label="Skill category filters"
        className="mt-8 flex flex-wrap items-center justify-center gap-2"
      >
        {section.filters.map((item) => {
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              aria-pressed={active}
              className={`relative min-h-[44px] cursor-pointer rounded-full border px-4 text-xs font-medium transition-colors sm:text-sm ${
                active
                  ? "border-transparent text-[#f8fafc]"
                  : "border-white/10 bg-[#0a0f1c]/70 text-[#94a3b8] hover:border-white/25 hover:text-[#f8fafc]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="skills-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full border border-[#2dd4bf]/60 bg-[#2dd4bf]/16 shadow-[0_0_20px_rgba(45,212,191,0.2)]"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Selected skill project-link tooltip strip */}
      {selectedSkill && selectedLink && (
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenProject(selectedLink.projectId)}
            className="obsidian-pill inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-[#2dd4bf]/35 px-4 py-2 text-xs text-[#e2e8f0] transition-colors hover:border-[#2dd4bf]/70 hover:bg-white/[0.08]"
          >
            <span className="font-mono-tech font-semibold text-[#2dd4bf]">
              {selectedSkill}
            </span>
            <span className="text-[#94a3b8]">{section.usedInPrefix}</span>
            <span className="font-semibold text-[#f8fafc]">
              {selectedLink.projectName}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#fbbf24]" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Asymmetric Interactive Spotlight Bento Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Featured Multi-Agent & MCP Orchestration Loop Terminal Card */}
        <SpotlightCard
          accentColor="rgba(45, 212, 191, 0.42)"
          data-sandbox="true"
          className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-5"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 text-[#2dd4bf]">
                  <Terminal className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif-editorial text-lg font-medium text-[#f8fafc] sm:text-xl">
                    {section.traceTitle}
                  </h3>
                  <p className="text-xs text-[#94a3b8]">
                    {section.traceSubtitle}
                  </p>
                </div>
              </div>
            </div>

            <ol className="mt-5 space-y-2.5">
              {section.traceSteps.map((step, idx) => {
                const completed = idx <= activeStepIndex;
                const current = idx === activeStepIndex && isReplaying;
                return (
                  <li
                    key={step.id}
                    className={`rounded-2xl border px-3.5 py-2.5 transition-all duration-200 ${
                      current
                        ? "border-[#2dd4bf]/60 bg-[#2dd4bf]/12 shadow-[0_0_18px_rgba(45,212,191,0.18)]"
                        : completed
                        ? "border-white/12 bg-[#060913]/80"
                        : "border-white/5 bg-[#060913]/40 opacity-50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-semibold text-[#f8fafc]">
                        <CheckCircle2
                          className={`h-3.5 w-3.5 ${
                            completed ? "text-[#2dd4bf]" : "text-[#64748b]"
                          }`}
                          aria-hidden="true"
                        />
                        {step.phase}
                      </span>
                      <span className="font-mono-tech tabular-nums text-[11px] text-[#fbbf24]">
                        {step.latency}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#cbd5e1]">
                      {step.detail}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>

          <button
            type="button"
            onClick={replayTrace}
            className="alabaster-cta mt-5 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full text-xs font-semibold sm:text-sm"
          >
            <RotateCcw
              className={`h-3.5 w-3.5 ${isReplaying ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>{section.replayLabel}</span>
          </button>
        </SpotlightCard>

        {/* 4 Spotlight Skill Pillars */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
          {section.groups.map((group) => {
            const Icon =
              PILLAR_ICONS[group.id as keyof typeof PILLAR_ICONS] || Code2;
            const dimmed = filter !== "all" && filter !== group.filterKey;

            return (
              <SpotlightCard
                key={group.id}
                accentColor={`${group.accentHex}55`}
                data-sandbox="true"
                tabIndex={0}
                onMouseEnter={() => setSkillAccentIndex(group.accentIndex)}
                onMouseLeave={() => setSkillAccentIndex(0)}
                onFocus={() => setSkillAccentIndex(group.accentIndex)}
                onBlur={() => setSkillAccentIndex(0)}
                className={`p-5 transition-opacity duration-300 sm:p-6 ${
                  dimmed ? "opacity-35" : "opacity-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    style={{ color: group.accentHex }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif-editorial text-lg font-medium text-[#f8fafc] sm:text-xl">
                    {group.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#cbd5e1]">
                  {group.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => {
                    const hasProjectLink = Boolean(SKILL_PROJECT_LINKS[skill]);
                    const isSelected = selectedSkill === skill;
                    if (hasProjectLink) {
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => setSelectedSkill(skill)}
                          className={`font-mono-tech min-h-[34px] cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                            isSelected
                              ? "border-[#2dd4bf]/70 bg-[#2dd4bf]/18 text-[#f8fafc]"
                              : "border-white/14 bg-[#060913]/80 text-[#e2e8f0] hover:border-[#2dd4bf]/50 hover:text-white"
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    }

                    return (
                      <span
                        key={skill}
                        className="font-mono-tech rounded-full border border-white/10 bg-[#060913]/75 px-3 py-1 text-xs font-medium text-[#cbd5e1]"
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
