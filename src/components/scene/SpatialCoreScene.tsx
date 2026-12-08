"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { consumeCoreDragDelta, sceneSignals } from "@/lib/sceneSignals";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

/* -------------------------------------------------------------------------- */
/*                               GLSL SHADERS                                 */
/* -------------------------------------------------------------------------- */

const LIQUID_CORE_VERTEX = /* glsl */ `
  uniform float uTime;

  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vRipple;

  float curlLiquid(vec3 p, float t) {
    float f1 = sin(p.x * 2.15 + t * 0.65) * cos(p.y * 2.05 - t * 0.52);
    float f2 = sin(p.z * 2.45 + t * 0.72) * cos(p.x * 1.85 + p.y * 1.9);
    float f3 = sin((p.x - p.y + p.z) * 2.8 - t * 0.85);
    return (f1 * 0.45 + f2 * 0.35 + f3 * 0.20) * 0.036;
  }

  void main() {
    float disp = curlLiquid(position, uTime);
    vec3 displaced = position + normal * disp;

    float eps = 0.04;
    vec3 refAxis = abs(normal.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 tA = normalize(cross(normal, refAxis));
    vec3 tB = normalize(cross(normal, tA));
    float dA = curlLiquid(position + tA * eps, uTime);
    float dB = curlLiquid(position + tB * eps, uTime);
    vec3 smoothNormal = normalize(
      normal - tA * ((dA - disp) / eps) * 0.45 - tB * ((dB - disp) / eps) * 0.45
    );

    vRipple = disp;
    vLocalPos = position;

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * smoothNormal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const LIQUID_CORE_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uGlobalOpacity;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;

  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vRipple;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);

    float fresnelRim = pow(1.0 - ndotv, 2.65);
    float midSheen = pow(1.0 - ndotv, 1.45);
    float coreDepth = pow(ndotv, 1.85);

    vec3 obsidianInterior = vec3(0.022, 0.042, 0.105);
    vec3 tintedGlass = mix(obsidianInterior, uPrimary * 0.28, 0.55);

    vec3 coreAxis = normalize(vec3(-0.32, 0.28, 0.68));
    float coreFocus = pow(max(dot(normalize(vLocalPos), coreAxis), 0.0), 3.4);
    float wavePulse = 0.88 + 0.12 * sin(uTime * 0.95 + vRipple * 18.0);

    vec3 keyLight = normalize(vec3(-0.48, 0.65, 0.62));
    vec3 H = normalize(keyLight + V);
    float specular = pow(max(dot(N, H), 0.0), 48.0);

    vec3 color = mix(obsidianInterior, tintedGlass, midSheen * 0.72 + 0.15);
    color += uSecondary * coreFocus * coreDepth * 0.65 * wavePulse;
    color += uPrimary * fresnelRim * (1.22 + vRipple * 3.5);
    color += uSecondary * fresnelRim * smoothstep(-0.2, 0.85, -N.x) * 0.34;
    color += vec3(0.96, 0.98, 1.0) * specular * 0.42;

    float alpha = clamp((0.36 + midSheen * 0.34 + fresnelRim * 0.64) * uGlobalOpacity, 0.0, 0.94);
    gl_FragColor = vec4(color, alpha);
  }
`;

const ORBIT_RING_VERTEX = /* glsl */ `
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ORBIT_RING_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uPhase;
  uniform float uInnerR;
  uniform float uOuterR;
  uniform float uOpacity;
  uniform vec3 uColor;
  uniform float uDashed;

  varying vec3 vLocalPos;

  void main() {
    float r = length(vLocalPos.xy);
    float radialNorm = clamp((r - uInnerR) / max(0.0001, uOuterR - uInnerR), 0.0, 1.0);
    float radialGlow = exp(-pow((radialNorm - 0.5) * 3.2, 2.0));

    float angle = atan(vLocalPos.y, vLocalPos.x);
    float arcPhase = fract((angle / 6.2831853) - uTime * uSpeed + uPhase);

    float arcAlpha = smoothstep(0.05, 0.62, arcPhase) * smoothstep(1.0, 0.82, arcPhase);
    float subtleBase = 0.08 + 0.92 * pow(arcAlpha, 1.35);

    float dashMask = 1.0;
    if (uDashed > 0.5) {
      float ticks = smoothstep(0.2, 0.55, sin(angle * 36.0 - uTime * 2.0));
      dashMask = 0.35 + 0.65 * ticks;
    }

    vec3 highlight = mix(uColor, vec3(0.97, 0.98, 1.0), pow(arcAlpha, 4.0) * 0.55);
    float alpha = radialGlow * subtleBase * dashMask * uOpacity;

    gl_FragColor = vec4(highlight * (1.12 + arcAlpha * 0.45), clamp(alpha, 0.0, 0.92));
  }
`;

