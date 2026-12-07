"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  decayConciergePulse,
  sceneSignals,
  stepHoldEnergy,
} from "@/lib/sceneSignals";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

/* -------------------------------------------------------------------------- */
/*                               GLSL SHADERS                                 */
/* -------------------------------------------------------------------------- */

const CORE_SHELL_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    float wave =
      sin(position.x * 2.7 + uTime * 1.15) *
      cos(position.y * 2.5 - uTime * 0.95) *
      sin(position.z * 2.9 + uTime * 0.85);
    float disp = wave * (0.022 + uEnergy * 0.048);
    vec3 displaced = position + normal * disp;

    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const INNER_MIST_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform vec3 uWarmTint;
  uniform vec3 uCoolTint;

  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    // Soft center-weighted atmospheric glow (no sharp second sphere edge)
    float centerGlow = pow(ndotv, 1.65);

    float split = clamp(dot(normalize(N.xy + vec2(0.0001)), normalize(vec2(-0.75, 0.58))) * 0.5 + 0.5, 0.0, 1.0);
    vec3 glowColor = mix(uCoolTint, uWarmTint, smoothstep(0.2, 0.82, split));
    float pulse = 0.85 + 0.15 * sin(uTime * 1.4 + vLocalPos.y * 2.0);

    vec3 hotspotDir = normalize(vec3(-0.38, 0.42, 0.55));
    float hotspot = pow(max(dot(normalize(vLocalPos), hotspotDir), 0.0), 4.0);
    vec3 color = glowColor * 0.58 + vec3(1.0, 0.94, 0.88) * hotspot * 0.52;

    float alpha = centerGlow * (0.28 + uEnergy * 0.14) * pulse;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.55));
  }
`;

const CORE_SHELL_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform vec3 uWarmTint;
  uniform vec3 uCoolTint;

  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);

    float fresnelRim = pow(1.0 - ndotv, 2.55);
    float softBody = pow(1.0 - ndotv, 1.15);

    // Bi-chromatic rim split: warm champagne-peach upper-left vs cool sapphire-periwinkle right
    float split = clamp(dot(normalize(N.xy + vec2(0.0001)), normalize(vec2(-0.78, 0.58))) * 0.5 + 0.5, 0.0, 1.0);
    vec3 rimColor = mix(uCoolTint, uWarmTint, smoothstep(0.18, 0.84, split));

    // Internal caustic veil
    float caustic = 0.5 + 0.5 * sin(vLocalPos.x * 3.1 - uTime * 0.9 + cos(vLocalPos.y * 2.8 + uTime * 0.65));
    vec3 mistColor = mix(uCoolTint * 0.55, uWarmTint * 0.72, caustic * 0.45);

    // Off-center incandescent hotspot inside upper-left hemisphere
    vec3 hotspotDir = normalize(vec3(-0.38, 0.42, 0.55));
    float hotspot = pow(max(dot(normalize(vLocalPos), hotspotDir), 0.0), 5.0);

    vec3 color = mistColor * (0.34 + softBody * 0.45);
    color += rimColor * fresnelRim * (1.25 + uEnergy * 0.55);
    color += vec3(1.0, 0.95, 0.89) * hotspot * (0.48 + uEnergy * 0.35);

    float alpha = clamp(0.16 + softBody * 0.28 + fresnelRim * 0.78, 0.0, 0.94);
    gl_FragColor = vec4(color, alpha);
  }
`;

const TRAIL_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const TRAIL_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uPhase;
  uniform float uEnergy;
  uniform float uOpacity;
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float coreMask = pow(clamp(abs(dot(N, V)), 0.0, 1.0), 0.65);

    float flow = fract(vUv.x * 1.45 - uTime * uSpeed + uPhase);
    float cometA = smoothstep(0.45, 0.96, flow) * smoothstep(1.0, 0.95, flow);
    float flowB = fract(vUv.x * 1.45 - uTime * uSpeed + uPhase + 0.5);
    float cometB = smoothstep(0.55, 0.97, flowB) * smoothstep(1.0, 0.96, flowB);

    float pulse = max(cometA, cometB * 0.72);
    float baseStrand = 0.14 + 0.12 * sin(vUv.x * 6.28318 + uTime);

    vec3 grad = mix(uColorA, uColorB, 0.5 + 0.5 * sin(vUv.x * 6.28318 + uPhase * 4.0));
    vec3 hotHead = vec3(1.0, 0.98, 0.95);

    vec3 color = mix(grad, hotHead, pow(pulse, 2.2) * 0.72);
    float intensity = (baseStrand + pulse * (1.28 + uEnergy * 0.85)) * coreMask * uOpacity;

    gl_FragColor = vec4(color * intensity, clamp(intensity, 0.0, 1.0));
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
    vec2 centered = vUv * 2.0 - 1.0;
    float d = length(centered);
    float falloff = exp(-d * d * 3.1) * smoothstep(1.0, 0.12, d);
    gl_FragColor = vec4(uColor, falloff * uOpacity);
  }
