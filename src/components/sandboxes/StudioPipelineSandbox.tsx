"use client";

import { useEffect, useRef, useState } from "react";
import { Activity, ArrowRight, Server } from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";

interface StudioPipelineSandboxProps {
  copy: PortfolioDictionary["projectsSection"]["studioSandbox"];
}

export function StudioPipelineSandbox({ copy }: StudioPipelineSandboxProps) {
  const [activeId, setActiveId] = useState(copy.workloads[0].id);
  const [activeHop, setActiveHop] = useState<number>(4);
  const timerRef = useRef<number | null>(null);

  const selected =
    copy.workloads.find((w) => w.id === activeId) ?? copy.workloads[0];

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const runWorkload = (id: string) => {
    setActiveId(id);
    setActiveHop(0);
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }
    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step >= copy.nodes.length - 1) {
        setActiveHop(copy.nodes.length - 1);
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      } else {
        setActiveHop(step);
      }
    }, 150);
  };

  return (
    <div className="obsidian-glass border-sky-400/20 bg-[#081020]/88 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-300">
          <Server className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.badge}</span>
        </span>
        <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5 text-[11px] text-sky-200">
          <Activity className="h-3 w-3" aria-hidden="true" />
          <span>{selected.latency}</span>
        </span>
      </div>

      {/* 4 clickable workload pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {copy.workloads.map((w) => {
          const isCurrent = w.id === activeId;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => runWorkload(w.id)}
              aria-pressed={isCurrent}
              className={`min-h-[40px] cursor-pointer rounded-full border px-3 text-xs font-medium transition-all ${
                isCurrent
                  ? "border-sky-400/55 bg-sky-500/20 text-[#f8fafc] shadow-[0_0_16px_rgba(56,189,248,0.25)]"
                  : "border-white/10 bg-white/[0.04] text-[#cbd5e1] hover:border-white/25 hover:text-[#f8fafc]"
              }`}
            >
              {w.label}
            </button>
          );
        })}
      </div>

      {/* 5-node Visual Pipeline */}
      <div className="mt-4 rounded-2xl border border-white/10 bg-[#050913]/90 p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {copy.nodes.map((node, idx) => {
            const lit = idx <= activeHop;
            const current = idx === activeHop;
            return (
              <div key={node} className="flex items-center gap-1.5">
                <span
                  className={`font-mono-tech rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-all duration-200 ${
                    current
                      ? "border-sky-300 bg-sky-400/25 text-white shadow-[0_0_14px_rgba(56,189,248,0.45)]"
                      : lit
                      ? "border-sky-400/35 bg-sky-500/10 text-sky-200"
                      : "border-white/10 bg-white/[0.03] text-[#64748b]"
                  }`}
                >
                  {node}
                </span>
                {idx < copy.nodes.length - 1 && (
                  <ArrowRight
                    className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                      idx < activeHop ? "text-sky-300" : "text-white/20"
                    }`}
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#cbd5e1]">
          {selected.routeNote}
        </p>
      </div>

      {/* Live Telemetry Output */}
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-[#050811] px-3 py-2">
          <span className="font-mono-tech block text-[10px] uppercase tracking-wider text-[#94a3b8]">
            Runtime Status
          </span>
          <span className="font-mono-tech mt-0.5 block text-xs font-medium text-emerald-300">
            {selected.status}
          </span>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#050811] px-3 py-2">
          <span className="font-mono-tech block text-[10px] uppercase tracking-wider text-[#94a3b8]">
            Artifact Output
          </span>
          <span className="font-mono-tech mt-0.5 block text-xs font-medium text-sky-200">
            {selected.output}
          </span>
        </div>
      </div>
    </div>
  );
}