const AURA_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const AURA_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec2 c = vUv * 2.0 - 1.0;
    float d = length(c);
    float glow = exp(-d * d * 3.5) * smoothstep(1.0, 0.18, d);
    gl_FragColor = vec4(uColor, glow * uOpacity);
  }
`;

const PROTECTIVE_SHELL_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 3.0);
    float band = 0.5 + 0.5 * sin(vLocalPos.y * 4.5 - uTime * 1.8);
    vec3 col = mix(vec3(0.65, 0.54, 0.98), vec3(0.95, 0.45, 0.72), band);
    float alpha = (0.04 + fresnel * 0.56) * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

/* Cursor-reactive magnetic particle shell shader */
const MAGNETIC_PARTICLE_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform vec3 uImpulsePos;
  uniform float uImpulseRadius;
  uniform float uImpulseStrength;

  attribute float aScale;
  attribute float aPhase;

  varying float vAlpha;
  varying float vMix;
  varying float vMag;

  void main() {
    vMix = fract(aPhase * 5.37);
    float angle = uTime * (0.08 + aPhase * 0.07);
    float s = sin(angle);
    float c = cos(angle);

    vec3 p = position;
    vec3 orbited = vec3(
      p.x * c - p.z * s,
      p.y + sin(uTime * 0.65 + aPhase * 6.283) * 0.09,
      p.x * s + p.z * c
    );

    // Magnetic cursor field pull in XY space
    vec2 pointerTarget = uPointer * 2.2;
    vec2 toCursor = pointerTarget - orbited.xy;
    float dist = length(toCursor);
    float pull = exp(-dist * 0.85) * 0.42;
    orbited.xy += normalize(toCursor + vec2(0.0001)) * pull;
    orbited.z += pull * 0.55;

    // Click-to-ripple radial shockwave push
    float impWave = 0.0;
    if (uImpulseStrength > 0.001) {
      vec3 fromImp = orbited - uImpulsePos;
      float impDist = length(fromImp);
      float band = exp(-pow((impDist - uImpulseRadius) / 0.62, 2.0));
      impWave = band * uImpulseStrength;
      orbited += normalize(fromImp + vec3(0.0, 0.0, 0.0001)) * impWave * 0.62;
    }

    vMag = clamp(pull * 2.4 + impWave * 1.1, 0.0, 1.0);

    vec4 mvPos = modelViewMatrix * vec4(orbited, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = (aScale + vMag * 0.9) * uPixelRatio * (19.0 / max(1.8, -mvPos.z));
    vAlpha = 0.35 + 0.42 * sin(uTime * 1.2 + aPhase * 6.283) + vMag * 0.35;
  }
`;

const RIPPLE_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RIPPLE_FRAGMENT = /* glsl */ `
  uniform float uProgress;
  uniform float uOpacity;
  uniform vec3 uColor;

  varying vec2 vUv;

  void main() {
    vec2 c = vUv * 2.0 - 1.0;
    float r = length(c);
    float targetR = mix(0.04, 0.92, uProgress);
    float thickness = mix(0.024, 0.052, uProgress);
    float ring = exp(-pow((r - targetR) / thickness, 2.0));
    float innerEcho = exp(-pow((r - targetR * 0.66) / (thickness * 1.15), 2.0)) * 0.35;
    float edgeMask = smoothstep(1.0, 0.78, r);
    float alpha = (ring + innerEcho) * edgeMask * uOpacity;
    gl_FragColor = vec4(mix(uColor, vec3(0.97, 0.98, 1.0), 0.38) * 1.2, clamp(alpha, 0.0, 0.85));
  }
`;

const MAGNETIC_PARTICLE_FRAGMENT = /* glsl */ `
  uniform float uGlobalOpacity;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;

  varying float vAlpha;
  varying float vMix;
  varying float vMag;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, d);
    vec3 col = mix(uPrimary, uSecondary, step(0.62, vMix));
    col = mix(col, vec3(0.98, 0.99, 1.0), vMag * 0.45);
    gl_FragColor = vec4(col, soft * vAlpha * uGlobalOpacity);
  }
`;

/* -------------------------------------------------------------------------- */
/*                    SECTION THEMES, PARTICLES & POSES                       */
/* -------------------------------------------------------------------------- */