`;

const SHIELD_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uVisibility;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.4);
    float scan = 0.5 + 0.5 * sin(vLocalPos.y * 6.0 - uTime * 2.4);
    vec3 color = mix(vec3(0.45, 0.56, 1.0), vec3(0.75, 0.62, 1.0), scan);
    float alpha = (0.08 + fresnel * 0.52 + scan * 0.06) * uVisibility;
    gl_FragColor = vec4(color, alpha);
  }
`;

const STARDUST_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    vPhase = aPhase;
    vec3 p = position;
    p.y += sin(uTime * 0.32 + aPhase * 6.283) * 0.16;
    p.x += cos(uTime * 0.24 + aPhase * 4.5) * 0.12;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aScale * uPixelRatio * (22.0 / max(1.5, -mvPos.z));
    vAlpha = 0.32 + 0.38 * sin(uTime * 0.9 + aPhase * 6.283);
  }
`;

const STARDUST_FRAGMENT = /* glsl */ `
  uniform float uEnergy;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, d);
    vec3 warm = vec3(0.98, 0.72, 0.54);
    vec3 cool = vec3(0.62, 0.74, 1.0);
    vec3 color = mix(cool, warm, step(0.58, fract(vPhase * 7.13)));
    gl_FragColor = vec4(color, soft * (vAlpha + uEnergy * 0.22));
  }
