"use client";

import { Bot, Code2, Container, Wrench } from "lucide-react";
import type { PortfolioContent } from "@/data/portfolio";
import { microAudio } from "@/lib/microAudio";

interface SkillsBentoProps {
  section: PortfolioContent["skillsSection"];
}

const GROUP_ICONS = {
  "agent-engineering": Bot,
  "core-languages": Code2,
  "deployment-infra": Container,
  "tools-language": Wrench,
};

export function SkillsBento({ section }: SkillsBentoProps) {
  return (
    <section
      id="skills"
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
        {section.groups.map((group) => {
          const Icon =
            GROUP_ICONS[group.id as keyof typeof GROUP_ICONS] || Code2;

          return (
            <div
              key={group.id}
              onMouseEnter={() => microAudio.playHover()}
              className={`liquid-glass liquid-glass-interactive p-6 sm:p-7 ${group.spanClass}`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#2563eb]/10 text-[#1d4ed8]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold text-[#0f172a] sm:text-xl">
                  {group.title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                {group.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="font-mono-tech rounded-xl border border-white/85 bg-white/70 px-3 py-1.5 text-xs font-medium text-[#0f172a] shadow-[0_2px_8px_-4px_rgba(15,23,42,0.1)]"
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
