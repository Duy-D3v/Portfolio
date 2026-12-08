"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  FileText,
  Lock,
  Receipt,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type {
  Locale,
  PortfolioDictionary,
  ProjectItem,
} from "@/data/portfolio";
import { MerchantVisionSandbox } from "@/components/sandboxes/MerchantVisionSandbox";
import { StudioPipelineSandbox } from "@/components/sandboxes/StudioPipelineSandbox";
import { DanDanOnnxSandbox } from "@/components/sandboxes/DanDanOnnxSandbox";

interface ProjectBrowserStageProps {
  project: ProjectItem;
  hasPreviewImage: boolean;
  section: PortfolioDictionary["projectsSection"];
  locale: Locale;
}

function MerchantPreviewMockup({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  return (
    <div className="flex h-full min-h-[290px] flex-col justify-between bg-[radial-gradient(circle_at_85%_15%,rgba(251,191,36,0.12),transparent_48%),linear-gradient(160deg,#0c1324_0%,#070b16_100%)] p-4 sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300">
            <Receipt className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#f8fafc]">
              Merchant Copilot
            </p>
            <p className="font-mono-tech text-[10px] text-[#94a3b8]">
              {isVi ? "Ca bán hàng hôm nay • 42 đơn" : "Today's Shift • 42 Orders"}
            </p>
          </div>
        </div>
        <span className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-medium text-emerald-200">
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          {isVi ? "AI Vision Sẵn sàng" : "AI Vision Online"}
        </span>
      </div>

      <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-[#0b1120]/90 p-3.5">
          <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#94a3b8]">
            {isVi ? "Đơn đa phương thức" : "Multimodal Intake"}
          </p>
          <div className="mt-2.5 space-y-2 text-xs">
            <div className="flex items-center justify-between text-[#e2e8f0]">
              <span>2× Cà phê sữa đá</span>
              <span className="font-mono-tech tabular-nums text-[#f8fafc]">
                58.000đ
              </span>
            </div>
            <div className="flex items-center justify-between text-[#e2e8f0]">
              <span>1× Trà đào cam sả</span>
              <span className="font-mono-tech tabular-nums text-[#f8fafc]">
                45.000đ
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-semibold text-amber-300">
              <span>{isVi ? "Tổng cần thu" : "Total Due"}</span>
              <span className="font-mono-tech tabular-nums">103.000đ</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.06] p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-emerald-300">
              {isVi ? "Biên lai hợp lệ" : "Verified Transfer"}
            </span>
            <span className="font-mono-tech tabular-nums text-[10px] text-emerald-200">
              99.4% conf
            </span>
          </div>
          <p className="font-mono-tech tabular-nums mt-2 text-lg font-semibold text-[#f8fafc]">
            +103,000 VND
          </p>
          <p className="font-mono-tech mt-1 text-[11px] text-[#cbd5e1]">
            TXN: FT2611148921 • Vietcombank
          </p>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {isVi
                ? "Khớp chữ ký thời gian thực"
                : "Metadata & font integrity passed"}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#94a3b8]">
        <span>Next.js • Supabase Realtime • AI Vision OCR</span>
        <span className="font-mono-tech text-amber-300">MoMo Tech Contest 2026</span>
      </div>
    </div>
  );
}

function StudioPreviewMockup({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  return (
    <div className="flex h-full min-h-[290px] flex-col justify-between bg-[radial-gradient(circle_at_15%_15%,rgba(56,189,248,0.14),transparent_48%),linear-gradient(160deg,#0b1325_0%,#070b16_100%)] p-4 sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-400/15 text-sky-300">
            <FileText className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#f8fafc]">
              DuyDev Studio
            </p>
            <p className="font-mono-tech text-[10px] text-[#94a3b8]">
              {isVi ? "65+ Công cụ Tài liệu & Media" : "65+ Document & Media Suites"}
            </p>
          </div>
        </div>
        <span className="font-mono-tech rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-1 text-[10px] text-sky-200">
          Ubuntu • Tailscale Mesh
        </span>
      </div>

      <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="space-y-1.5 rounded-xl border border-white/10 bg-[#080e1d] p-3 text-xs sm:col-span-4">
          {[
            { label: "PDF Compress", active: true },
            { label: "65+ Format Convert", active: false },
            { label: "QR Gen / Scan", active: false },
            { label: "Media FFmpeg", active: false },
          ].map((item) => (
            <div
              key={item.label}
              className={`rounded-lg px-2.5 py-1.5 font-mono-tech text-[11px] ${
                item.active
                  ? "bg-sky-400/15 font-semibold text-sky-200"
                  : "text-[#94a3b8]"
              }`}
            >
              {item.label}
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b1120]/90 p-3.5 sm:col-span-8">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#f8fafc]">
              {isVi ? "Hàng đợi Worker Docker" : "Isolated Docker Queue"}
            </span>
            <span className="font-mono-tech text-[10px] text-emerald-300">
              3 workers healthy
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {[
              { name: "merged_pitch_deck.pdf", meta: "142ms • -58% size", state: "AES-256" },
              { name: "medical_report.docx → .pdf", meta: "218ms • LibreOffice", state: "Done" },
            ].map((job) => (
              <div
                key={job.name}
                className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono-tech text-[11px] text-[#f8fafc]">
                    {job.name}
                  </p>
                  <p className="text-[10px] text-[#94a3b8]">{job.meta}</p>
                </div>
                <span className="font-mono-tech shrink-0 rounded-full bg-sky-400/15 px-2 py-0.5 text-[10px] text-sky-200">
                  {job.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#94a3b8]">
        <span>Fastify API • Redis Queue • Python PyMuPDF</span>
        <span className="font-mono-tech text-sky-300">Self-Hosted Production</span>
      </div>
    </div>
  );
}

function DanDanPreviewMockup({ locale }: { locale: Locale }) {
  const isVi = locale === "vi";
  return (
    <div className="flex h-full min-h-[290px] flex-col justify-between bg-[radial-gradient(circle_at_80%_20%,rgba(167,139,250,0.16),transparent_48%),linear-gradient(160deg,#0d1226_0%,#070b16_100%)] p-4 sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-400/15 text-violet-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#f8fafc]">DanDan AI</p>
            <p className="font-mono-tech text-[10px] text-[#94a3b8]">
              {isVi ? "Lớp bảo vệ PII cục bộ trên trình duyệt" : "Browser-Local ONNX Shield"}
            </p>
          </div>
        </div>
        <span className="font-mono-tech rounded-full border border-violet-400/35 bg-violet-500/15 px-2.5 py-1 text-[10px] text-violet-200">
          0ms Cloud Leak
        </span>
      </div>

      <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-violet-400/25 bg-violet-500/[0.06] p-3.5">
          <p className="font-mono-tech text-[10px] uppercase tracking-wider text-violet-300">
            ONNX Edge Redaction
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#e2e8f0]">
            {isVi ? (
              <>
                “Nhắc <span className="rounded bg-violet-400/20 px-1 text-violet-200">[PERSON]</span> họp lúc 09:30 thứ Sáu qua{" "}
                <span className="rounded bg-violet-400/20 px-1 text-violet-200">[EMAIL]</span>.”
              </>
            ) : (
              <>
                “Remind <span className="rounded bg-violet-400/20 px-1 text-violet-200">[PERSON]</span> for 09:30 Fri sync via{" "}
                <span className="rounded bg-violet-400/20 px-1 text-violet-200">[EMAIL]</span>.”
              </>
            )}
          </p>
          <p className="font-mono-tech mt-2.5 text-[10px] text-emerald-300">
            {isVi ? "✓ Sẵn sàng gửi Gemini API an toàn" : "✓ Sanitized before Gemini API"}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0b1120]/90 p-3.5">
          <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#94a3b8]">
            <Calendar className="h-3 w-3 text-fuchsia-300" aria-hidden="true" />
            <span>Google Calendar & OCR</span>
          </div>
          <div className="mt-2.5 space-y-2 text-xs">
            <div className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5 text-[#f8fafc]">
              09:30 • AI Healthcare Sync
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5 text-[#cbd5e1]">
              <span>{isVi ? "Hóa đơn OCR hôm nay" : "Today OCR Expense"}</span>
              <span className="font-mono-tech tabular-nums text-violet-300">
                342.000đ
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#94a3b8]">
        <span>ONNX Runtime Web • Supabase • Google OAuth</span>
        <span className="font-mono-tech text-violet-300">Privacy-First Assistant</span>
      </div>
    </div>
  );
}

export function ProjectBrowserStage({
  project,
  hasPreviewImage,
  section,
  locale,
}: ProjectBrowserStageProps) {
  const [tab, setTab] = useState<"preview" | "demo">("preview");
  const [imgFailed, setImgFailed] = useState(false);

  const showImage = hasPreviewImage && !imgFailed;

  return (
    <div
      data-sandbox="true"
      className="group/stage overflow-hidden rounded-2xl border border-white/12 bg-[#080d1a]/90 shadow-[0_28px_70px_-24px_rgba(2,6,16,0.92)] backdrop-blur-xl"
    >
      {/* Sleek macOS / Browser Chrome Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#050811]/90 px-3.5 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="live"
            className="font-mono-tech flex min-w-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#cbd5e1] transition-colors hover:border-[#2dd4bf]/45 hover:text-[#f8fafc]"
          >
            <Lock className="h-2.5 w-2.5 shrink-0 text-[#2dd4bf]" aria-hidden="true" />
            <span className="truncate">{project.displayHost}</span>
          </a>
        </div>

        {/* Segmented Tab Switch: Product Preview vs Interactive Demo */}
        <div
          role="tablist"
          aria-label={`${project.title} view switcher`}
          className="flex shrink-0 items-center rounded-full border border-white/10 bg-[#0a1020] p-0.5"
        >
          {(
            [
              { id: "preview", label: section.previewTabLabel },
              { id: "demo", label: section.demoTabLabel },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`relative min-h-[32px] cursor-pointer rounded-full px-3 text-[11px] font-medium transition-colors sm:text-xs ${
                  active ? "text-[#f8fafc]" : "text-[#94a3b8] hover:text-[#f8fafc]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`stage-tab-${project.id}`}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-white/14 bg-white/[0.11]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Body */}
      {tab === "preview" ? (
        <div className="relative overflow-hidden">
          {showImage ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060913]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.previewImage}
                alt={project.title}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/stage:scale-[1.02]"
              />
            </div>
          ) : (
            <div className="transition-transform duration-500 ease-out group-hover/stage:scale-[1.01]">
              {project.themeKey === "merchant" && (
                <MerchantPreviewMockup locale={locale} />
              )}
              {project.themeKey === "studio" && (
                <StudioPreviewMockup locale={locale} />
              )}
              {project.themeKey === "dandan" && (
                <DanDanPreviewMockup locale={locale} />
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="p-2.5 sm:p-4">
          {project.themeKey === "merchant" && (
            <MerchantVisionSandbox copy={section.merchantSandbox} />
          )}
          {project.themeKey === "studio" && (
            <StudioPipelineSandbox copy={section.studioSandbox} />
          )}
          {project.themeKey === "dandan" && (
            <DanDanOnnxSandbox copy={section.dandanSandbox} />
          )}
        </div>
      )}
    </div>
  );
}
