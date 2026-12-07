"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { PortfolioDictionary, ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { ScrollWordReveal } from "@/components/ui/ScrollWordReveal";
import { MerchantVisionSandbox } from "@/components/sandboxes/MerchantVisionSandbox";
import { StudioPipelineSandbox } from "@/components/sandboxes/StudioPipelineSandbox";
import { DanDanOnnxSandbox } from "@/components/sandboxes/DanDanOnnxSandbox";

interface ProjectsActProps {
  section: PortfolioDictionary["projectsSection"];
  projects: ProjectItem[];
  onOpenProject: (projectId: string) => void;
}

const THEME_ACCENTS = {
  merchant: {
    spotlight: "rgba(251, 191, 36, 0.36)",
    indexColor: "text-amber-300",
    contextColor: "text-emerald-300",
    subtitleColor: "text-amber-300",
    bulletColor: "bg-amber-400",
  },
  studio: {
    spotlight: "rgba(56, 189, 248, 0.38)",
    indexColor: "text-sky-300",
    contextColor: "text-cyan-300",
    subtitleColor: "text-sky-300",
    bulletColor: "bg-sky-400",
  },
  dandan: {
    spotlight: "rgba(167, 139, 250, 0.40)",
    indexColor: "text-violet-300",
    contextColor: "text-fuchsia-300",
    subtitleColor: "text-violet-300",
    bulletColor: "bg-violet-400",
  },
};

export function ProjectsAct({
  section,
  projects,
  onOpenProject,
}: ProjectsActProps) {
  return (
    <section
      id="projects"
      className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#2dd4bf]">
          {section.eyebrow}
        </p>
        <h2 className="font-serif-editorial mt-3 text-3xl font-normal tracking-[-0.02em] text-[#f8fafc] leading-[1.12] sm:text-5xl">
          <span className="block">{section.titleLine1}</span>
          <span className="signature-gradient-italic block">
            {section.titleLine2Italic}
          </span>
        </h2>
        <ScrollWordReveal
          text={section.subtitle}
          offsetStart="start 0.88"
          offsetEnd="start 0.44"
          data-cursor="text"
          className="mt-4 text-[15px] leading-relaxed text-[#cbd5e1] sm:text-base"
        />
      </div>

      {/* 2-Column Asymmetric Interactive Split Showcases */}
      <div className="mt-14 space-y-16 sm:mt-20 sm:space-y-24">
        {projects.map((project, idx) => {
          const palette = THEME_ACCENTS[project.themeKey];
          const sandboxLeft = idx === 1;

          return (
            <div
              key={project.id}
              id={`project-${project.id}`}
              data-theme={project.themeKey}
              className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8"
            >
              {/* Editorial Details Card */}
              <SpotlightCard
                accentColor={palette.spotlight}
                className={`p-6 sm:p-8 lg:col-span-6 ${
                  sandboxLeft ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono-tech text-sm font-semibold ${palette.indexColor}`}
                    >
                      <ScrambleText text={project.index} />
                    </span>
                    <span className="h-3 w-[1px] bg-white/15" aria-hidden="true" />
                    <span
                      className={`font-mono-tech text-xs uppercase tracking-wider ${palette.contextColor}`}
                    >
                      {project.context}
                    </span>
                  </div>
                  <span className="font-mono-tech tabular-nums text-xs text-[#94a3b8]">
                    {project.period}
                  </span>
                </div>

                <h3 className="font-serif-editorial mt-4 text-2xl font-medium text-[#f8fafc] sm:text-3xl">
                  {project.title}
                </h3>
                <p className={`mt-1 text-sm font-medium ${palette.subtitleColor}`}>
                  {project.subtitle}
                </p>

                <p
                  data-cursor="text"
                  className="mt-4 text-[15px] leading-[1.72] text-[#e2e8f0] sm:text-base"
                >
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {project.highlights.map((item, hIdx) => (
                    <li
                      key={hIdx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#cbd5e1]"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${palette.bulletColor}`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-xs font-medium text-[#e2e8f0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    data-cursor="inspect"
                    onClick={() => onOpenProject(project.id)}
                    className="alabaster-cta flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-semibold sm:text-sm"
                  >
                    <ScrambleText text={section.inspectLabel} />
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="live"
                    className="obsidian-pill flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-medium text-[#f8fafc] transition-colors hover:border-[#2dd4bf]/40 hover:bg-white/[0.08] sm:text-sm"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
                    <span>{section.liveLabel}</span>
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="live"
                    className="obsidian-pill flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-medium text-[#e2e8f0] transition-colors hover:border-white/25 hover:text-[#f8fafc] sm:text-sm"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>{section.githubLabel}</span>
                  </a>
                </div>
              </SpotlightCard>

              {/* Playable Client-Side Mini-Sandbox */}
              <div
                data-sandbox="true"
                className={`lg:col-span-6 ${
                  sandboxLeft ? "lg:order-1" : "lg:order-2"
                }`}
              >
                {project.themeKey === "merchant" && (
                  <MerchantVisionSandbox copy={section.merchantSandbox} />
                )}
                {project.themeKey === "studio" && (
                  <StudioPipelineSandbox copy={section.studioSandbox} />
                )}
                {project.themeKey === "dandan" && (
                  <DanDanOnnxSandbox copy={section.dandanSandbox} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
