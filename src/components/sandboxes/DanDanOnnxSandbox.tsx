"use client";

import { useState } from "react";
import { Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";

interface DanDanOnnxSandboxProps {
  copy: PortfolioDictionary["projectsSection"]["dandanSandbox"];
}

export function DanDanOnnxSandbox({ copy }: DanDanOnnxSandboxProps) {
  const [selectedId, setSelectedId] = useState(copy.samples[0].id);

  const active =
    copy.samples.find((s) => s.id === selectedId) ?? copy.samples[0];

  const isHighRisk = active.riskLevel === "high";

  return (
    <div className="obsidian-glass border-violet-400/25 bg-[#0b0c1e]/88 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-violet-300">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.badge}</span>
        </span>
        <span className="font-mono-tech rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
          {copy.zeroLeakBadge}
        </span>
      </div>

      {/* Sample message selector pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {copy.samples.map((sample) => {
          const isCurrent = sample.id === active.id;
          return (
            <button
              key={sample.id}
              type="button"
              onClick={() => setSelectedId(sample.id)}
              aria-pressed={isCurrent}
              className={`min-h-[40px] cursor-pointer rounded-full border px-3 text-xs font-medium transition-all ${
                isCurrent
                  ? "border-violet-400/55 bg-violet-500/20 text-[#f8fafc] shadow-[0_0_16px_rgba(167,139,250,0.28)]"
                  : "border-white/10 bg-white/[0.04] text-[#cbd5e1] hover:border-white/25 hover:text-[#f8fafc]"
              }`}
            >
              {sample.chip}
            </button>
          );
        })}
      </div>

      {/* Raw vs Redacted comparison */}
      <div className="mt-4 space-y-2.5">
        <div className="rounded-xl border border-white/10 bg-[#050811] p-3">
          <span className="font-mono-tech block text-[10px] uppercase tracking-wider text-[#94a3b8]">
            Input (Browser Local Buffer)
          </span>
          <p className="mt-1 text-xs leading-relaxed text-[#cbd5e1]">
            {active.rawText}
          </p>
        </div>

        <div className="rounded-xl border border-violet-400/25 bg-violet-950/25 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-violet-300">
              ONNX Token Anonymizer
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                isHighRisk
                  ? "bg-rose-500/20 text-rose-200"
                  : "bg-emerald-500/20 text-emerald-200"
              }`}
            >
              {isHighRisk ? (
                <ShieldAlert className="h-3 w-3" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              )}
              <span>{active.riskBadge}</span>
            </span>
          </div>
          <p className="font-mono-tech mt-1.5 text-xs leading-relaxed text-[#f8fafc]">
            {active.redactedText}
          </p>
        </div>
      </div>

      {/* Risk meter + sanitized payload */}
      <div className="mt-3 rounded-xl border border-white/10 bg-[#050811] p-3">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-[#94a3b8]">{copy.riskLabel}</span>
          <span
            className={`font-mono-tech tabular-nums font-semibold ${
              isHighRisk ? "text-rose-300" : "text-emerald-300"
            }`}
          >
            {active.riskScore}%
          </span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            style={{ width: `${active.riskScore}%` }}
            className={`h-full rounded-full transition-all duration-300 ${
              isHighRisk
                ? "bg-gradient-to-r from-amber-400 to-rose-500"
                : "bg-gradient-to-r from-teal-400 to-emerald-400"
            }`}
          />
        </div>

        <p className="font-mono-tech mt-2.5 text-[10px] uppercase tracking-wider text-[#94a3b8]">
          {copy.sanitizedLabel}
        </p>
        <code className="font-mono-tech mt-1 block overflow-x-auto text-[11px] text-violet-200">
          {active.geminiPayload}
        </code>
      </div>
    </div>
  );
}
