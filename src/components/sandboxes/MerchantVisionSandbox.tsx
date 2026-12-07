"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, ScanEye } from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";

interface MerchantVisionSandboxProps {
  copy: PortfolioDictionary["projectsSection"]["merchantSandbox"];
}

type ReceiptMode = "authentic" | "tampered";

export function MerchantVisionSandbox({ copy }: MerchantVisionSandboxProps) {
  const [mode, setMode] = useState<ReceiptMode>("authentic");
  const [scanning, setScanning] = useState(false);
  const [scannedMode, setScannedMode] = useState<ReceiptMode | null>("authentic");
  const timerRef = useRef<number | null>(null);
  const tokenRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerScan = (targetMode = mode) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    const token = ++tokenRef.current;
    setScanning(true);
    timerRef.current = window.setTimeout(() => {
      if (token !== tokenRef.current) return;
      setScannedMode(targetMode);
      setScanning(false);
    }, 680);
  };

  const handleSelectMode = (next: ReceiptMode) => {
    setMode(next);
    triggerScan(next);
  };

  const isTampered = mode === "tampered";
  const resultIsTampered = scannedMode === "tampered";

  return (
    <div className="obsidian-glass border-amber-400/20 bg-[#0c111e]/85 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
          <ScanEye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.badge}</span>
        </span>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => handleSelectMode("authentic")}
            aria-pressed={mode === "authentic"}
            className={`min-h-[36px] cursor-pointer rounded-full border px-3 text-[11px] font-medium transition-colors ${
              mode === "authentic"
                ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                : "border-white/10 bg-white/[0.04] text-[#94a3b8] hover:text-[#f8fafc]"
            }`}
          >
            {copy.authenticLabel}
          </button>
          <button
            type="button"
            onClick={() => handleSelectMode("tampered")}
            aria-pressed={mode === "tampered"}
            className={`min-h-[36px] cursor-pointer rounded-full border px-3 text-[11px] font-medium transition-colors ${
              mode === "tampered"
                ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                : "border-white/10 bg-white/[0.04] text-[#94a3b8] hover:text-[#f8fafc]"
            }`}
          >
            {copy.tamperedLabel}
          </button>
        </div>
      </div>

      {/* Mini Bank Transfer Receipt Card */}
      <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/12 bg-[#060913]/90 p-4">
        {scanning && (
          <div
            aria-hidden="true"
            className="scan-laser-line pointer-events-none absolute inset-x-0 z-10 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_16px_rgba(251,191,36,0.95)]"
          />
        )}

        <div className="flex items-center justify-between text-[11px] text-[#94a3b8]">
          <span>{copy.bankHeader}</span>
          <span className="font-mono-tech tabular-nums">
            {isTampered ? "14:22:09 • 18/11" : "14:20:41 • 18/11"}
          </span>
        </div>

        <div className="mt-2.5 flex items-baseline justify-between gap-2">
          <span
            className={`font-mono-tech tabular-nums text-2xl font-bold ${
              isTampered ? "tracking-wider text-amber-300" : "text-[#f8fafc]"
            }`}
          >
            {isTampered ? "1.500.000 đ" : "450.000 đ"}
          </span>
          <span className="font-mono-tech text-[11px] text-[#94a3b8]">
            {isTampered ? "FT263228810*" : "FT2632288104"}
          </span>
        </div>

        <p className="mt-1.5 text-xs text-[#cbd5e1]">
          <span className="text-[#94a3b8]">{copy.senderLabel}: </span>
          <span>DON HANG #A204 COFFEE</span>
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => triggerScan(mode)}
          disabled={scanning}
          className="alabaster-cta flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold disabled:opacity-70"
        >
          <ScanEye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{scanning ? copy.scanningBtn : copy.scanBtn}</span>
        </button>

        {scannedMode && !scanning && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${
              resultIsTampered
                ? "border-rose-400/40 bg-rose-500/15 text-rose-200"
                : "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
            }`}
          >
            {resultIsTampered ? (
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {resultIsTampered ? copy.verdictForgery : copy.verdictVerified}
            </span>
          </span>
        )}
      </div>

      {/* Extracted Structured JSON */}
      <pre className="font-mono-tech mt-3 overflow-x-auto rounded-xl border border-white/10 bg-[#050811] p-3 text-[11px] leading-relaxed text-[#cbd5e1]">
        {scannedMode
          ? JSON.stringify(
              resultIsTampered
                ? {
                    amount: "1500000",
                    txn_id: "FT263228810*",
                    timestamp: "2026-11-18T14:22:09+07:00",
                    pixel_tamper_score: 0.91,
                    anomaly: "digit_kerning_and_exif_mismatch",
                  }
                : {
                    amount: "450000",
                    txn_id: "FT2632288104",
                    timestamp: "2026-11-18T14:20:41+07:00",
                    pixel_tamper_score: 0.03,
                    status: "VERIFIED",
                  },
              null,
              2
            )
          : copy.idleHint}
      </pre>
    </div>
  );
}
