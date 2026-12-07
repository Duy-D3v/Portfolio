/**
 * Mutable 60 FPS signal bus shared between DOM events and R3F useFrame loops.
 * Never store per-frame animated values in React state to avoid re-renders.
 */
export const sceneSignals = {
  pointerX: 0,
  pointerY: 0,
  scrollProgress: 0,
  drawerOpen: 0,
  /** 0 = idle, 1 = thinking pulse, 2 = response reveal */
  orbState: 0 as 0 | 1 | 2,
  orbPulseEnergy: 0,
  reducedMotion: false,
  isMobile: false,
};

export function setOrbSignal(state: 0 | 1 | 2, pulseEnergy?: number): void {
  sceneSignals.orbState = state;
  if (typeof pulseEnergy === "number") {
    sceneSignals.orbPulseEnergy = pulseEnergy;
  }
}

export function decayOrbPulse(delta: number): void {
  sceneSignals.orbPulseEnergy = Math.max(
    0,
    sceneSignals.orbPulseEnergy - delta * 1.35
  );
}

export function setDrawerSignal(open: boolean): void {
  sceneSignals.drawerOpen = open ? 1 : 0;
}

export function setPointerSignal(x: number, y: number): void {
  sceneSignals.pointerX = x;
  sceneSignals.pointerY = y;
}

export function setScrollSignal(progress: number): void {
  sceneSignals.scrollProgress = progress;
}

export function setMotionSignal(reduced: boolean): void {
  sceneSignals.reducedMotion = reduced;
}

export function setMobileSignal(mobile: boolean): void {
  sceneSignals.isMobile = mobile;
}
