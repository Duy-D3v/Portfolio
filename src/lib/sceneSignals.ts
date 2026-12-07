/**
 * Mutable 60 FPS signal bus shared between Lenis scroll, pointer tracking,
 * IntersectionObserver section themes, and R3F useFrame loops.
 */
export const sceneSignals = {
  scrollProgress: 0,
  scrollVelocity: 0,
  pointerX: 0,
  pointerY: 0,
  skillAccentIndex: 0,
  /** 0=hero, 1=merchant, 2=studio, 3=dandan, 4=skills, 5=credentials, 6=contact */
  sectionThemeIndex: 0,
  /** -1 = section-auto, 0 = Cyan-Amber, 1 = Emerald-Gold, 2 = Violet-Indigo */
  coreThemeOverride: -1,
  impulse: { id: 0, ndcX: 0, ndcY: 0 },
  dragDeltaX: 0,
  dragDeltaY: 0,
  isDraggingCore: false,
  lastDragEndTime: 0,
  modalOpen: 0,
  reducedMotion: false,
  isMobile: false,
};

export function setScrollProgress(progress: number): void {
  sceneSignals.scrollProgress = Math.min(1, Math.max(0, progress));
}

export function setScrollVelocity(velocity: number): void {
  sceneSignals.scrollVelocity = velocity;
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

export function setCoreThemeOverride(preset: number): void {
  sceneSignals.coreThemeOverride = preset;
}

export function triggerImpulse(ndcX: number, ndcY: number): void {
  sceneSignals.impulse.id += 1;
  sceneSignals.impulse.ndcX = ndcX;
  sceneSignals.impulse.ndcY = ndcY;
}

export function addCoreDragDelta(dx: number, dy: number): void {
  sceneSignals.dragDeltaX += dx;
  sceneSignals.dragDeltaY += dy;
}

export function consumeCoreDragDelta(): { dx: number; dy: number } {
  const dx = sceneSignals.dragDeltaX;
  const dy = sceneSignals.dragDeltaY;
  sceneSignals.dragDeltaX = 0;
  sceneSignals.dragDeltaY = 0;
  return { dx, dy };
}

export function setCoreDragging(dragging: boolean): void {
  sceneSignals.isDraggingCore = dragging;
  if (!dragging && typeof performance !== "undefined") {
    sceneSignals.lastDragEndTime = performance.now();
  }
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