const SECTION_THEMES: Record<
  number,
  { primary: [number, number, number]; secondary: [number, number, number]; ringSpeedMul: number; ringTilt: number }
> = {
  0: { primary: [0.176, 0.831, 0.749], secondary: [0.984, 0.749, 0.141], ringSpeedMul: 1.0, ringTilt: 0.0 },   // Hero: Teal + Amber
  1: { primary: [0.961, 0.620, 0.043], secondary: [0.204, 0.827, 0.600], ringSpeedMul: 1.35, ringTilt: 0.25 },  // Merchant: Amber + Emerald
  2: { primary: [0.220, 0.741, 0.973], secondary: [0.376, 0.647, 0.980], ringSpeedMul: 1.15, ringTilt: -0.25 }, // Studio: Sky Cyan + Steel
  3: { primary: [0.655, 0.545, 0.980], secondary: [0.957, 0.447, 0.714], ringSpeedMul: 0.95, ringTilt: 0.4 },   // DanDan: Violet + Magenta
  4: { primary: [0.176, 0.831, 0.749], secondary: [0.220, 0.741, 0.973], ringSpeedMul: 1.1, ringTilt: 0.15 },   // Skills: Teal Matrix
  5: { primary: [0.984, 0.749, 0.141], secondary: [0.376, 0.647, 0.980], ringSpeedMul: 0.75, ringTilt: -0.15 }, // Credentials: Champagne + Sapphire
  6: { primary: [0.176, 0.831, 0.749], secondary: [0.984, 0.749, 0.141], ringSpeedMul: 0.8, ringTilt: 0.0 },    // Contact: Calm Teal + Amber
  7: { primary: [0.176, 0.831, 0.749], secondary: [0.220, 0.741, 0.973], ringSpeedMul: 0.85, ringTilt: -0.1 },  // About: Restraint Teal + Cyan
};

const OVERRIDE_THEMES: Record<
  number,
  { primary: [number, number, number]; secondary: [number, number, number] }
> = {
  0: { primary: [0.176, 0.831, 0.749], secondary: [0.984, 0.749, 0.141] }, // Cyan-Amber
  1: { primary: [0.204, 0.827, 0.600], secondary: [0.961, 0.620, 0.043] }, // Emerald-Gold
  2: { primary: [0.655, 0.545, 0.980], secondary: [0.388, 0.400, 0.945] }, // Violet-Indigo
};

function buildMagneticShellParticles(count: number) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const r1 = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const r2 = ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1;
    const r3 = ((Math.sin(i * 39.425) * 43758.5453) % 1 + 1) % 1;

    // Spherical Fibonacci-like shell at r ∈ [1.66, 2.28]
    const theta = r1 * Math.PI * 2;
    const phi = Math.acos(2 * r2 - 1);
    const radius = 1.66 + r3 * 0.62;

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi);
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    scales[i] = 0.85 + r1 * 1.45;
    phases[i] = r2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  return geo;
}

interface ChoreographyPose {
  t: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  opacity: number;
}

const CHOREOGRAPHY: ChoreographyPose[] = [
  { t: 0.0, x: 2.15, y: -0.12, z: 0.0, scale: 0.96, opacity: 1.0 },
  { t: 0.13, x: 2.65, y: -0.65, z: -0.9, scale: 0.72, opacity: 0.36 },
  { t: 0.27, x: 2.35, y: 0.1, z: -0.5, scale: 0.80, opacity: 0.44 },
  { t: 0.42, x: -2.35, y: 0.1, z: -0.5, scale: 0.80, opacity: 0.44 },
  { t: 0.57, x: 2.35, y: 0.05, z: -0.5, scale: 0.82, opacity: 0.46 },
  { t: 0.73, x: 2.75, y: -1.1, z: -1.2, scale: 0.65, opacity: 0.32 },
  { t: 0.88, x: -2.7, y: -1.1, z: -1.25, scale: 0.64, opacity: 0.32 },
  { t: 1.0, x: 2.45, y: -1.05, z: -1.1, scale: 0.64, opacity: 0.32 },
];