`;

/* -------------------------------------------------------------------------- */
/*                         GEOMETRY GENERATORS                                */
/* -------------------------------------------------------------------------- */

interface TrailConfig {
  geometry: THREE.TubeGeometry;
  speed: number;
  phase: number;
  warm: boolean;
  scaleFactor: number;
}

function buildOrbitalTrails(isMobile: boolean): TrailConfig[] {
  const specs = [
    // Inner glowing embrace ribbons
    { rx: 2.15, ry: 1.55, rz: 1.9, tiltX: 0.45, tiltY: 0.3, tiltZ: 0.2, speed: 0.24, phase: 0.12, warm: true, r: 0.022, scaleFactor: 1.0 },
    { rx: 2.25, ry: 1.65, rz: 1.85, tiltX: -0.62, tiltY: 0.72, tiltZ: -0.35, speed: 0.21, phase: 0.48, warm: false, r: 0.022, scaleFactor: 1.0 },
    { rx: 1.98, ry: 1.92, rz: 1.68, tiltX: 0.95, tiltY: -0.4, tiltZ: 0.65, speed: 0.28, phase: 0.77, warm: true, r: 0.018, scaleFactor: 1.0 },
    { rx: 2.38, ry: 1.48, rz: 2.12, tiltX: -0.25, tiltY: -0.88, tiltZ: 0.48, speed: 0.19, phase: 0.29, warm: false, r: 0.02, scaleFactor: 1.0 },
    { rx: 2.05, ry: 2.15, rz: 1.55, tiltX: 1.15, tiltY: 0.25, tiltZ: -0.78, speed: 0.26, phase: 0.64, warm: true, r: 0.017, scaleFactor: 1.0 },
    { rx: 2.48, ry: 1.72, rz: 1.95, tiltX: -0.88, tiltY: -0.22, tiltZ: 0.92, speed: 0.22, phase: 0.91, warm: false, r: 0.019, scaleFactor: 1.0 },
    // Wide sweeping atmospheric orbital arcs across viewport
    { rx: 3.45, ry: 1.95, rz: 2.25, tiltX: 0.32, tiltY: 0.55, tiltZ: -0.28, speed: 0.16, phase: 0.05, warm: true, r: 0.026, scaleFactor: 1.08 },
    { rx: 3.75, ry: 2.15, rz: 2.45, tiltX: -0.48, tiltY: -0.45, tiltZ: 0.36, speed: 0.15, phase: 0.38, warm: false, r: 0.025, scaleFactor: 1.1 },
    { rx: 4.15, ry: 1.75, rz: 2.65, tiltX: 0.68, tiltY: -0.62, tiltZ: -0.42, speed: 0.14, phase: 0.69, warm: true, r: 0.024, scaleFactor: 1.12 },
    { rx: 3.9, ry: 2.35, rz: 2.15, tiltX: -0.76, tiltY: 0.38, tiltZ: 0.52, speed: 0.17, phase: 0.84, warm: false, r: 0.022, scaleFactor: 1.08 },
    { rx: 4.45, ry: 1.55, rz: 2.85, tiltX: 0.2, tiltY: 0.82, tiltZ: 0.24, speed: 0.13, phase: 0.53, warm: false, r: 0.021, scaleFactor: 1.15 },
    { rx: 3.25, ry: 2.45, rz: 1.95, tiltX: -0.35, tiltY: 0.9, tiltZ: -0.6, speed: 0.18, phase: 0.21, warm: true, r: 0.02, scaleFactor: 1.05 },
  ];

  const tubularSegments = isMobile ? 64 : 112;
  const radialSegments = isMobile ? 6 : 8;
  const euler = new THREE.Euler();

  return specs.map((spec) => {
    euler.set(spec.tiltX, spec.tiltY, spec.tiltZ);
    const pts: THREE.Vector3[] = [];
    const steps = 40;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const wobble = 1.0 + 0.08 * Math.sin(a * 3.0 + spec.phase * 6.0);
      const v = new THREE.Vector3(
        Math.cos(a) * spec.rx * wobble,
        Math.sin(a) * spec.ry,
        Math.sin(a * 2.0 + spec.phase * 4.0) * spec.rz * 0.45
      );
      v.applyEuler(euler);
      pts.push(v);
    }
    const curve = new THREE.CatmullRomCurve3(pts, true);
    const geometry = new THREE.TubeGeometry(
      curve,
      tubularSegments,
      spec.r,
      radialSegments,
      true
    );
    return {
      geometry,
      speed: spec.speed,
      phase: spec.phase,
      warm: spec.warm,
      scaleFactor: spec.scaleFactor,
    };
  });
}

function buildInternalFilaments(isMobile: boolean): TrailConfig[] {
  const count = isMobile ? 6 : 10;
  const configs: TrailConfig[] = [];
  const tubularSegments = isMobile ? 36 : 56;

  for (let idx = 0; idx < count; idx++) {
    const phi0 = (idx / count) * Math.PI * 2;
    const pts: THREE.Vector3[] = [];
    for (let s = 0; s <= 14; s++) {
      const u = s / 14;
      const theta = u * Math.PI * 2;
      const r = 0.62 + 0.88 * Math.abs(Math.sin(theta * 1.5 + idx * 0.7));
      const x = Math.cos(theta + phi0) * Math.sin(u * Math.PI + idx * 0.4) * r;
      const y = Math.sin(theta * 1.2 + idx * 0.9) * r * 0.85;
      const z = Math.cos(u * Math.PI * 2 + phi0 * 1.4) * r * 0.75;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts, true);
    configs.push({
      geometry: new THREE.TubeGeometry(curve, tubularSegments, 0.015, 6, true),
      speed: 0.34 + (idx % 3) * 0.08,
      phase: (idx * 0.19) % 1,
      warm: idx % 2 === 0,
      scaleFactor: 1,
    });
  }
  return configs;
}

function buildStardust(count: number) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const idx3 = i * 3;
    // Deterministic golden-ratio pseudo-distribution (SSR-safe & repeatable)
    const r1 = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const r2 = ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1;
    const r3 = ((Math.sin(i * 39.425) * 43758.5453) % 1 + 1) % 1;

    positions[idx3] = (r1 - 0.5) * 20;
    positions[idx3 + 1] = (r2 - 0.5) * 14;
    positions[idx3 + 2] = -1.5 - r3 * 9.5;
    scales[i] = 0.65 + r1 * 1.45;
    phases[i] = r2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  return geo;
}

/* -------------------------------------------------------------------------- */
/*                       6-ACT KEYFRAME CHOREOGRAPHY                          */
/* -------------------------------------------------------------------------- */

interface KeyframePose {
  t: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  spread: number;
  camZ: number;
}

const DESKTOP_POSES: KeyframePose[] = [
  { t: 0.0, x: 1.95, y: 0.06, z: 0.0, scale: 1.0, spread: 1.0, camZ: 7.5 },    // Act 1: Hero (right orb)
  { t: 0.22, x: -1.85, y: -0.05, z: -0.2, scale: 0.94, spread: 1.08, camZ: 7.2 }, // Act 2: Concierge (left orb)
  { t: 0.38, x: 1.95, y: 0.08, z: 0.1, scale: 0.92, spread: 0.98, camZ: 7.3 },  // Act 3.1: Merchant AI (right + amber rings)
  { t: 0.50, x: -1.9, y: 0.0, z: 0.0, scale: 0.92, spread: 1.05, camZ: 7.4 },   // Act 3.2: DuyDev Studio (left + docker nodes)
  { t: 0.62, x: 1.9, y: -0.06, z: 0.1, scale: 0.95, spread: 1.02, camZ: 7.2 },  // Act 3.3: DanDan (right + ONNX shield)
  { t: 0.74, x: 0.0, y: 0.05, z: -0.8, scale: 0.86, spread: 1.28, camZ: 8.1 },  // Act 4: Skills Constellation
  { t: 0.87, x: 0.0, y: -0.15, z: -1.2, scale: 0.82, spread: 1.38, camZ: 8.4 }, // Act 5: Credentials Horizon
  { t: 1.0, x: 0.0, y: 0.12, z: -0.35, scale: 1.04, spread: 1.12, camZ: 7.4 },  // Act 6: Center-Stage Finale
];

function sampleChoreography(scroll: number, isMobile: boolean) {
  let a = DESKTOP_POSES[0];
  let b = DESKTOP_POSES[DESKTOP_POSES.length - 1];
  for (let i = 0; i < DESKTOP_POSES.length - 1; i++) {
    if (scroll >= DESKTOP_POSES[i].t && scroll <= DESKTOP_POSES[i + 1].t) {
      a = DESKTOP_POSES[i];
      b = DESKTOP_POSES[i + 1];
      break;
    }
  }
  const span = Math.max(0.0001, b.t - a.t);
  const raw = THREE.MathUtils.clamp((scroll - a.t) / span, 0, 1);
  const k = raw * raw * (3 - 2 * raw); // smoothstep

  const xScale = isMobile ? 0.32 : 1.0;
  const mobileScaleMul = isMobile ? 0.64 : 1.0;
  const mobileCamAdd = isMobile ? 1.55 : 0.0;

  return {
    x: THREE.MathUtils.lerp(a.x, b.x, k) * xScale,
    y: THREE.MathUtils.lerp(a.y, b.y, k) + (isMobile ? -0.95 : 0),
    z: THREE.MathUtils.lerp(a.z, b.z, k) - (isMobile ? 0.65 : 0),
    scale: THREE.MathUtils.lerp(a.scale, b.scale, k) * mobileScaleMul,
    spread: THREE.MathUtils.lerp(a.spread, b.spread, k),
    camZ: THREE.MathUtils.lerp(a.camZ, b.camZ, k) + mobileCamAdd,
  };
}

function bandWeight(val: number, center: number, halfWidth: number): number {
  const d = Math.abs(val - center) / halfWidth;
  return d >= 1 ? 0 : 1 - d * d * (3 - 2 * d);
}

/* -------------------------------------------------------------------------- */
/*                           R3F SCENE COMPONENT                              */
/* -------------------------------------------------------------------------- */

const SKILL_PALETTES: Record<number, { warm: [number, number, number]; cool: [number, number, number] }> = {
  0: { warm: [0.973, 0.690, 0.494], cool: [0.435, 0.549, 1.0] },      // Default peach + sapphire
  1: { warm: [1.0, 0.64, 0.48], cool: [0.68, 0.48, 1.0] },           // AI Agent: coral + violet
  2: { warm: [0.98, 0.76, 0.46], cool: [0.35, 0.76, 0.96] },         // Core Langs: amber + cyan
  3: { warm: [0.52, 0.85, 0.98], cool: [0.38, 0.58, 1.0] },          // Infra/Docker: ice + cobalt
  4: { warm: [0.95, 0.72, 0.62], cool: [0.58, 0.72, 1.0] },          // Tools: rose-peach + periwinkle
};

function SpatialCoreRig({ isMobile }: { isMobile: boolean }) {
  const rigRef = useRef<THREE.Group>(null);
  const coreGroupRef = useRef<THREE.Group>(null);
  const internalGroupRef = useRef<THREE.Group>(null);
  const trailsGroupRef = useRef<THREE.Group>(null);
  const scannerGroupRef = useRef<THREE.Group>(null);
  const dockerGroupRef = useRef<THREE.Group>(null);
  const shieldMeshRef = useRef<THREE.Mesh>(null);

  const shellMatRef = useRef<THREE.ShaderMaterial>(null);
  const innerShellMatRef = useRef<THREE.ShaderMaterial>(null);
  const shieldMatRef = useRef<THREE.ShaderMaterial>(null);
  const stardustMatRef = useRef<THREE.ShaderMaterial>(null);
  const trailMatRefs = useRef<(THREE.ShaderMaterial | null)[]>([]);
  const filamentMatRefs = useRef<(THREE.ShaderMaterial | null)[]>([]);
  const scannerMatRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const dockerMatRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);

  const smoothedScroll = useRef(0);
  const smoothedPointer = useRef({ x: 0, y: 0 });
  const smoothedWarm = useRef(new THREE.Color(0.973, 0.69, 0.494));
  const smoothedCool = useRef(new THREE.Color(0.435, 0.549, 1.0));
  const targetWarm = useMemo(() => new THREE.Color(), []);
  const targetCool = useMemo(() => new THREE.Color(), []);

  const orbitalTrails = useMemo(() => buildOrbitalTrails(isMobile), [isMobile]);
  const internalFilaments = useMemo(
    () => buildInternalFilaments(isMobile),
    [isMobile]
  );
  const stardustGeo = useMemo(
    () => buildStardust(isMobile ? 620 : 1450),
    [isMobile]
  );

  const dockerNodeOffsets = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        return new THREE.Vector3(
          Math.cos(angle) * 2.55,
          Math.sin(angle * 2) * 0.72,
          Math.sin(angle) * 2.55
        );
      }),
    []
  );

  const shellUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uEnergy: { value: 0 },
      uWarmTint: { value: new THREE.Color(0.973, 0.69, 0.494) },
      uCoolTint: { value: new THREE.Color(0.435, 0.549, 1.0) },
    }),
    []
  );

  const innerShellUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uEnergy: { value: 0 },
      uWarmTint: { value: new THREE.Color(1.0, 0.74, 0.54) },
      uCoolTint: { value: new THREE.Color(0.54, 0.66, 1.0) },
    }),
    []
  );

  const shieldUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uVisibility: { value: 0 },
    }),
    []
  );

  const stardustUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 1.5) : 1 },
      uEnergy: { value: 0 },
    }),
    []
  );

  const auraWarmUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#f8b07e") },
      uOpacity: { value: 0.24 },
    }),
    []
  );

  const auraCoolUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#6f8cff") },
      uOpacity: { value: 0.26 },
    }),
    []
  );

  const auraCoreUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#ffe4d1") },
      uOpacity: { value: 0.22 },
    }),
    []
  );

  const sphereSegments = isMobile ? 36 : 64;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const motionScale = sceneSignals.reducedMotion ? 0.15 : 1.0;

    stepHoldEnergy(dt);
    decayConciergePulse(dt);

    smoothedScroll.current = THREE.MathUtils.lerp(
      smoothedScroll.current,
      sceneSignals.scrollProgress,
      1 - Math.exp(-5.2 * dt)
    );
    smoothedPointer.current.x = THREE.MathUtils.lerp(
      smoothedPointer.current.x,
      sceneSignals.pointerX,
      1 - Math.exp(-5.0 * dt)
    );
    smoothedPointer.current.y = THREE.MathUtils.lerp(
      smoothedPointer.current.y,
      sceneSignals.pointerY,
      1 - Math.exp(-5.0 * dt)
    );

    const scroll = smoothedScroll.current;
    const totalEnergy = Math.min(
      1.3,
      sceneSignals.holdEnergy + sceneSignals.conciergePulse * 0.9
    );
    const t = state.clock.elapsedTime * motionScale;

    // 1. Sample 6-Act scroll choreography + pointer parallax + hold zoom
    const pose = sampleChoreography(scroll, isMobile);
    if (rigRef.current) {
      const targetX = pose.x + smoothedPointer.current.x * 0.28;
      const targetY = pose.y + smoothedPointer.current.y * 0.22;
      const targetZ = pose.z - sceneSignals.modalOpen * 0.85;
      rigRef.current.position.set(targetX, targetY, targetZ);

      const pulseScale = pose.scale * (1.0 + totalEnergy * 0.14);
      rigRef.current.scale.setScalar(pulseScale);
    }

    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      pose.camZ - sceneSignals.holdEnergy * 0.65,
      1 - Math.exp(-4.5 * dt)
    );
    state.camera.position.x = smoothedPointer.current.x * 0.18;
    state.camera.position.y = smoothedPointer.current.y * 0.14;

    // 2. Skill hover chromatic shift
    const pal = SKILL_PALETTES[sceneSignals.skillAccentIndex] ?? SKILL_PALETTES[0];
    targetWarm.setRGB(pal.warm[0], pal.warm[1], pal.warm[2]);
    targetCool.setRGB(pal.cool[0], pal.cool[1], pal.cool[2]);
    smoothedWarm.current.lerp(targetWarm, 1 - Math.exp(-4.0 * dt));
    smoothedCool.current.lerp(targetCool, 1 - Math.exp(-4.0 * dt));

    // 3. Update core shell & inner mist uniforms
    if (shellMatRef.current) {
      shellMatRef.current.uniforms.uTime.value = t;
      shellMatRef.current.uniforms.uEnergy.value = totalEnergy;
      (shellMatRef.current.uniforms.uWarmTint.value as THREE.Color).copy(
        smoothedWarm.current
      );
      (shellMatRef.current.uniforms.uCoolTint.value as THREE.Color).copy(
        smoothedCool.current
      );
    }
    if (innerShellMatRef.current) {
      innerShellMatRef.current.uniforms.uTime.value = t * 1.15;
      innerShellMatRef.current.uniforms.uEnergy.value = totalEnergy;
    }

    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y =
        t * 0.14 + smoothedPointer.current.x * 0.25;
      coreGroupRef.current.rotation.x = smoothedPointer.current.y * 0.18;
    }

    if (internalGroupRef.current) {
      internalGroupRef.current.rotation.y = -t * (0.28 + totalEnergy * 0.55);
      internalGroupRef.current.rotation.x = t * (0.19 + totalEnergy * 0.35);
    }

    // 4. Update orbital light trails & internal filaments
    const speedMul = 1.0 + totalEnergy * 1.85;
    const modalDim = (1.0 - sceneSignals.modalOpen * 0.42) * (isMobile ? 0.72 : 1.0);

    if (trailsGroupRef.current) {
      trailsGroupRef.current.scale.setScalar(pose.spread);
      trailsGroupRef.current.rotation.y =
        t * 0.08 + smoothedPointer.current.x * 0.18;
      trailsGroupRef.current.rotation.x =
        smoothedPointer.current.y * 0.14 + scroll * 0.45;
    }

    trailMatRefs.current.forEach((mat, idx) => {
      if (!mat) return;
      const cfg = orbitalTrails[idx];
      if (!cfg) return;
      mat.uniforms.uTime.value = t * speedMul;
      mat.uniforms.uEnergy.value = totalEnergy;
      mat.uniforms.uOpacity.value = (0.95 + totalEnergy * 0.25) * modalDim;
      if (cfg.warm) {
        (mat.uniforms.uColorA.value as THREE.Color).copy(smoothedWarm.current);
      } else {
        (mat.uniforms.uColorA.value as THREE.Color).copy(smoothedCool.current);
      }
    });

    filamentMatRefs.current.forEach((mat) => {
      if (!mat) return;
      mat.uniforms.uTime.value = t * speedMul;
      mat.uniforms.uEnergy.value = totalEnergy;
      mat.uniforms.uOpacity.value = 0.88 * modalDim;
    });

    // 5. Act 3 Project-Specific Secondary 3D Morphs
    const p1Weight = bandWeight(scroll, 0.38, 0.085);
    const p2Weight = bandWeight(scroll, 0.50, 0.085);
    const p3Weight = bandWeight(scroll, 0.62, 0.085);

    if (scannerGroupRef.current) {
      scannerGroupRef.current.visible = p1Weight > 0.01;
      scannerGroupRef.current.scale.setScalar(0.85 + p1Weight * 0.15);
      scannerGroupRef.current.rotation.z = t * 0.45;
      scannerGroupRef.current.rotation.x = 0.72 + t * 0.22;
      scannerMatRefs.current.forEach((m) => {
        if (m) m.opacity = p1Weight * 0.48 * modalDim;
      });
    }

    if (dockerGroupRef.current) {
      dockerGroupRef.current.visible = p2Weight > 0.01;
      dockerGroupRef.current.rotation.y = t * 0.32;
      dockerGroupRef.current.rotation.z = Math.sin(t * 0.3) * 0.14;
      dockerGroupRef.current.scale.setScalar(0.8 + p2Weight * 0.2);
      dockerMatRefs.current.forEach((m) => {
        if (m) m.opacity = p2Weight * 0.55 * modalDim;
      });
    }

    if (shieldMeshRef.current && shieldMatRef.current) {
      shieldMeshRef.current.visible = p3Weight > 0.01;
      shieldMeshRef.current.rotation.y = -t * 0.22;
      shieldMeshRef.current.rotation.x = t * 0.12;
      shieldMatRef.current.uniforms.uTime.value = t;
      shieldMatRef.current.uniforms.uVisibility.value = p3Weight * modalDim;
    }

    // 6. Stardust
    if (stardustMatRef.current) {
      stardustMatRef.current.uniforms.uTime.value = t;
      stardustMatRef.current.uniforms.uEnergy.value = totalEnergy;
    }
  });

  return (
    <>
      {/* Depth Stardust Field */}
      <points geometry={stardustGeo}>
        <shaderMaterial
          ref={stardustMatRef}
          vertexShader={STARDUST_VERTEX}
          fragmentShader={STARDUST_FRAGMENT}
          uniforms={stardustUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Main Choreographed 3D Sculpture Rig */}
      <group ref={rigRef} position={[1.95, 0.06, 0]}>
        {/* Volumetric Additive Outer Aura Sprites */}
        <mesh position={[-0.75, 0.65, -1.6]}>
          <planeGeometry args={[7.2, 7.2]} />
          <shaderMaterial
            vertexShader={AURA_VERTEX}
            fragmentShader={AURA_FRAGMENT}
            uniforms={auraWarmUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh position={[0.85, -0.55, -1.7]}>
          <planeGeometry args={[7.4, 7.4]} />
          <shaderMaterial
            vertexShader={AURA_VERTEX}
            fragmentShader={AURA_FRAGMENT}
            uniforms={auraCoolUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh position={[-0.25, 0.35, -0.8]}>
          <planeGeometry args={[4.4, 4.4]} />
          <shaderMaterial
            vertexShader={AURA_VERTEX}
            fragmentShader={AURA_FRAGMENT}
            uniforms={auraCoreUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Core Sphere + Inner Plasma + Internal Light Filaments */}
        <group ref={coreGroupRef}>
          {/* Inner incandescent diffuse mist (soft center glow, zero hard inner ring) */}
          <mesh>
            <sphereGeometry args={[1.56, sphereSegments, sphereSegments]} />
            <shaderMaterial
              ref={innerShellMatRef}
              vertexShader={CORE_SHELL_VERTEX}
              fragmentShader={INNER_MIST_FRAGMENT}
              uniforms={innerShellUniforms}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>

          {/* Outer luminous Fresnel shell */}
          <mesh>
            <sphereGeometry args={[1.74, sphereSegments, sphereSegments]} />
            <shaderMaterial
              ref={shellMatRef}
              vertexShader={CORE_SHELL_VERTEX}
              fragmentShader={CORE_SHELL_FRAGMENT}
              uniforms={shellUniforms}
              transparent
              depthWrite={false}
              side={THREE.FrontSide}
            />
          </mesh>

          {/* Internal crisscrossed glowing filaments */}
          <group ref={internalGroupRef}>
            {internalFilaments.map((fil, idx) => (
              <mesh key={`fil-${idx}`} geometry={fil.geometry}>
                <shaderMaterial
                  ref={(el) => {
                    filamentMatRefs.current[idx] = el;
                  }}
                  vertexShader={TRAIL_VERTEX}
                  fragmentShader={TRAIL_FRAGMENT}
                  uniforms={{
                    uTime: { value: 0 },
                    uSpeed: { value: fil.speed },
                    uPhase: { value: fil.phase },
                    uEnergy: { value: 0 },
                    uOpacity: { value: 0.9 },
                    uColorA: {
                      value: new THREE.Color(fil.warm ? "#ffcfab" : "#c7d6ff"),
                    },
                    uColorB: { value: new THREE.Color("#ffffff") },
                  }}
                  transparent
                  depthWrite={false}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
            ))}
          </group>
        </group>

        {/* 12 Sweeping 3D Orbital Light Trails */}
        <group ref={trailsGroupRef}>
          {orbitalTrails.map((trail, idx) => (
            <mesh
              key={`trail-${idx}`}
              geometry={trail.geometry}
              scale={trail.scaleFactor}
            >
              <shaderMaterial
                ref={(el) => {
                  trailMatRefs.current[idx] = el;
                }}
                vertexShader={TRAIL_VERTEX}
                fragmentShader={TRAIL_FRAGMENT}
                uniforms={{
                  uTime: { value: 0 },
                  uSpeed: { value: trail.speed },
                  uPhase: { value: trail.phase },
                  uEnergy: { value: 0 },
                  uOpacity: { value: 1.0 },
                  uColorA: {
                    value: new THREE.Color(trail.warm ? "#f8b07e" : "#6f8cff"),
                  },
                  uColorB: {
                    value: new THREE.Color(trail.warm ? "#ffd4b8" : "#bdd0ff"),
                  },
                }}
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          ))}
        </group>

        {/* Act 3.1 Morph: Warm Amber AI Vision Scanner Rings */}
        <group ref={scannerGroupRef} visible={false}>
          {[
            [2.16, 0.014, 0.2, 0.0],
            [2.42, 0.011, -0.75, 0.55],
            [2.68, 0.01, 0.95, -0.4],
          ].map(([rad, tube, rx, ry], idx) => (
            <mesh key={`scan-${idx}`} rotation={[rx, ry, 0]}>
              <torusGeometry args={[rad, tube, 12, 96]} />
              <meshBasicMaterial
                ref={(el) => {
                  scannerMatRefs.current[idx] = el;
                }}
                color="#f8b07e"
                transparent
                opacity={0}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          ))}
        </group>

        {/* Act 3.2 Morph: Structured Docker Container Nodes */}
        <group ref={dockerGroupRef} visible={false}>
          {dockerNodeOffsets.map((pos, idx) => (
            <mesh
              key={`docker-${idx}`}
              position={pos}
              rotation={[idx * 0.6, idx * 0.9, 0]}
            >
              <octahedronGeometry args={[0.24, 0]} />
              <meshBasicMaterial
                ref={(el) => {
                  dockerMatRefs.current[idx] = el;
                }}
                color="#7dd3fc"
                wireframe
                transparent
                opacity={0}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          ))}
        </group>

        {/* Act 3.3 Morph: Browser-Local ONNX Geodesic Privacy Shield */}
        <mesh ref={shieldMeshRef} visible={false}>
          <icosahedronGeometry args={[2.16, 2]} />
          <shaderMaterial
            ref={shieldMatRef}
            vertexShader={CORE_SHELL_VERTEX}
            fragmentShader={SHIELD_FRAGMENT}
            uniforms={shieldUniforms}
            wireframe
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>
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
          camera={{ position: [0, 0, 7.5], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
        >
          <SpatialCoreRig isMobile={isMobile} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
