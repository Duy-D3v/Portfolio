"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { PortfolioDictionary, ProjectItem } from "@/data/portfolio";
import { audioEngine } from "@/lib/audio";
import { GitHubIcon } from "@/components/icons/GitHubIcon";

interface ProjectsActProps {
  section: PortfolioDictionary["projectsSection"];
  projects: ProjectItem[];
  onOpenProject: (projectId: string) => void;
}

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

      {/* Alternating scrollytelling stages so each project frames beside the morphing 3D orb */}
      <div className="mt-14 space-y-16 sm:mt-20 sm:space-y-24">
        {projects.map((project, idx) => {
          const alignRight = idx === 1;

          return (
            <article
              key={project.id}
              onMouseEnter={() => audioEngine.playHover()}
              className={`twilight-glass twilight-glass-hover w-full p-6 sm:p-8 lg:max-w-[560px] ${
                alignRight ? "lg:ml-auto lg:mr-6" : "lg:mr-auto"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-sm font-semibold text-[#f8b07e]">
                    {project.index}
                  </span>
                  <span className="h-3 w-[1px] bg-white/15" aria-hidden="true" />
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[#9eb4ff]">
                    {project.context}
                  </span>
                </div>
                <span className="font-mono-tech tabular-nums text-xs text-[#94a3b8]">
                  {project.period}
                </span>
              </div>

              <h3 className="font-serif-editorial mt-4 text-2xl font-medium text-[#f5f4f0] sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#f8b07e]">
                {project.subtitle}
              </p>

              <p className="mt-4 text-sm leading-[1.72] text-[#cbd5e1] sm:text-[15px]">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-white/8 pt-4">
                {project.highlights.map((item, hIdx) => (
                  <li
                    key={hIdx}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#cbd5e1] sm:text-[13px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9eb4ff]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#cbd5e1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/8 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onOpenProject(project.id);
                  }}
                  className="ivory-cta flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-semibold sm:text-sm"
                >
                  <span>{section.inspectLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => audioEngine.playClick()}
                  className="twilight-pill flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-medium text-[#f5f4f0] transition-colors hover:border-white/25 hover:bg-white/[0.09] sm:text-sm"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#f8b07e]" aria-hidden="true" />
                  <span>{section.liveLabel}</span>
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => audioEngine.playClick()}
                  className="twilight-pill flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-white/25 hover:text-[#f5f4f0] sm:text-sm"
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
