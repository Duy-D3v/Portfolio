"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";
import { type Locale, PORTFOLIO_DATA } from "@/data/portfolio";
import { microAudio } from "@/lib/microAudio";
import {
  setDrawerSignal,
  setMobileSignal,
  setMotionSignal,
  setPointerSignal,
  setScrollSignal,
} from "@/lib/sceneSignals";
import { FloatingNav } from "./FloatingNav";
import { HeroCommandSection } from "./HeroCommandSection";
import { ProjectsBento } from "./ProjectsBento";
import { ProjectDrawer } from "./ProjectDrawer";
import { SkillsBento } from "./SkillsBento";
import { CredentialsBento } from "./CredentialsBento";
import { ContactDock } from "./ContactDock";

const SilkRibbonCanvas = dynamic(
  () =>
    import("@/components/spatial/SilkRibbonCanvas").then(
      (mod) => mod.SilkRibbonCanvas
    ),
  { ssr: false }
);

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>("vi");
  const [isMuted, setIsMuted] = useState(true);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const content = PORTFOLIO_DATA[locale];

  const activeProject = useMemo(
    () =>
      content.projects.find((item) => item.id === activeProjectId) ?? null,
    [content.projects, activeProjectId]
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    setDrawerSignal(Boolean(activeProjectId));
  }, [activeProjectId]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      setMotionSignal(mediaQuery.matches);
    };
    const syncMobile = () => {
      setMobileSignal(window.innerWidth < 768);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      setPointerSignal(nx, ny);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollSignal(
        Math.min(1, Math.max(0, window.scrollY / maxScroll))
      );
    };

    syncMotion();
    syncMobile();
    handleScroll();

    mediaQuery.addEventListener("change", syncMotion);
    window.addEventListener("resize", syncMobile, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      mediaQuery.removeEventListener("change", syncMotion);
      window.removeEventListener("resize", syncMobile);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleToggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    microAudio.setMuted(nextMuted);
    setIsMuted(nextMuted);
    if (!nextMuted) {
      microAudio.playClick();
    }
  }, [isMuted]);

  const handleOpenProject = useCallback((projectId: string) => {
    setActiveProjectId(projectId);
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProjectId(null);
  }, []);

  return (
    <>
      <div className="prismatic-backdrop" aria-hidden="true" />
      <div className="prismatic-beam" aria-hidden="true" />
      <SilkRibbonCanvas />

      <div className="relative z-10 flex min-h-screen flex-col">
        <FloatingNav
          content={content.nav}
          locale={locale}
          onLocaleChange={setLocale}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />

        <main className="flex-1">
          <HeroCommandSection
            hero={content.hero}
            assistant={content.assistant}
            locale={locale}
            onOpenProject={handleOpenProject}
          />

          <ProjectsBento
            section={content.projectsSection}
            projects={content.projects}
            onOpenProject={handleOpenProject}
          />

          <SkillsBento section={content.skillsSection} />

          <CredentialsBento section={content.credentialsSection} />
        </main>

        <ContactDock section={content.contactSection} footer={content.footer} />
      </div>

      <ProjectDrawer
        project={activeProject}
        labels={content.projectsSection}
        onClose={handleCloseProject}
      />
    </>
  );
}
