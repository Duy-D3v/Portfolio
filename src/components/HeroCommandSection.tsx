"use client";

import dynamic from "next/dynamic";
import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Download,
  SendHorizontal,
  Sparkles,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import {
  type AssistantInsight,
  type Locale,
  type PortfolioContent,
  resolveAssistantQuery,
} from "@/data/portfolio";
import { microAudio } from "@/lib/microAudio";
import { setOrbSignal } from "@/lib/sceneSignals";

const AiOrbCanvas = dynamic(
  () =>
    import("@/components/spatial/AiOrbCanvas").then((mod) => mod.AiOrbCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[156px] w-full items-center justify-center sm:h-[172px]">
        <div className="h-28 w-28 animate-pulse rounded-full bg-gradient-to-br from-[#bfdbfe] via-[#bae6fd] to-[#93c5fd]" />
      </div>
    ),
  }
);

interface HeroCommandSectionProps {
  hero: PortfolioContent["hero"];
  assistant: PortfolioContent["assistant"];
  locale: Locale;
  onOpenProject: (projectId: string) => void;
}

export function HeroCommandSection({
  hero,
  assistant,
  locale,
  onOpenProject,
}: HeroCommandSectionProps) {
  const [queryInput, setQueryInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [activeSelection, setActiveSelection] = useState<{
    query: string;
    chipId?: string;
    insight: AssistantInsight;
  } | null>(null);

  const timerRef = useRef<number | null>(null);
  const tokenRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const currentInsight = activeSelection
    ? activeSelection.chipId || activeSelection.query
      ? resolveAssistantQuery(
          activeSelection.query,
          locale,
          activeSelection.chipId
        )
      : assistant.defaultInsight
    : assistant.defaultInsight;

  const triggerQuery = (queryText: string, chipId?: string) => {
    const trimmed = queryText.trim();
    if (!trimmed && !chipId) {
      microAudio.playClick();
      setActiveSelection(null);
      setOrbSignal(0, 0.35);
      return;
    }

    microAudio.playClick();
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    const token = ++tokenRef.current;
    setIsThinking(true);
    setOrbSignal(1, 1.0);

    timerRef.current = window.setTimeout(() => {
      if (token !== tokenRef.current) return;
      const nextInsight = resolveAssistantQuery(trimmed, locale, chipId);
      setActiveSelection({
        query: trimmed,
        chipId,
        insight: nextInsight,
      });
      setIsThinking(false);
      setOrbSignal(2, 0.85);
      microAudio.playOrbRespond();

      window.setTimeout(() => {
        if (token === tokenRef.current) {
          setOrbSignal(0);
        }
      }, 950);
    }, 640);
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    triggerQuery(queryInput);
  };

  const handleInsightAction = (insight: AssistantInsight) => {
    microAudio.playClick();
    if (insight.actionType === "open-project" && insight.actionTarget) {
      onOpenProject(insight.actionTarget);
    } else if (insight.actionType === "scroll" && insight.actionTarget) {
      const targetEl = document.getElementById(insight.actionTarget);
      targetEl?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      className="mx-auto w-full max-w-6xl px-3 pt-6 pb-8 sm:px-6 sm:pt-10 sm:pb-12"
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Identity & Positioning Card */}
        <div className="liquid-glass flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-9">
          <div>
            <div className="liquid-pill inline-flex max-w-full items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-medium text-[#1e3a8a] sm:rounded-full sm:py-1.5">
              <Cpu className="h-3.5 w-3.5 shrink-0 text-[#2563eb]" aria-hidden="true" />
              <span className="font-mono-tech tabular-nums leading-snug">
                {hero.roleBadge}
              </span>
            </div>

            <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-[#0f172a] leading-[1.18] sm:text-[2.65rem] lg:text-[2.85rem]">
              <span className="block text-xl font-semibold text-[#334155] sm:text-2xl">
                {hero.greetingPrefix}
              </span>
              <span className="mt-1 block text-[#0f172a]">{hero.name}</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-[1.68] text-[#334155] sm:text-[1.0625rem]">
              {hero.positioning}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onMouseEnter={() => microAudio.playHover()}
                onClick={() => microAudio.playClick()}
                className="flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#0f172a] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(15,23,42,0.5)] transition-all hover:bg-[#1e293b]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="/DangHoangAnhDuy_CV.pdf"
                download="DangHoangAnhDuy_CV.pdf"
                onMouseEnter={() => microAudio.playHover()}
                onClick={() => microAudio.playClick()}
                className="liquid-pill flex min-h-[44px] items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition-all hover:bg-white/90"
              >
                <Download className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                <span>{hero.secondaryCta}</span>
              </a>

              <a
                href="https://github.com/Duy-D3v"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => microAudio.playHover()}
                onClick={() => microAudio.playClick()}
                className="liquid-pill flex min-h-[44px] items-center gap-1.5 rounded-2xl px-4 py-2.5 text-sm font-medium text-[#334155] transition-all hover:bg-white/90 hover:text-[#0f172a]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{hero.githubCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-900/8 pt-5 sm:grid-cols-3">
            {hero.metaFacts.map((fact) => (
              <div key={fact.label} className="rounded-2xl bg-white/45 px-3.5 py-2.5">
                <dt className="text-xs font-medium text-[#475569]">
                  {fact.label}
                </dt>
                <dd className="font-mono-tech tabular-nums mt-0.5 text-sm font-semibold text-[#0f172a]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Interactive 3D AI Intelligence Orb Workspace */}
        <div className="liquid-glass-elevated flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[#0f172a]">
                  <Sparkles className="h-4 w-4 text-[#2563eb]" aria-hidden="true" />
                  <span>{assistant.title}</span>
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  {assistant.subtitle}
                </p>
              </div>
              <span
                className={`font-mono-tech inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                  isThinking
                    ? "bg-[#2563eb]/12 text-[#1d4ed8]"
                    : "bg-emerald-500/12 text-emerald-800"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isThinking ? "animate-ping bg-[#2563eb]" : "bg-emerald-600"
                  }`}
                />
                {isThinking
                  ? assistant.statusThinking
                  : activeSelection
                  ? assistant.statusReady
                  : assistant.statusIdle}
              </span>
            </div>

            <AiOrbCanvas />

            <div className="mt-1 flex flex-wrap gap-1.5">
              {assistant.chips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onMouseEnter={() => microAudio.playHover()}
                  onClick={() => {
                    setQueryInput(chip.label);
                    triggerQuery(chip.query, chip.id);
                  }}
                  className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-medium leading-snug transition-all ${
                    activeSelection?.chipId === chip.id
                      ? "border-[#2563eb]/45 bg-[#2563eb]/10 text-[#1e3a8a]"
                      : "border-white/80 bg-white/55 text-[#334155] hover:bg-white/85 hover:text-[#0f172a]"
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleFormSubmit} className="mt-3 flex gap-2">
              <label htmlFor="ai-orb-input" className="sr-only">
                {assistant.inputPlaceholder}
              </label>
              <input
                id="ai-orb-input"
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder={assistant.inputPlaceholder}
                className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-white/80 bg-white/65 px-3.5 text-sm text-[#0f172a] placeholder:text-[#64748b] focus:border-[#2563eb]/60 focus:bg-white/90 focus:outline-none"
              />
              <button
                type="submit"
                aria-label={assistant.sendLabel}
                className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl bg-[#2563eb] text-white shadow-sm transition-colors hover:bg-[#1d4ed8]"
              >
                <SendHorizontal className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="mt-4" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentInsight.id}-${locale}-${isThinking ? "think" : "done"}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className="rounded-2xl border border-white/80 bg-white/65 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech rounded-md bg-[#1e3a8a]/8 px-2 py-0.5 text-[11px] font-semibold text-[#1e3a8a]">
                    {currentInsight.badge}
                  </span>
                  {currentInsight.actionLabel && (
                    <button
                      type="button"
                      onClick={() => handleInsightAction(currentInsight)}
                      className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg px-2 text-xs font-semibold text-[#1d4ed8] transition-colors hover:bg-[#2563eb]/10"
                    >
                      <span>{currentInsight.actionLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <h3 className="font-display mt-2 text-sm font-bold text-[#0f172a]">
                  {currentInsight.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                  {currentInsight.summary}
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {currentInsight.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
