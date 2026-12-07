/**
 * Mutable 60 FPS signal bus shared between Lenis scroll, DOM pointer events,
 * and R3F useFrame loops. Zero React re-renders inside animation loops.
 */
export const sceneSignals = {
  /** Normalized full-document scroll progress [0..1] */
  scrollProgress: 0,
  /** Normalized cursor position [-1..1] */
  pointerX: 0,
  pointerY: 0,
  /** Global "Hold anywhere to pulse" interaction */
  isHolding: false,
  holdEnergy: 0,
  /** Concierge query luminous pulse [0..1] */
  conciergePulse: 0,
  /** Skill pillar hover tint index: 0 = default, 1..4 = pillar accent */
  skillAccentIndex: 0,
  /** Project modal state [0 | 1] */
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

export function setHolding(active: boolean): void {
  sceneSignals.isHolding = active;
}

export function stepHoldEnergy(delta: number): void {
  const target = sceneSignals.isHolding ? 1 : 0;
  const rate = sceneSignals.isHolding ? 2.4 : 3.2;
  sceneSignals.holdEnergy +=
    (target - sceneSignals.holdEnergy) * (1 - Math.exp(-rate * delta));
  if (!sceneSignals.isHolding && sceneSignals.holdEnergy < 0.002) {
    sceneSignals.holdEnergy = 0;
  }
}

export function triggerConciergePulse(strength = 1.0): void {
  sceneSignals.conciergePulse = Math.max(sceneSignals.conciergePulse, strength);
}

export function decayConciergePulse(delta: number): void {
  sceneSignals.conciergePulse = Math.max(
    0,
    sceneSignals.conciergePulse - delta * 1.15
  );
}

export function setSkillAccentIndex(index: number): void {
  sceneSignals.skillAccentIndex = index;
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
