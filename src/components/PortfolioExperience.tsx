"use client";

import dynamic from "next/dynamic";
import Lenis from "lenis";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { type Locale, PORTFOLIO_DATA } from "@/data/portfolio";
import {
  setMobileSignal,
  setModalOpenSignal,
  setPointerCoords,
  setReducedMotionSignal,
  setScrollProgress,
} from "@/lib/sceneSignals";
import { FloatingNav } from "./FloatingNav";
import { HeroAct } from "./HeroAct";
import { ProjectsAct } from "./ProjectsAct";
import { ProjectModal } from "./ProjectModal";
import { SkillsAct } from "./SkillsAct";
import { CredentialsAct } from "./CredentialsAct";
import { ContactFinaleAct } from "./ContactFinaleAct";

const SpatialCoreScene = dynamic(
  () =>
    import("@/components/scene/SpatialCoreScene").then(
      (mod) => mod.SpatialCoreScene
    ),
  { ssr: false }
);

export function PortfolioExperience() {
  const [locale, setLocale] = useState<Locale>("vi");
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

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
    setModalOpenSignal(Boolean(activeProjectId));
  }, [activeProjectId]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotionSignal(mediaQuery.matches);
    const syncMobile = () => setMobileSignal(window.innerWidth < 768);
    syncMotion();
    syncMobile();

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
      lenis.on("scroll", ({ progress }: { progress: number }) => {
        setScrollProgress(progress);
      });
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

    mediaQuery.addEventListener("change", syncMotion);
    window.addEventListener("resize", syncMobile, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenisRef.current = null;
      window.removeEventListener("scroll", updateNativeScroll);
      mediaQuery.removeEventListener("change", syncMotion);
      window.removeEventListener("resize", syncMobile);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  const handleNavigateHash = useCallback((hash: string) => {
    const id = hash.replace(/^#/, "");
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -24 });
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

  return (
    <>
      <div className="obsidian-atmosphere" aria-hidden="true" />
      <SpatialCoreScene />
      <div className="film-grain" aria-hidden="true" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <FloatingNav
          content={dictionary.nav}
          locale={locale}
          onLocaleChange={setLocale}
          onNavigateHash={handleNavigateHash}
        />

        <main className="flex-1">
          <HeroAct
            hero={dictionary.hero}
            onNavigateHash={handleNavigateHash}
          />

          <ProjectsAct
            section={dictionary.projectsSection}
            projects={dictionary.projects}
            onOpenProject={handleOpenProject}
          />

          <SkillsAct section={dictionary.skillsSection} />

          <CredentialsAct section={dictionary.credentialsSection} />
        </main>

        <ContactFinaleAct section={dictionary.contactFinale} />
      </div>

      <ProjectModal
        project={activeProject}
        labels={dictionary.projectsSection}
        onClose={handleCloseProject}
      />
    </>
  );
}
