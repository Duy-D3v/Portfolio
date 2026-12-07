"use client";

import { Bot, Code2, Container, Wrench } from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";
import { setSkillAccentIndex } from "@/lib/sceneSignals";

interface SkillsActProps {
  section: PortfolioDictionary["skillsSection"];
}

const PILLAR_ICONS = {
  "agent-engineering": Bot,
  "core-languages": Code2,
  "deployment-infra": Container,
  "tools-language": Wrench,
};

export function SkillsAct({ section }: SkillsActProps) {
  return (
    <section
      id="skills"
      className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#38bdf8]">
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

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
        {section.groups.map((group) => {
          const Icon =
            PILLAR_ICONS[group.id as keyof typeof PILLAR_ICONS] || Code2;

          return (
            <div
              key={group.id}
              tabIndex={0}
              onMouseEnter={() => setSkillAccentIndex(group.accentIndex)}
              onMouseLeave={() => setSkillAccentIndex(0)}
              onFocus={() => setSkillAccentIndex(group.accentIndex)}
              onBlur={() => setSkillAccentIndex(0)}
              className="obsidian-glass obsidian-glass-hover p-6 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.06] text-[#2dd4bf]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-serif-editorial text-xl font-medium text-[#f8fafc] sm:text-2xl">
                  {group.title}
                </h3>
              </div>

              <p className="mt-3 text-[15px] leading-relaxed text-[#cbd5e1]">
                {group.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="font-mono-tech rounded-full border border-white/12 bg-[#060913]/75 px-3.5 py-1.5 text-xs font-medium text-[#e2e8f0]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
