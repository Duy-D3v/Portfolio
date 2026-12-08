"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Compass,
  Copy,
  Download,
  ExternalLink,
  Languages,
  Palette,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { Locale } from "@/data/portfolio";
import { GitHubIcon } from "@/components/icons/GitHubIcon";

interface CommandPaletteProps {
  open: boolean;
  locale: Locale;
  activeCoreThemeLabel: string;
  onClose: () => void;
  onNavigateHash: (hash: string) => void;
  onToggleLocale: () => void;
  onCycleCoreTheme: () => void;
  onCopyText: (value: string, toastMsg: string) => void;
}

type CommandGroupId = "navigate" | "actions" | "controls";

interface PaletteCommand {
  id: string;
  group: CommandGroupId;
  label: string;
  subtitle: string;
  keywords: string;
  shortcut?: string;
  icon: React.ReactNode;
  run: () => void;
}

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function PaletteDialog({
  locale,
  activeCoreThemeLabel,
  onClose,
  onNavigateHash,
  onToggleLocale,
  onCycleCoreTheme,
  onCopyText,
}: Omit<CommandPaletteProps, "open">) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const commands: PaletteCommand[] = useMemo(() => {
    const isVi = locale === "vi";
    const jump = (hash: string) => {
      onClose();
      onNavigateHash(hash);
    };

    return [
      {
        id: "nav-hero",
        group: "navigate",
        label: isVi ? "Hero — Đặng Hoàng Anh Duy" : "Hero — Đặng Hoàng Anh Duy",
        subtitle: "#top",
        keywords: "hero top overview home duy",
        icon: <Compass className="h-4 w-4 text-[#2dd4bf]" />,
        run: () => jump("#top"),
      },
      {
        id: "nav-about",
        group: "navigate",
        label: isVi ? "01 / Giới thiệu (About)" : "01 / About Me",
        subtitle: "#about",
        keywords: "about gioi thieu story uit portrait ledger",
        icon: <Compass className="h-4 w-4 text-[#38bdf8]" />,
        run: () => jump("#about"),
      },
      {
        id: "nav-merchant",
        group: "navigate",
        label: "Merchant AI Copilot",
        subtitle: isVi
          ? "Dự án 01 • MoMo Tech Contest 2026"
          : "Project 01 • MoMo Tech Contest 2026",
        keywords: "merchant ai copilot momo ocr vision fraud",
        icon: <Sparkles className="h-4 w-4 text-amber-300" />,
        run: () => jump("#project-merchant-ai-copilot"),
      },
      {
        id: "nav-studio",
        group: "navigate",
        label: "DuyDev Studio",
        subtitle: isVi
          ? "Dự án 02 • Docker & Tailscale Mesh"
          : "Project 02 • Docker & Tailscale Mesh",
        keywords: "duydev studio docker tailscale fastify nextjs",
        icon: <Sparkles className="h-4 w-4 text-sky-300" />,
        run: () => jump("#project-duydev-studio"),
      },
      {
        id: "nav-dandan",
        group: "navigate",
        label: "DanDan AI",
        subtitle: isVi
          ? "Dự án 03 • AI Healthcare & ONNX Redaction"
          : "Project 03 • AI Healthcare & ONNX Redaction",
        keywords: "dandan ai healthcare onnx medical privacy",
        icon: <Sparkles className="h-4 w-4 text-violet-300" />,
        run: () => jump("#project-dandan-ai"),
      },
      {
        id: "nav-skills",
        group: "navigate",
        label: isVi
          ? "Kỹ năng & Multi-Agent MCP"
          : "Skills & Multi-Agent MCP",
        subtitle: "#skills",
        keywords: "skills stack ky nang mcp agent python",
        icon: <Compass className="h-4 w-4 text-[#2dd4bf]" />,
        run: () => jump("#skills"),
      },
      {
        id: "nav-credentials",
        group: "navigate",
        label: isVi
          ? "Học vấn & Chứng chỉ (UIT 8.35)"
          : "Education & Certs (UIT 8.35)",
        subtitle: "#credentials",
        keywords: "education credentials uit gpa cert chung chi hoc van",
        icon: <Compass className="h-4 w-4 text-amber-300" />,
        run: () => jump("#credentials"),
      },
      {
        id: "nav-contact",
        group: "navigate",
        label: isVi ? "Liên hệ & CV" : "Contact & Resume",
        subtitle: "#contact",
        keywords: "contact email phone github lien he",
        icon: <Compass className="h-4 w-4 text-[#38bdf8]" />,
        run: () => jump("#contact"),
      },
      {
        id: "action-cv",
        group: "actions",
        label: isVi ? "Tải CV (PDF)" : "Download CV (PDF)",
        subtitle: "/DangHoangAnhDuy_CV.pdf",
        keywords: "download tai cv resume pdf",
        icon: <Download className="h-4 w-4 text-[#2dd4bf]" />,
        run: () => {
          const link = document.createElement("a");
          link.href = "/DangHoangAnhDuy_CV.pdf";
          link.download = "DangHoangAnhDuy_CV.pdf";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
      {
        id: "action-email",
        group: "actions",
        label: isVi ? "Sao chép Email" : "Copy Email",
        subtitle: "duydang.work.dev@gmail.com",
        keywords: "copy email mail contact duydang",
        icon: <Copy className="h-4 w-4 text-[#2dd4bf]" />,
        run: () => {
          onCopyText(
            "duydang.work.dev@gmail.com",
            isVi
              ? "Đã sao chép email: duydang.work.dev@gmail.com"
              : "Copied email: duydang.work.dev@gmail.com"
          );
          onClose();
        },
      },
      {
        id: "action-phone",
        group: "actions",
        label: isVi ? "Sao chép Số điện thoại" : "Copy Phone",
        subtitle: "0356 999 730",
        keywords: "copy phone so dien thoai tel 0356",
        icon: <Copy className="h-4 w-4 text-[#38bdf8]" />,
        run: () => {
          onCopyText(
            "0356 999 730",
            isVi
              ? "Đã sao chép số điện thoại: 0356 999 730"
              : "Copied phone: 0356 999 730"
          );
          onClose();
        },
      },
      {
        id: "action-github",
        group: "actions",
        label: isVi ? "Mở GitHub (Duy-D3v)" : "Open GitHub (Duy-D3v)",
        subtitle: "https://github.com/Duy-D3v",
        keywords: "open github Duy-D3v code repo",
        icon: <GitHubIcon className="h-4 w-4 text-[#f8fafc]" />,
        run: () => {
          window.open("https://github.com/Duy-D3v", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-studio",
        group: "actions",
        label: isVi
          ? "Mở DuyDev Studio (studio.duydev.cloud)"
          : "Open DuyDev Studio (studio.duydev.cloud)",
        subtitle: "https://studio.duydev.cloud",
        keywords: "open duydev studio live url cloud",
        icon: <ExternalLink className="h-4 w-4 text-sky-300" />,
        run: () => {
          window.open("https://studio.duydev.cloud", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "ctrl-locale",
        group: "controls",
        label: isVi ? "Chuyển ngôn ngữ (VI ↔ EN)" : "Switch Language (VI ↔ EN)",
        subtitle: isVi ? "Hiện tại: Tiếng Việt (VI)" : "Current: English (EN)",
        keywords: "switch language ngon ngu vietnamese english vi en",
        shortcut: locale.toUpperCase(),
        icon: <Languages className="h-4 w-4 text-[#fbbf24]" />,
        run: () => {
          onToggleLocale();
          onClose();
        },
      },
      {
        id: "ctrl-theme",
        group: "controls",
        label: isVi
          ? "Đổi bảng màu Lõi 3D (Cycle Theme)"
          : "Cycle 3D Core Accent Theme",
        subtitle: isVi
          ? `Đang chọn: ${activeCoreThemeLabel}`
          : `Active: ${activeCoreThemeLabel}`,
        keywords: "cycle 3d core accent theme color orb cyan emerald violet",
        shortcut: activeCoreThemeLabel,
        icon: <Palette className="h-4 w-4 text-violet-300" />,
        run: () => {
          onCycleCoreTheme();
        },
      },
    ];
  }, [
    locale,
    activeCoreThemeLabel,
    onClose,
    onNavigateHash,
    onCopyText,
    onToggleLocale,
    onCycleCoreTheme,
  ]);

  const filtered = useMemo(() => {
    const q = normalizeSearch(query.trim());
    if (!q) return commands;
    return commands.filter((cmd) => {
      const haystack = normalizeSearch(
        `${cmd.label} ${cmd.subtitle} ${cmd.keywords}`
      );
      return haystack.includes(q);
    });
  }, [commands, query]);

  const safeIndex =
    filtered.length === 0 ? -1 : Math.min(selectedIndex, filtered.length - 1);

  useEffect(() => {
    if (safeIndex < 0) return;
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-palette-idx="${safeIndex}"]`
    );
    el?.scrollIntoView({ block: "nearest" });
  }, [safeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex(
          (prev) => (prev - 1 + filtered.length) % filtered.length
        );
      }
      return;
    }
    if (e.key === "Enter" && safeIndex >= 0) {
      e.preventDefault();
      filtered[safeIndex]?.run();
    }
  };

  const groupLabels: Record<CommandGroupId, string> =
    locale === "vi"
      ? {
          navigate: "Điều hướng",
          actions: "Thao tác nhanh",
          controls: "Điều khiển trực tiếp",
        }
      : {
          navigate: "Navigate",
          actions: "Quick Actions",
          controls: "Live Controls",
        };

  const grouped: { group: CommandGroupId; items: { cmd: PaletteCommand; flatIdx: number }[] }[] = [];
  filtered.forEach((cmd, flatIdx) => {
    let bucket = grouped.find((g) => g.group === cmd.group);
    if (!bucket) {
      bucket = { group: cmd.group, items: [] };
      grouped.push(bucket);
    }
    bucket.items.push({ cmd, flatIdx });
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-label={locale === "vi" ? "Bảng lệnh nhanh" : "Command palette"}
      data-testid="command-palette"
      className="fixed inset-0 z-[10000] flex items-start justify-center px-4 pt-[12vh] sm:px-6 sm:pt-[14vh]"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#03060f]/75 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-white/14 bg-[#0a0f1c]/95 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.92)] backdrop-blur-2xl"
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5">
          <Search className="h-4 w-4 shrink-0 text-[#2dd4bf]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder={
              locale === "vi"
                ? "Tìm dự án, kỹ năng, tải CV, hoặc đổi theme 3D..."
                : "Jump to section, download CV, copy contact, or cycle 3D theme..."
            }
            aria-label={locale === "vi" ? "Tìm kiếm lệnh" : "Search commands"}
            className="w-full bg-transparent text-sm text-[#f8fafc] placeholder:text-[#94a3b8] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === "vi" ? "Đóng bảng lệnh" : "Close command palette"}
            className="flex min-h-[34px] min-w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#cbd5e1] transition-colors hover:text-[#f8fafc]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Command List */}
        <div
          ref={listRef}
          role="listbox"
          className="max-h-[54vh] overflow-y-auto p-2.5 sm:p-3"
        >
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#94a3b8]">
              {locale === "vi"
                ? `Không tìm thấy lệnh khớp với “${query}”.`
                : `No commands matched “${query}”.`}
            </div>
          ) : (
            <div className="space-y-3">
              {grouped.map((bucket) => (
                <div key={bucket.group}>
                  <p className="font-mono-tech px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94a3b8]">
                    {groupLabels[bucket.group]}
                  </p>
                  <div className="space-y-1">
                    {bucket.items.map(({ cmd, flatIdx }) => {
                      const active = flatIdx === safeIndex;
                      return (
                        <button
                          key={cmd.id}
                          type="button"
                          role="option"
                          aria-selected={active}
                          data-palette-idx={flatIdx}
                          onMouseEnter={() => setSelectedIndex(flatIdx)}
                          onClick={() => cmd.run()}
                          className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3.5 py-2 text-left transition-colors ${
                            active
                              ? "border border-[#2dd4bf]/45 bg-[#2dd4bf]/14 text-[#f8fafc]"
                              : "border border-transparent text-[#cbd5e1] hover:bg-white/[0.05]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#060913]/85">
                              {cmd.icon}
                            </span>
                            <div className="min-w-0">
                              <span className="block truncate text-sm font-medium text-[#f8fafc]">
                                {cmd.label}
                              </span>
                              <span className="font-mono-tech block truncate text-[11px] text-[#94a3b8]">
                                {cmd.subtitle}
                              </span>
                            </div>
                          </div>
                          {cmd.shortcut && (
                            <span className="font-mono-tech shrink-0 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-[#e2e8f0]">
                              {cmd.shortcut}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="font-mono-tech flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#060913]/80 px-4 py-2.5 text-[11px] text-[#94a3b8] sm:px-5">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 text-[#f8fafc]">
                ↑↓
              </kbd>{" "}
              {locale === "vi" ? "Chọn" : "Navigate"}
            </span>
            <span>
              <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 text-[#f8fafc]">
                ↵
              </kbd>{" "}
              {locale === "vi" ? "Thực thi" : "Execute"}
            </span>
            <span>
              <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 text-[#f8fafc]">
                Esc
              </kbd>{" "}
              {locale === "vi" ? "Đóng" : "Close"}
            </span>
          </div>
          <span className="text-[#2dd4bf]">DuyDev.</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CommandPalette({ open, ...rest }: CommandPaletteProps) {
  return (
    <AnimatePresence>
      {open && <PaletteDialog key="palette-open" {...rest} />}
    </AnimatePresence>
  );
}
