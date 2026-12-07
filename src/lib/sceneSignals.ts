/**
 * Mutable 60 FPS signal bus shared between Lenis scroll, pointer tracking,
 * IntersectionObserver section themes, and R3F useFrame loops.
 */
export const sceneSignals = {
  scrollProgress: 0,
  pointerX: 0,
  pointerY: 0,
  skillAccentIndex: 0,
  /** 0=hero, 1=merchant, 2=studio, 3=dandan, 4=skills, 5=credentials, 6=contact */
  sectionThemeIndex: 0,
  modalOpen: 0,
  reducedMotion: false,
  isMobile: false,
};

export function setScrollProgress(progress: number): void {
  sceneSignals.scrollProgress = Math.min(1, Math.max(0, progress));
}

export function setPointerCoords(x: number, y: number): void {
  sceneSignals.pointerX = x;
  sceneSignals.pointerY = y;
}

export function setSkillAccentIndex(index: number): void {
  sceneSignals.skillAccentIndex = index;
}

export function setSectionThemeIndex(index: number): void {
  sceneSignals.sectionThemeIndex = index;
}

export function setModalOpenSignal(open: boolean): void {
  sceneSignals.modalOpen = open ? 1 : 0;
}

export function setReducedMotionSignal(reduced: boolean): void {
  sceneSignals.reducedMotion = reduced;
}

export function setMobileSignal(mobile: boolean): void {
  sceneSignals.isMobile = mobile;
}