function samplePose(scroll: number, isMobile: boolean) {
  let a = CHOREOGRAPHY[0];
  let b = CHOREOGRAPHY[CHOREOGRAPHY.length - 1];
  for (let i = 0; i < CHOREOGRAPHY.length - 1; i++) {
    if (scroll >= CHOREOGRAPHY[i].t && scroll <= CHOREOGRAPHY[i + 1].t) {
      a = CHOREOGRAPHY[i];
      b = CHOREOGRAPHY[i + 1];
      break;
    }
  }
  const span = Math.max(0.0001, b.t - a.t);
  const raw = THREE.MathUtils.clamp((scroll - a.t) / span, 0, 1);
  const k = raw * raw * (3 - 2 * raw);

  if (isMobile) {
    return {
      x: 0.72,
      y: -1.75,
      z: -1.2,
      scale: 0.54,
      opacity: THREE.MathUtils.lerp(0.44, 0.26, scroll),
    };
  }

  return {
    x: THREE.MathUtils.lerp(a.x, b.x, k),
    y: THREE.MathUtils.lerp(a.y, b.y, k),
    z: THREE.MathUtils.lerp(a.z, b.z, k),
    scale: THREE.MathUtils.lerp(a.scale, b.scale, k),
    opacity: THREE.MathUtils.lerp(a.opacity, b.opacity, k),
  };
}

function bandWeight(val: number, center: number, halfWidth: number): number {
  const d = Math.abs(val - center) / halfWidth;
  return d >= 1 ? 0 : 1 - d * d * (3 - 2 * d);
}

/* -------------------------------------------------------------------------- */
/*                           R3F SCENE COMPONENT                              */
/* -------------------------------------------------------------------------- */

