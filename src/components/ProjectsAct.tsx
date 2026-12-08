"use client";

import { ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import type {
  Locale,
  PortfolioDictionary,
  ProjectItem,
} from "@/data/portfolio";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { ProjectBrowserStage } from "@/components/projects/ProjectBrowserStage";

interface ProjectsActProps {
  section: PortfolioDictionary["projectsSection"];
  projects: ProjectItem[];
  locale: Locale;
  availableProjectImages: Record<string, boolean>;
  onOpenProject: (projectId: string) => void;
}

const INDEX_ACCENTS = {
  merchant: "text-amber-300",
  studio: "text-sky-300",
  dandan: "text-violet-300",
};

export function ProjectsAct({
  section,
  projects,
  locale,
  availableProjectImages,
  onOpenProject,
}: ProjectsActProps) {
  return (
    <section
      id="projects"
      className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Swiss-editorial header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-[#2dd4bf]">
          {section.indexLabel}
        </p>
        <span className="font-mono-tech tabular-nums text-xs text-[#94a3b8]">
          {section.countLabel}
        </span>
      </div>

      {/* Editorial Case Study Showcases */}
      <div className="mt-12 space-y-20 sm:mt-16 sm:space-y-28">
        {projects.map((project, idx) => {
          const accentClass = INDEX_ACCENTS[project.themeKey];
          const stageLeft = idx === 1;

          return (
            <article
              key={project.id}
              id={`project-${project.id}`}
              data-theme={project.themeKey}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Browser Window Stage (~58% width) */}
              <div
                className={`lg:col-span-7 ${
                  stageLeft ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <ProjectBrowserStage
                  project={project}
                  hasPreviewImage={Boolean(availableProjectImages[project.id])}
                  section={section}
                  locale={locale}
                />
              </div>

              {/* Compact Unboxed Editorial Info (~42% width) */}
              <div
                className={`lg:col-span-5 ${
                  stageLeft ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="font-mono-tech flex flex-wrap items-center gap-2 text-xs text-[#94a3b8]">
                  <span className={`font-semibold ${accentClass}`}>
                    <ScrambleText text={project.index} />
                  </span>
                  <span aria-hidden="true">—</span>
                  <span className="text-[#cbd5e1]">{project.context}</span>
                  <span aria-hidden="true">•</span>
                  <span className="tabular-nums">{project.period}</span>
                </div>

                <h2 className="font-serif-editorial mt-3 text-2xl font-normal tracking-[-0.015em] text-[#f8fafc] leading-[1.18] sm:text-[2rem]">
                  {project.title}
                </h2>
                <p className={`mt-1.5 text-sm font-medium ${accentClass}`}>
                  {project.subtitle}
                </p>

                <p
                  data-cursor="text"
                  className="mt-4 text-[15px] leading-[1.74] text-[#cbd5e1] sm:text-base"
                >
                  {project.summary}
                </p>

                {/* Minimal inline tech tags (max 5) */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#cbd5e1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Clean Editorial Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="live"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#f8fafc] transition-colors hover:text-[#2dd4bf]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
                    <span>{section.liveLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="live"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#cbd5e1] transition-colors hover:text-[#f8fafc]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>{section.githubLabel}</span>
                  </a>

                  <button
                    type="button"
                    data-cursor="inspect"
                    onClick={() => onOpenProject(project.id)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.05] px-4 text-xs font-medium text-[#f8fafc] transition-colors hover:border-[#2dd4bf]/55 hover:bg-white/[0.1]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#fbbf24]" aria-hidden="true" />
                    <ScrambleText text={section.caseStudyLabel} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
