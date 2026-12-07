"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, SendHorizontal, Sparkles } from "lucide-react";
import {
  type ConciergeAnswer,
  type Locale,
  type PortfolioDictionary,
  resolveConciergeQuery,
} from "@/data/portfolio";
import { audioEngine } from "@/lib/audio";
import { triggerConciergePulse } from "@/lib/sceneSignals";

interface ConciergeActProps {
  concierge: PortfolioDictionary["concierge"];
  locale: Locale;
  onOpenProject: (projectId: string) => void;
  onNavigateHash: (hash: string) => void;
}

export function ConciergeAct({
  concierge,
  locale,
  onOpenProject,
  onNavigateHash,
}: ConciergeActProps) {
  const [queryInput, setQueryInput] = useState("");
  const [isPulsing, setIsPulsing] = useState(false);
  const [selection, setSelection] = useState<{
    query: string;
    chipId?: string;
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

  const currentAnswer: ConciergeAnswer = selection
    ? resolveConciergeQuery(selection.query, locale, selection.chipId)
    : concierge.defaultAnswer;

  const runQuery = (rawText: string, chipId?: string) => {
    const trimmed = rawText.trim();
    if (!trimmed && !chipId) {
      audioEngine.playClick();
      setSelection(null);
      triggerConciergePulse(0.35);
      return;
    }

    audioEngine.playClick();
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    const token = ++tokenRef.current;
    setIsPulsing(true);
    triggerConciergePulse(1.0);

    timerRef.current = window.setTimeout(() => {
      if (token !== tokenRef.current) return;
      setSelection({ query: trimmed, chipId });
      setIsPulsing(false);
      triggerConciergePulse(0.7);
      audioEngine.playConciergeRespond();
    }, 500);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runQuery(queryInput);
  };

  const handleAction = (answer: ConciergeAnswer) => {
    audioEngine.playClick();
    if (answer.actionType === "open-project" && answer.actionTarget) {
      onOpenProject(answer.actionTarget);
    } else if (answer.actionType === "scroll" && answer.actionTarget) {
      onNavigateHash(`#${answer.actionTarget}`);
    }
  };

  return (
    <section
      id="concierge"
      className="relative mx-auto flex min-h-[82svh] w-full max-w-6xl items-center px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="twilight-glass w-full p-6 sm:p-8 lg:ml-auto lg:max-w-[580px]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#f8b07e]">
              {concierge.eyebrow}
            </p>
            <h2 className="font-serif-editorial mt-2 flex items-center gap-2 text-2xl font-normal text-[#f5f4f0] sm:text-3xl">
              <Sparkles
                className="h-5 w-5 shrink-0 text-[#9eb4ff]"
                aria-hidden="true"
              />
              <span>{concierge.title}</span>
            </h2>
          </div>

          <span
            className={`font-mono-tech inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium ${
              isPulsing
                ? "border-[#f8b07e]/45 bg-[#f8b07e]/15 text-[#f8b07e]"
                : "border-white/10 bg-white/[0.05] text-[#9eb4ff]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                isPulsing ? "animate-ping bg-[#f8b07e]" : "bg-[#9eb4ff]"
              }`}
            />
            {isPulsing ? concierge.statusPulsing : concierge.statusReady}
          </span>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[#94a3b8]">
          {concierge.subtitle}
        </p>

        {/* Quick prompt chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          {concierge.chips.map((chip) => {
            const active = selection?.chipId === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onMouseEnter={() => audioEngine.playHover()}
                onClick={() => {
                  setQueryInput(chip.label);
                  runQuery(chip.query, chip.id);
                }}
                className={`min-h-[44px] cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                  active
                    ? "border-[#f8b07e]/50 bg-[#f8b07e]/15 text-[#f5f4f0]"
                    : "border-white/10 bg-white/[0.04] text-[#cbd5e1] hover:border-white/25 hover:bg-white/[0.08] hover:text-[#f5f4f0]"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Free-text keyword search */}
        <form onSubmit={handleSubmit} className="mt-3.5 flex gap-2">
          <label htmlFor="concierge-query-input" className="sr-only">
            {concierge.placeholder}
          </label>
          <input
            id="concierge-query-input"
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder={concierge.placeholder}
            className="min-h-[44px] min-w-0 flex-1 rounded-full border border-white/12 bg-[#090d1a]/65 px-4 text-sm text-[#f5f4f0] placeholder:text-[#64748b] focus:border-[#9eb4ff]/60 focus:outline-none"
          />
          <button
            type="submit"
            aria-label={concierge.submitLabel}
            className="ivory-cta flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full"
          >
            <SendHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        {/* Curated Answer Card */}
        <div className="mt-5" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentAnswer.id}-${locale}-${isPulsing ? "p" : "r"}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.24 }}
              className="rounded-2xl border border-white/10 bg-[#090d1a]/55 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#9eb4ff]">
                  {currentAnswer.badge}
                </span>
                {currentAnswer.actionLabel && (
                  <button
                    type="button"
                    onClick={() => handleAction(currentAnswer)}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-[#f8b07e] transition-colors hover:bg-white/[0.06]"
                  >
                    <span>{currentAnswer.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <h3 className="font-serif-editorial mt-2 text-lg font-medium text-[#f5f4f0] sm:text-xl">
                {currentAnswer.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#cbd5e1]">
                {currentAnswer.summary}
              </p>

              <ul className="mt-3 space-y-2">
                {currentAnswer.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#cbd5e1] sm:text-[13px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#f8b07e] to-[#6f8cff]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
