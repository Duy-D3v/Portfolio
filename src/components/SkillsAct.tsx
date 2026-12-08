"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  type PortfolioDictionary,
  SKILL_PROJECT_LINKS,
} from "@/data/portfolio";
import { setSkillAccentIndex } from "@/lib/sceneSignals";

interface SkillsActProps {
  section: PortfolioDictionary["skillsSection"];
  onOpenProject: (projectId: string) => void;
}

export function SkillsAct({ section, onOpenProject }: SkillsActProps) {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section
      id="skills"
      data-theme="skills"
      className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Swiss-editorial section header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-[#2dd4bf]">
          {section.indexLabel}
        </p>
        <span className="font-mono-tech text-xs text-[#94a3b8]">
          {section.groups.reduce((acc, g) => acc + g.items.length, 0)}
        </span>
      </div>

      {/* Minimal 4-Column Typographic Skill Index */}
      <div
        data-sandbox="true"
        className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
      >
        {section.groups.map((group, idx) => (
          <div
            key={group.id}
            onMouseEnter={() => setSkillAccentIndex(group.accentIndex)}
            onMouseLeave={() => setSkillAccentIndex(0)}
            className="border-t border-white/12 pt-5"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2
                style={{ color: group.accentHex }}
                className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em]"
              >
                {group.title}
              </h2>
              <span className="font-mono-tech tabular-nums text-[11px] text-[#64748b]">
                0{idx + 1}
              </span>
            </div>

            <ul className="mt-5 divide-y divide-white/[0.07]">
              {group.items.map((skill) => {
                const projectLink = SKILL_PROJECT_LINKS[skill] ?? null;
                const isHovered = hoveredSkill === skill;

                if (projectLink) {
                  return (
                    <li key={skill}>
                      <button
                        type="button"
                        data-cursor="inspect"
                        onMouseEnter={() => {
                          setHoveredSkill(skill);
                          setSkillAccentIndex(group.accentIndex);
                        }}
                        onMouseLeave={() => setHoveredSkill(null)}
                        onFocus={() => {
                          setHoveredSkill(skill);
                          setSkillAccentIndex(group.accentIndex);
                        }}
                        onBlur={() => setHoveredSkill(null)}
                        onClick={() => onOpenProject(projectLink.projectId)}
                        className="group flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 py-2 text-left transition-colors"
                      >
                        <span className="text-[14px] font-medium text-[#f8fafc] transition-colors group-hover:text-[#2dd4bf]">
                          {skill}
                        </span>
                        <span
                          className={`font-mono-tech inline-flex shrink-0 items-center gap-1 text-[11px] transition-opacity ${
                            isHovered
                              ? "text-[#fbbf24] opacity-100"
                              : "text-[#94a3b8] opacity-65 group-hover:opacity-100"
                          }`}
                        >
                          <span>→ {projectLink.projectName}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </button>
                    </li>
                  );
                }

                return (
                  <li
                    key={skill}
                    className="flex min-h-[42px] items-center py-2 text-[14px] text-[#cbd5e1]"
                  >
                    {skill}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
