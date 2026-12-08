"use client";

import dynamic from "next/dynamic";
import Lenis from "lenis";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  type Locale,
  PORTFOLIO_DATA,
  type SectionThemeKey,
} from "@/data/portfolio";
import {
  sceneSignals,
  setCoreThemeOverride,
  setMobileSignal,
  setModalOpenSignal,
  setPointerCoords,
  setReducedMotionSignal,
  setScrollProgress,
  setScrollVelocity,
  setSectionThemeIndex,
  triggerImpulse,
} from "@/lib/sceneSignals";
import type { AvailableAssets } from "@/app/page";
import { FloatingNav } from "./FloatingNav";
import { HeroAct } from "./HeroAct";
import { AboutAct } from "./AboutAct";
import { ProjectsAct } from "./ProjectsAct";
import { ProjectModal } from "./ProjectModal";
import { SkillsAct } from "./SkillsAct";
import { CredentialsAct } from "./CredentialsAct";
import { ContactFinaleAct } from "./ContactFinaleAct";
import { ToastBanner } from "./ui/ToastBanner";
import { MorphingCursor } from "./ui/MorphingCursor";
import { DotGridMask } from "./ui/DotGridMask";
import { TechVelocityMarquee } from "./ui/TechVelocityMarquee";
import { CommandPalette } from "./ui/CommandPalette";

const SpatialCoreScene = dynamic(
  () =>
    import("@/components/scene/SpatialCoreScene").then(
      (mod) => mod.SpatialCoreScene
    ),
  { ssr: false }
);

const THEME_TO_INDEX: Record<SectionThemeKey, number> = {
  hero: 0,
  about: 7,
  merchant: 1,
  studio: 2,
  dandan: 3,
  skills: 4,
  credentials: 5,
  contact: 6,
};

const AMBIENT_WASHES: Record<SectionThemeKey, string> = {
  hero: "radial-gradient(54% 48% at 72% 45%, rgba(45,212,191,0.11) 0%, transparent 68%), radial-gradient(42% 40% at 56% 52%, rgba(251,191,36,0.06) 0%, transparent 70%)",
  about:
    "radial-gradient(50% 45% at 22% 42%, rgba(45,212,191,0.08) 0%, transparent 68%), radial-gradient(45% 45% at 78% 60%, rgba(251,191,36,0.06) 0%, transparent 70%)",
  merchant:
    "radial-gradient(54% 48% at 74% 46%, rgba(245,158,11,0.12) 0%, transparent 68%), radial-gradient(45% 45% at 24% 62%, rgba(52,211,153,0.08) 0%, transparent 70%)",
  studio:
    "radial-gradient(54% 48% at 26% 48%, rgba(56,189,248,0.12) 0%, transparent 68%), radial-gradient(45% 45% at 76% 58%, rgba(96,165,250,0.08) 0%, transparent 70%)",
  dandan:
    "radial-gradient(54% 48% at 72% 48%, rgba(167,139,250,0.12) 0%, transparent 68%), radial-gradient(45% 45% at 24% 58%, rgba(244,114,182,0.08) 0%, transparent 70%)",
  skills:
    "radial-gradient(56% 50% at 50% 48%, rgba(45,212,191,0.10) 0%, transparent 70%), radial-gradient(42% 42% at 82% 72%, rgba(56,189,248,0.07) 0%, transparent 70%)",
  credentials:
    "radial-gradient(54% 48% at 24% 46%, rgba(251,191,36,0.09) 0%, transparent 68%), radial-gradient(45% 45% at 78% 64%, rgba(96,165,250,0.09) 0%, transparent 70%)",
  contact:
    "radial-gradient(54% 48% at 50% 62%, rgba(45,212,191,0.10) 0%, transparent 70%), radial-gradient(42% 42% at 28% 36%, rgba(251,191,36,0.06) 0%, transparent 70%)",
};

const GRID_ACCENTS: Record<SectionThemeKey, string> = {
  hero: "rgba(45, 212, 191, 0.95)",
  about: "rgba(45, 212, 191, 0.9)",
  merchant: "rgba(251, 191, 36, 0.95)",
  studio: "rgba(56, 189, 248, 0.95)",
  dandan: "rgba(167, 139, 250, 0.95)",
  skills: "rgba(45, 212, 191, 0.95)",
  credentials: "rgba(251, 191, 36, 0.92)",
  contact: "rgba(45, 212, 191, 0.95)",
};

