"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import type { PortfolioContent, ProjectItem } from "@/data/portfolio";
import { microAudio } from "@/lib/microAudio";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  labels: PortfolioContent["projectsSection"];
  onClose: () => void;
}

export function ProjectDrawer({
  project,
  labels,
  onClose,
}: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        microAudio.playClick();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              microAudio.playClick();
              onClose();
            }}
            className="fixed inset-0 bg-[#0f172a]/20 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ opacity: 0, x: 36, y: 16 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 36, y: 16 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass-elevated relative z-10 flex max-h-[90vh] w-full flex-col overflow-y-auto rounded-t-[28px] rounded-b-none p-6 sm:m-4 sm:max-h-[calc(100vh-2rem)] sm:max-w-xl sm:rounded-[28px] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono-tech flex flex-wrap items-center gap-2 text-xs font-medium text-[#1d4ed8]">
                  <span>{project.context}</span>
                  <span aria-hidden="true">•</span>
                  <span className="tabular-nums text-[#475569]">
                    {project.period}
                  </span>
                </div>
                <h2
                  id="project-drawer-title"
                  className="font-display mt-2 text-2xl font-bold text-[#0f172a]"
                >
                  {project.title}
                </h2>
                <p className="mt-0.5 text-sm font-semibold text-[#1d4ed8]">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  microAudio.playClick();
                  onClose();
                }}
                aria-label={labels.drawerCloseLabel}
                className="liquid-pill flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#0f172a] transition-colors hover:bg-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-[1.7] text-[#334155] sm:text-base">
              {project.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-lg border border-white/85 bg-white/75 px-2.5 py-1 text-xs font-medium text-[#0f172a]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/80 bg-white/60 p-4 sm:p-5">
              <h3 className="font-display text-sm font-bold text-[#0f172a]">
                {labels.drawerCapabilitiesTitle}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-2xl border border-white/80 bg-[#eff6ff]/70 p-4 sm:p-5">
              <h3 className="font-display text-sm font-bold text-[#1e3a8a]">
                {labels.drawerArchitectureTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                {project.architectureNote}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 pt-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1d4ed8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e40af]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{labels.liveLabel}</span>
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-pill flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition-colors hover:bg-white"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{labels.githubLabel}</span>
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