function LiquidNeuralCoreRig({ isMobile }: { isMobile: boolean }) {
  const rigRef = useRef<THREE.Group>(null);
  const ringsGroupRef = useRef<THREE.Group>(null);
  const scannerRingRef = useRef<THREE.Mesh>(null);
  const studioHalosRef = useRef<THREE.Group>(null);
  const shieldMeshRef = useRef<THREE.Mesh>(null);
  const rippleMeshRef = useRef<THREE.Mesh>(null);

  const coreMatRef = useRef<THREE.ShaderMaterial>(null);
  const ringMatRefs = useRef<(THREE.ShaderMaterial | null)[]>([]);
  const scannerMatRef = useRef<THREE.ShaderMaterial>(null);
  const studioMatRefs = useRef<(THREE.ShaderMaterial | null)[]>([]);
  const shieldMatRef = useRef<THREE.ShaderMaterial>(null);
  const particleMatRef = useRef<THREE.ShaderMaterial>(null);
  const rippleMatRef = useRef<THREE.ShaderMaterial>(null);
  const auraPrimaryMatRef = useRef<THREE.ShaderMaterial>(null);
  const auraSecondaryMatRef = useRef<THREE.ShaderMaterial>(null);

  const smoothedScroll = useRef(0);
  const smoothedPointer = useRef({ x: 0, y: 0 });
  const smoothedOpacity = useRef(1);
  const smoothedRingTilt = useRef(0);
  const smoothedPrimary = useRef(new THREE.Color(0.176, 0.831, 0.749));
  const smoothedSecondary = useRef(new THREE.Color(0.984, 0.749, 0.141));
  const targetPrimary = useMemo(() => new THREE.Color(), []);
  const targetSecondary = useMemo(() => new THREE.Color(), []);

  // Direct-drag rotational inertia + click impulse refs (zero React re-renders)
  const dragRot = useRef({ x: 0, y: 0 });
  const dragVel = useRef({ x: 0, y: 0 });
  const lastImpulseId = useRef(0);
  const rippleActive = useRef(false);
  const rippleProgress = useRef(0);
  const rippleWorldOrigin = useMemo(() => new THREE.Vector3(), []);
  const rayVec = useMemo(() => new THREE.Vector3(), []);
  const rayDir = useMemo(() => new THREE.Vector3(), []);
  const localImpulse = useMemo(() => new THREE.Vector3(), []);

  const particlesGeo = useMemo(
    () => buildMagneticShellParticles(isMobile ? 64 : 136),
    [isMobile]
  );

  const ringSpecs = useMemo(
    () => [
      { inner: 1.84, outer: 1.872, rot: [1.12, 0.34, 0.18] as const, speed: 0.085, phase: 0.12 },
      { inner: 2.12, outer: 2.148, rot: [0.68, -0.52, -0.35] as const, speed: -0.068, phase: 0.47 },
      { inner: 2.38, outer: 2.404, rot: [1.44, 0.18, 0.62] as const, speed: 0.055, phase: 0.81 },
    ],
    []
  );

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uGlobalOpacity: { value: 1 },
      uPrimary: { value: new THREE.Color("#2dd4bf") },
      uSecondary: { value: new THREE.Color("#fbbf24") },
    }),
    []
  );

  const auraPrimaryUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#2dd4bf") },
      uOpacity: { value: 0.16 },
    }),
    []
  );

  const auraSecondaryUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#f59e0b") },
      uOpacity: { value: 0.12 },
    }),
    []
  );

  const scannerUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSpeed: { value: 0.16 },
      uPhase: { value: 0.25 },
      uInnerR: { value: 1.72 },
      uOuterR: { value: 1.76 },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color("#fbbf24") },
      uDashed: { value: 1.0 },
    }),
    []
  );

  const shieldUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0 },
    }),
    []
  );

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: {
        value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 1.5) : 1,
      },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uImpulsePos: { value: new THREE.Vector3(0, 0, 0) },
      uImpulseRadius: { value: 0 },
      uImpulseStrength: { value: 0 },
      uGlobalOpacity: { value: 1 },
      uPrimary: { value: new THREE.Color("#2dd4bf") },
      uSecondary: { value: new THREE.Color("#fbbf24") },
    }),
    []
  );

  const rippleUniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color("#2dd4bf") },
    }),
    []
  );

  const sphereSegments = isMobile ? 64 : 128;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const speed = sceneSignals.reducedMotion ? 0.12 : 1.0;

    smoothedScroll.current = THREE.MathUtils.lerp(
      smoothedScroll.current,
      sceneSignals.scrollProgress,
      1 - Math.exp(-5.0 * dt)
    );
    smoothedPointer.current.x = THREE.MathUtils.lerp(
      smoothedPointer.current.x,
      sceneSignals.pointerX,
      1 - Math.exp(-5.2 * dt)
    );
    smoothedPointer.current.y = THREE.MathUtils.lerp(
      smoothedPointer.current.y,
      sceneSignals.pointerY,
      1 - Math.exp(-5.2 * dt)
    );

    const scroll = smoothedScroll.current;
    const t = state.clock.elapsedTime * speed;
    const pose = samplePose(scroll, isMobile);
    const modalDim = 1.0 - sceneSignals.modalOpen * 0.45;
    const targetOp = pose.opacity * modalDim;

    smoothedOpacity.current = THREE.MathUtils.lerp(
      smoothedOpacity.current,
      targetOp,
      1 - Math.exp(-4.5 * dt)
    );

    const theme =
      SECTION_THEMES[sceneSignals.sectionThemeIndex] ?? SECTION_THEMES[0];
    // Explicit Command Palette theme override takes priority, then hovered skill pillar, then section theme
    if (sceneSignals.coreThemeOverride >= 0) {
      const ov = OVERRIDE_THEMES[sceneSignals.coreThemeOverride] ?? OVERRIDE_THEMES[0];
      targetPrimary.setRGB(ov.primary[0], ov.primary[1], ov.primary[2]);
      targetSecondary.setRGB(ov.secondary[0], ov.secondary[1], ov.secondary[2]);
    } else if (sceneSignals.skillAccentIndex > 0) {
      const skillMap: Record<number, { p: [number, number, number]; s: [number, number, number] }> = {
        1: { p: [0.176, 0.831, 0.749], s: [0.220, 0.741, 0.973] },
        2: { p: [0.984, 0.749, 0.141], s: [0.176, 0.831, 0.749] },
        3: { p: [0.220, 0.741, 0.973], s: [0.376, 0.647, 0.980] },
        4: { p: [0.655, 0.545, 0.980], s: [0.957, 0.447, 0.714] },
      };
      const sk = skillMap[sceneSignals.skillAccentIndex] ?? skillMap[1];
      targetPrimary.setRGB(sk.p[0], sk.p[1], sk.p[2]);
      targetSecondary.setRGB(sk.s[0], sk.s[1], sk.s[2]);
    } else {
      targetPrimary.setRGB(theme.primary[0], theme.primary[1], theme.primary[2]);
      targetSecondary.setRGB(theme.secondary[0], theme.secondary[1], theme.secondary[2]);
    }

    smoothedPrimary.current.lerp(targetPrimary, 1 - Math.exp(-3.6 * dt));
    smoothedSecondary.current.lerp(targetSecondary, 1 - Math.exp(-3.6 * dt));
    smoothedRingTilt.current = THREE.MathUtils.lerp(
      smoothedRingTilt.current,
      theme.ringTilt,
      1 - Math.exp(-3.2 * dt)
    );

    // Hero direct-drag rotational inertia
    const { dx: dragDx, dy: dragDy } = consumeCoreDragDelta();
    if (!sceneSignals.reducedMotion) {
      if (sceneSignals.isDraggingCore) {
        const rx = dragDx * 0.0085;
        const ry = dragDy * 0.0065;
        dragRot.current.y = THREE.MathUtils.clamp(dragRot.current.y + rx, -1.15, 1.15);
        dragRot.current.x = THREE.MathUtils.clamp(dragRot.current.x + ry, -0.75, 0.75);
        const safeDt = Math.max(0.008, dt);
        dragVel.current.y = THREE.MathUtils.lerp(dragVel.current.y, rx / safeDt, 0.45);
        dragVel.current.x = THREE.MathUtils.lerp(dragVel.current.x, ry / safeDt, 0.45);
      } else {
        dragRot.current.y = THREE.MathUtils.clamp(
          dragRot.current.y + dragVel.current.y * dt,
          -1.2,
          1.2
        );
        dragRot.current.x = THREE.MathUtils.clamp(
          dragRot.current.x + dragVel.current.x * dt,
          -0.8,
          0.8
        );
        const velDecay = Math.exp(-3.2 * dt);
        dragVel.current.y *= velDecay;
        dragVel.current.x *= velDecay;
        const settleDecay = Math.exp(-1.55 * dt);
        dragRot.current.y *= settleDecay;
        dragRot.current.x *= settleDecay;
      }
    } else {
      dragRot.current.x = 0;
      dragRot.current.y = 0;
      dragVel.current.x = 0;
      dragVel.current.y = 0;
    }

    if (rigRef.current) {
      rigRef.current.position.set(
        pose.x + smoothedPointer.current.x * 0.24,
        pose.y + smoothedPointer.current.y * 0.18,
        pose.z
      );
      rigRef.current.scale.setScalar(pose.scale);
      rigRef.current.rotation.y = smoothedPointer.current.x * 0.16 + dragRot.current.y;
      rigRef.current.rotation.x = smoothedPointer.current.y * 0.12 + dragRot.current.x;
    }

    // Click-to-ripple energy impulse
    if (sceneSignals.impulse.id !== lastImpulseId.current) {
      lastImpulseId.current = sceneSignals.impulse.id;
      if (!sceneSignals.reducedMotion) {
        rayVec.set(sceneSignals.impulse.ndcX, sceneSignals.impulse.ndcY, 0.5);
        rayVec.unproject(state.camera);
        rayDir.copy(rayVec).sub(state.camera.position).normalize();
        const distToPlane =
          (pose.z - state.camera.position.z) /
          (Math.abs(rayDir.z) < 0.001 ? -1 : rayDir.z);
        rippleWorldOrigin
          .copy(state.camera.position)
          .addScaledVector(rayDir, Math.max(1, distToPlane));
        rippleActive.current = true;
        rippleProgress.current = 0;
      }
    }

    let impStrength = 0;
    let impRadius = 0;
    if (rippleActive.current) {
      rippleProgress.current += dt / 0.95;
      if (rippleProgress.current >= 1) {
        rippleActive.current = false;
        rippleProgress.current = 0;
      } else {
        const p = rippleProgress.current;
        const eased = 1 - Math.pow(1 - p, 2.4);
        impRadius = eased * 5.2;
        impStrength = (1 - p) * (1 - p);

        if (rippleMeshRef.current && rippleMatRef.current) {
          rippleMeshRef.current.visible = true;
          rippleMeshRef.current.position.copy(rippleWorldOrigin);
          rippleMatRef.current.uniforms.uProgress.value = eased;
          rippleMatRef.current.uniforms.uOpacity.value =
            (1 - p) * (1 - p) * 0.58 * (1 - sceneSignals.modalOpen * 0.7);
          (rippleMatRef.current.uniforms.uColor.value as THREE.Color).copy(
            smoothedPrimary.current
          );
        }
      }
    }
    if (!rippleActive.current && rippleMeshRef.current) {
      rippleMeshRef.current.visible = false;
    }

    if (coreMatRef.current) {
      coreMatRef.current.uniforms.uTime.value = t;
      coreMatRef.current.uniforms.uGlobalOpacity.value = smoothedOpacity.current;
      (coreMatRef.current.uniforms.uPrimary.value as THREE.Color).copy(
        smoothedPrimary.current
      );
      (coreMatRef.current.uniforms.uSecondary.value as THREE.Color).copy(
        smoothedSecondary.current
      );
    }

    if (auraPrimaryMatRef.current) {
      auraPrimaryMatRef.current.uniforms.uOpacity.value =
        0.16 * smoothedOpacity.current;
      (auraPrimaryMatRef.current.uniforms.uColor.value as THREE.Color).copy(
        smoothedPrimary.current
      );
    }
    if (auraSecondaryMatRef.current) {
      auraSecondaryMatRef.current.uniforms.uOpacity.value =
        0.12 * smoothedOpacity.current;
      (auraSecondaryMatRef.current.uniforms.uColor.value as THREE.Color).copy(
        smoothedSecondary.current
      );
    }

    if (ringsGroupRef.current) {
      ringsGroupRef.current.rotation.y =
        t * 0.08 * theme.ringSpeedMul + dragRot.current.y * 0.45;
      ringsGroupRef.current.rotation.z = smoothedRingTilt.current;
    }
    ringMatRefs.current.forEach((mat, idx) => {
      if (!mat) return;
      mat.uniforms.uTime.value = t * theme.ringSpeedMul;
      mat.uniforms.uOpacity.value = 0.78 * smoothedOpacity.current;
      if (idx === 1) {
        (mat.uniforms.uColor.value as THREE.Color).copy(smoothedSecondary.current);
      } else {
        (mat.uniforms.uColor.value as THREE.Color).copy(smoothedPrimary.current);
      }
    });

    if (particleMatRef.current) {
      particleMatRef.current.uniforms.uTime.value = t;
      particleMatRef.current.uniforms.uGlobalOpacity.value =
        smoothedOpacity.current;
      (particleMatRef.current.uniforms.uPointer.value as THREE.Vector2).set(
        smoothedPointer.current.x,
        smoothedPointer.current.y
      );
      if (rigRef.current) {
        localImpulse
          .copy(rippleWorldOrigin)
          .sub(rigRef.current.position)
          .divideScalar(Math.max(0.25, pose.scale));
      } else {
        localImpulse.set(0, 0, 0);
      }
      (particleMatRef.current.uniforms.uImpulsePos.value as THREE.Vector3).copy(
        localImpulse
      );
      particleMatRef.current.uniforms.uImpulseRadius.value = impRadius;
      particleMatRef.current.uniforms.uImpulseStrength.value = impStrength;
      (particleMatRef.current.uniforms.uPrimary.value as THREE.Color).copy(
        smoothedPrimary.current
      );
      (particleMatRef.current.uniforms.uSecondary.value as THREE.Color).copy(
        smoothedSecondary.current
      );
    }

    // Project morphs
    const p1Weight = bandWeight(scroll, 0.27, 0.085);
    const p2Weight = bandWeight(scroll, 0.42, 0.085);
    const p3Weight = bandWeight(scroll, 0.57, 0.09);

    if (scannerRingRef.current && scannerMatRef.current) {
      scannerRingRef.current.visible = p1Weight > 0.01;
      scannerRingRef.current.rotation.z = t * 0.28;
      scannerMatRef.current.uniforms.uTime.value = t;
      scannerMatRef.current.uniforms.uOpacity.value =
        p1Weight * 0.85 * smoothedOpacity.current;
    }

    if (studioHalosRef.current) {
      studioHalosRef.current.visible = p2Weight > 0.01;
      studioHalosRef.current.rotation.z = -t * 0.18;
      studioMatRefs.current.forEach((mat) => {
        if (!mat) return;
        mat.uniforms.uTime.value = t;
        mat.uniforms.uOpacity.value = p2Weight * 0.78 * smoothedOpacity.current;
      });
    }

    if (shieldMeshRef.current && shieldMatRef.current) {
      shieldMeshRef.current.visible = p3Weight > 0.01;
      shieldMatRef.current.uniforms.uTime.value = t;
      shieldMatRef.current.uniforms.uOpacity.value =
        p3Weight * smoothedOpacity.current;
    }
  });

  return (
    <>
      <group ref={rigRef} position={[2.15, -0.12, 0]}>
      <mesh position={[0.2, -0.1, -1.5]}>
        <planeGeometry args={[5.4, 5.4]} />
        <shaderMaterial
          ref={auraPrimaryMatRef}
          vertexShader={AURA_VERTEX}
          fragmentShader={AURA_FRAGMENT}
          uniforms={auraPrimaryUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[-0.35, 0.3, -1.2]}>
        <planeGeometry args={[3.8, 3.8]} />
        <shaderMaterial
          ref={auraSecondaryMatRef}
          vertexShader={AURA_VERTEX}
          fragmentShader={AURA_FRAGMENT}
          uniforms={auraSecondaryUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[1.48, sphereSegments, sphereSegments]} />
        <shaderMaterial
          ref={coreMatRef}
          vertexShader={LIQUID_CORE_VERTEX}
          fragmentShader={LIQUID_CORE_FRAGMENT}
          uniforms={coreUniforms}
          transparent
          depthWrite={false}
        />
      </mesh>

      <group ref={ringsGroupRef}>
        {ringSpecs.map((spec, idx) => (
          <mesh key={`orbit-ring-${idx}`} rotation={spec.rot}>
            <ringGeometry args={[spec.inner, spec.outer, 180, 1]} />
            <shaderMaterial
              ref={(el) => {
                ringMatRefs.current[idx] = el;
              }}
              vertexShader={ORBIT_RING_VERTEX}
              fragmentShader={ORBIT_RING_FRAGMENT}
              uniforms={{
                uTime: { value: 0 },
                uSpeed: { value: spec.speed },
                uPhase: { value: spec.phase },
                uInnerR: { value: spec.inner },
                uOuterR: { value: spec.outer },
                uOpacity: { value: 0.78 },
                uColor: { value: new THREE.Color("#2dd4bf") },
                uDashed: { value: 0 },
              }}
              transparent
              depthWrite={false}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>

      {/* Cursor-reactive magnetic particle shell */}
      <points geometry={particlesGeo}>
        <shaderMaterial
          ref={particleMatRef}
          vertexShader={MAGNETIC_PARTICLE_VERTEX}
          fragmentShader={MAGNETIC_PARTICLE_FRAGMENT}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Project 01 Morph: Warm Amber AI Vision Scanner Ring */}
      <mesh ref={scannerRingRef} visible={false} rotation={[1.28, -0.24, 0]}>
        <ringGeometry args={[1.72, 1.76, 160, 1]} />
        <shaderMaterial
          ref={scannerMatRef}
          vertexShader={ORBIT_RING_VERTEX}
          fragmentShader={ORBIT_RING_FRAGMENT}
          uniforms={scannerUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Project 02 Morph: Electric Cyan Architectural Halos */}
      <group ref={studioHalosRef} visible={false} rotation={[1.38, 0.3, 0]}>
        {[
          { inner: 1.68, outer: 1.706, speed: 0.12, phase: 0.1 },
          { inner: 1.94, outer: 1.964, speed: -0.1, phase: 0.6 },
        ].map((halo, idx) => (
          <mesh key={`studio-halo-${idx}`}>
            <ringGeometry args={[halo.inner, halo.outer, 160, 1]} />
            <shaderMaterial
              ref={(el) => {
                studioMatRefs.current[idx] = el;
              }}
              vertexShader={ORBIT_RING_VERTEX}
              fragmentShader={ORBIT_RING_FRAGMENT}
              uniforms={{
                uTime: { value: 0 },
                uSpeed: { value: halo.speed },
                uPhase: { value: halo.phase },
                uInnerR: { value: halo.inner },
                uOuterR: { value: halo.outer },
                uOpacity: { value: 0 },
                uColor: { value: new THREE.Color("#38bdf8") },
                uDashed: { value: 0 },
              }}
              transparent
              depthWrite={false}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>

      {/* Project 03 Morph: Smooth Violet-Magenta Protective Fresnel Shell */}
      <mesh ref={shieldMeshRef} visible={false}>
        <sphereGeometry args={[1.78, sphereSegments, sphereSegments]} />
        <shaderMaterial
          ref={shieldMatRef}
          vertexShader={LIQUID_CORE_VERTEX}
          fragmentShader={PROTECTIVE_SHELL_FRAGMENT}
          uniforms={shieldUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>

      {/* World-space click-to-ripple energy impulse wave */}
      <mesh ref={rippleMeshRef} visible={false}>
        <planeGeometry args={[5.8, 5.8]} />
        <shaderMaterial
          ref={rippleMatRef}
          vertexShader={RIPPLE_VERTEX}
          fragmentShader={RIPPLE_FRAGMENT}
          uniforms={rippleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  );
}

export function SpatialCoreScene() {
  const [isHidden, setIsHidden] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const syncVisibility = () => setIsHidden(document.hidden);
    const syncViewport = () => setIsMobile(window.innerWidth < 768);
    syncVisibility();
    syncViewport();

    document.addEventListener("visibilitychange", syncVisibility);
    window.addEventListener("resize", syncViewport, { passive: true });
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      window.removeEventListener("resize", syncViewport);
    };
  }, []);

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <Canvas
          dpr={[1, 1.5]}
          frameloop={isHidden ? "never" : "always"}
          camera={{ position: [0, 0, 7.6], fov: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.12,
          }}
        >
          <LiquidNeuralCoreRig isMobile={isMobile} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
