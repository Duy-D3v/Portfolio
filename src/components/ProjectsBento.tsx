"use client";

import { ArrowUpRight, ExternalLink, ShieldCheck, Server, ScanEye } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import type { PortfolioContent, ProjectItem } from "@/data/portfolio";
import { microAudio } from "@/lib/microAudio";

interface ProjectsBentoProps {
  section: PortfolioContent["projectsSection"];
  projects: ProjectItem[];
  onOpenProject: (projectId: string) => void;
}

const PROJECT_ICON_MAP = {
  "merchant-ai-copilot": ScanEye,
  "duydev-studio": Server,
  "dandan-ai": ShieldCheck,
};

export function ProjectsBento({
  section,
  projects,
  onOpenProject,
}: ProjectsBentoProps) {
  return (
    <section
      id="projects"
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
        {projects.map((project, index) => {
          const Icon =
            PROJECT_ICON_MAP[project.id as keyof typeof PROJECT_ICON_MAP] ||
            ScanEye;

          const spanClass =
            index === 0
              ? "lg:col-span-7"
              : index === 1
              ? "lg:col-span-5"
              : "lg:col-span-12";

          return (
            <article
              key={project.id}
              onMouseEnter={() => microAudio.playHover()}
              className={`liquid-glass liquid-glass-interactive flex flex-col justify-between p-6 sm:p-7 ${spanClass}`}
            >
              <div
                className={
                  index === 2
                    ? "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
                    : ""
                }
              >
                <div className={index === 2 ? "lg:col-span-7" : ""}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-[#1e3a8a]">
                      <Icon className="h-3.5 w-3.5 text-[#2563eb]" aria-hidden="true" />
                      <span>{project.context}</span>
                    </div>
                    <span className="font-mono-tech tabular-nums text-xs font-medium text-[#475569]">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-[#0f172a] sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#1d4ed8]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-[1.68] text-[#334155] sm:text-[0.95rem]">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded-lg border border-white/80 bg-white/65 px-2.5 py-1 text-xs font-medium text-[#1e293b]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {index === 2 && (
                  <div className="rounded-2xl border border-white/75 bg-white/50 p-4 lg:col-span-5">
                    <p className="font-mono-tech text-xs font-semibold text-[#1e3a8a]">
                      {section.drawerCapabilitiesTitle}
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {project.highlights.map((item, hIdx) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-900/8 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    microAudio.playClick();
                    onOpenProject(project.id);
                  }}
                  className="flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e293b] sm:text-sm"
                >
                  <span>{section.inspectLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => microAudio.playClick()}
                  className="liquid-pill flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-[#1d4ed8] transition-colors hover:bg-white/90 sm:text-sm"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{section.liveLabel}</span>
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => microAudio.playClick()}
                  className="liquid-pill flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-[#334155] transition-colors hover:bg-white/90 hover:text-[#0f172a] sm:text-sm"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>{section.githubLabel}</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