const CORE_THEME_LABELS = ["Cyan-Amber", "Emerald-Gold", "Violet-Indigo"] as const;
const CORE_THEME_GRID_COLORS = [
  "rgba(45, 212, 191, 0.95)",
  "rgba(52, 211, 153, 0.95)",
  "rgba(167, 139, 250, 0.95)",
] as const;

const INTERACTIVE_CLICK_SELECTOR =
  "a, button, input, textarea, select, label, [role='button'], [role='dialog'], [role='listbox'], [data-interactive='true'], [data-sandbox='true']";

interface PortfolioExperienceProps {
  availableAssets: AvailableAssets;
}

export function PortfolioExperience({
  availableAssets,
}: PortfolioExperienceProps) {
  const [locale, setLocale] = useState<Locale>("vi");
  const [activeTheme, setActiveTheme] = useState<SectionThemeKey>("hero");
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [coreThemePreset, setCoreThemePreset] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const modalOpenRef = useRef(false);

  const dictionary = PORTFOLIO_DATA[locale];

  const activeProject = useMemo(
    () =>
      dictionary.projects.find((item) => item.id === activeProjectId) ?? null,
    [dictionary.projects, activeProjectId]
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const isAnyModalOpen = Boolean(activeProjectId || paletteOpen);
    modalOpenRef.current = isAnyModalOpen;
    setModalOpenSignal(isAnyModalOpen);
    if (isAnyModalOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [activeProjectId, paletteOpen]);

  useEffect(() => {
    setCoreThemeOverride(coreThemePreset ?? -1);
  }, [coreThemePreset]);

  useEffect(() => {
    setSectionThemeIndex(THEME_TO_INDEX[activeTheme]);
  }, [activeTheme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotionSignal(mediaQuery.matches);
    const syncMobile = () => setMobileSignal(window.innerWidth < 768);
    syncMotion();
    syncMobile();

    let velIdleTimer: number | null = null;
    const scheduleVelZero = () => {
      if (velIdleTimer !== null) window.clearTimeout(velIdleTimer);
      velIdleTimer = window.setTimeout(() => {
        setScrollVelocity(0);
        velIdleTimer = null;
      }, 120);
    };

    const updateNativeScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(window.scrollY / maxScroll);
    };

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!mediaQuery.matches) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;
      lenis.on(
        "scroll",
        ({ progress, velocity }: { progress: number; velocity: number }) => {
          setScrollProgress(progress);
          setScrollVelocity(velocity);
          scheduleVelZero();
        }
      );
      const rafLoop = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(rafLoop);
      };
      rafId = window.requestAnimationFrame(rafLoop);
    }

    window.addEventListener("scroll", updateNativeScroll, { passive: true });
    updateNativeScroll();

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      setPointerCoords(nx, ny);
    };

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    const handleBackgroundClick = (e: MouseEvent) => {
      if (modalOpenRef.current || mediaQuery.matches) return;
      if (performance.now() - sceneSignals.lastDragEndTime < 250) return;
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest(INTERACTIVE_CLICK_SELECTOR)) return;

      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      triggerImpulse(nx, ny);
    };

    // Section-aware ambient lighting observer
    const themeEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-theme]")
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const key = visible?.target.getAttribute("data-theme") as
          | SectionThemeKey
          | null;
        if (key && key in THEME_TO_INDEX) {
          setActiveTheme(key);
        }
      },
      { threshold: [0.25, 0.55], rootMargin: "-15% 0px -25% 0px" }
    );
    themeEls.forEach((el) => observer.observe(el));

    mediaQuery.addEventListener("change", syncMotion);
    window.addEventListener("resize", syncMobile, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("keydown", handleGlobalKeyDown);
    window.addEventListener("click", handleBackgroundClick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (velIdleTimer !== null) window.clearTimeout(velIdleTimer);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      observer.disconnect();
      lenis?.destroy();
      lenisRef.current = null;
      window.removeEventListener("scroll", updateNativeScroll);
      mediaQuery.removeEventListener("change", syncMotion);
      window.removeEventListener("resize", syncMobile);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("keydown", handleGlobalKeyDown);
      window.removeEventListener("click", handleBackgroundClick);
    };
  }, []);

  const handleNavigateHash = useCallback((hash: string) => {
    const id = hash.replace(/^#/, "");
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleOpenProject = useCallback((projectId: string) => {
    setActiveProjectId(projectId);
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProjectId(null);
  }, []);

  const handleNotify = useCallback((msg: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleCopyText = useCallback(
    async (value: string, toastMsg: string) => {
      try {
        await navigator.clipboard.writeText(value);
        onNotifySuccess(toastMsg);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          onNotifySuccess(toastMsg);
        } finally {
          document.body.removeChild(ta);
        }
      }

      function onNotifySuccess(msg: string) {
        window.dispatchEvent(new CustomEvent("portfolio:cursor-copied"));
        handleNotify(msg);
      }
    },
    [handleNotify]
  );

  const handleCycleCoreTheme = useCallback(() => {
    setCoreThemePreset((prev) => {
      const next = prev === null ? 0 : (prev + 1) % CORE_THEME_LABELS.length;
      const label = CORE_THEME_LABELS[next];
      handleNotify(
        locale === "vi" ? `Bảng màu Lõi 3D: ${label}` : `3D Core Theme: ${label}`
      );
      return next;
    });
  }, [handleNotify, locale]);

  const activeCoreThemeLabel =
    coreThemePreset === null
      ? locale === "vi"
        ? "Tự động"
        : "Auto"
      : CORE_THEME_LABELS[coreThemePreset];

  const gridAccentColor =
    coreThemePreset !== null
      ? CORE_THEME_GRID_COLORS[coreThemePreset]
      : GRID_ACCENTS[activeTheme];

  return (
    <MotionConfig reducedMotion="user">
      <div className="obsidian-atmosphere" aria-hidden="true" />
      {(Object.keys(AMBIENT_WASHES) as SectionThemeKey[]).map((key) => (
        <div
          key={key}
          aria-hidden="true"
          style={{ background: AMBIENT_WASHES[key] }}
          className={`ambient-wash ${
            activeTheme === key ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <SpatialCoreScene />
      <DotGridMask accentColor={gridAccentColor} />
      <div className="film-grain" aria-hidden="true" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <FloatingNav
          content={dictionary.nav}
          locale={locale}
          activeTheme={activeTheme}
          onLocaleChange={setLocale}
          onNavigateHash={handleNavigateHash}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main className="flex-1">
          <HeroAct
            hero={dictionary.hero}
            locale={locale}
            onNavigateHash={handleNavigateHash}
          />

          <AboutAct
            section={dictionary.aboutSection}
            hasAvatar={availableAssets.avatar}
          />

          <ProjectsAct
            section={dictionary.projectsSection}
            projects={dictionary.projects}
            locale={locale}
            availableProjectImages={availableAssets.projects}
            onOpenProject={handleOpenProject}
          />

          <TechVelocityMarquee />

          <SkillsAct
            section={dictionary.skillsSection}
            onOpenProject={handleOpenProject}
          />

          <CredentialsAct section={dictionary.credentialsSection} />
        </main>

        <ContactFinaleAct
          section={dictionary.contactFinale}
          onNotify={handleNotify}
        />
      </div>

      <MorphingCursor locale={locale} disabled={paletteOpen} />

      <CommandPalette
        open={paletteOpen}
        locale={locale}
        activeCoreThemeLabel={activeCoreThemeLabel}
        onClose={() => setPaletteOpen(false)}
        onNavigateHash={handleNavigateHash}
        onToggleLocale={() =>
          setLocale((prev) => (prev === "vi" ? "en" : "vi"))
        }
        onCycleCoreTheme={handleCycleCoreTheme}
        onCopyText={handleCopyText}
      />

      <ToastBanner message={toastMessage} />

      <ProjectModal
        project={activeProject}
        labels={dictionary.projectsSection}
        onClose={handleCloseProject}
      />
    </MotionConfig>
  );
}
