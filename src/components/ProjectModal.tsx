"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import type { PortfolioDictionary, ProjectItem } from "@/data/portfolio";
import { audioEngine } from "@/lib/audio";
import { GitHubIcon } from "@/components/icons/GitHubIcon";

interface ProjectModalProps {
  project: ProjectItem | null;
  labels: PortfolioDictionary["projectsSection"];
  onClose: () => void;
}

export function ProjectModal({ project, labels, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        audioEngine.playClick();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            onClick={() => {
              audioEngine.playClick();
              onClose();
            }}
            className="fixed inset-0 bg-[#050814]/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="twilight-glass relative z-10 max-h-[88vh] w-full max-w-xl overflow-y-auto border-white/15 bg-[#0f1528]/90 p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono-tech flex flex-wrap items-center gap-2 text-xs text-[#9eb4ff]">
                  <span className="font-semibold text-[#f8b07e]">
                    {project.index}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{project.context}</span>
                  <span aria-hidden="true">•</span>
                  <span className="tabular-nums text-[#94a3b8]">
                    {project.period}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="font-serif-editorial mt-2 text-2xl font-medium text-[#f5f4f0] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#f8b07e]">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onClose();
                }}
                aria-label={labels.modalCloseLabel}
                className="twilight-pill flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f5f4f0] transition-colors hover:border-white/25 hover:bg-white/[0.1]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-[1.72] text-[#cbd5e1] sm:text-[15px]">
              {project.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-xs text-[#f5f4f0]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#090d1a]/60 p-4 sm:p-5">
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#9eb4ff]">
                {labels.modalCapabilitiesTitle}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#cbd5e1]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#f8b07e]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-2xl border border-[#9eb4ff]/20 bg-[#6f8cff]/[0.08] p-4 sm:p-5">
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#f8b07e]">
                {labels.modalArchitectureTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#cbd5e1]">
                {project.architectureNote}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ivory-cta flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{labels.liveLabel}</span>
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="twilight-pill flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-[#f5f4f0] transition-colors hover:border-white/25 hover:bg-white/[0.09]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{labels.githubLabel}</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
