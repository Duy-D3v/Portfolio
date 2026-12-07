"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneSignals } from "@/lib/sceneSignals";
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

    // Finite-difference analytical normal perturbation for silky liquid reflections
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
  uniform vec3 uPrimaryTeal;
  uniform vec3 uAccentAmber;

  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vRipple;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);

    // Velvety Fresnel rim + deep obsidian-blue translucent interior
    float fresnelRim = pow(1.0 - ndotv, 2.7);
    float midSheen = pow(1.0 - ndotv, 1.45);
    float coreDepth = pow(ndotv, 1.9);

    vec3 obsidianInterior = vec3(0.022, 0.048, 0.115);
    vec3 deepCyanGlass = vec3(0.055, 0.165, 0.285);

    // Warm golden-amber inner core luminescence off-center
    vec3 amberAxis = normalize(vec3(-0.32, 0.28, 0.68));
    float amberFocus = pow(max(dot(normalize(vLocalPos), amberAxis), 0.0), 3.6);
    float wavePulse = 0.88 + 0.12 * sin(uTime * 0.95 + vRipple * 18.0);

    // Specular optical studio highlight
    vec3 keyLight = normalize(vec3(-0.48, 0.65, 0.62));
    vec3 H = normalize(keyLight + V);
    float specular = pow(max(dot(N, H), 0.0), 48.0);

    vec3 color = mix(obsidianInterior, deepCyanGlass, midSheen * 0.68 + 0.15);
    color += uAccentAmber * amberFocus * coreDepth * 0.62 * wavePulse;
    color += uPrimaryTeal * fresnelRim * (1.18 + vRipple * 3.5);
    color += uAccentAmber * fresnelRim * smoothstep(-0.2, 0.85, -N.x) * 0.28;
    color += vec3(0.95, 0.98, 1.0) * specular * 0.42;

    float alpha = clamp((0.36 + midSheen * 0.34 + fresnelRim * 0.62) * uGlobalOpacity, 0.0, 0.94);
    gl_FragColor = vec4(color, alpha);
  }
`;

const ORBIT_RING_VERTEX = /* glsl */ `
  varying vec3 vLocalPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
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
    // Razor-thin Gaussian cross-section
    float radialGlow = exp(-pow((radialNorm - 0.5) * 3.2, 2.0));

    float angle = atan(vLocalPos.y, vLocalPos.x);
    float arcPhase = fract((angle / 6.2831853) - uTime * uSpeed + uPhase);

    // Smooth single-arc fade dissolving into space
    float arcAlpha = smoothstep(0.05, 0.62, arcPhase) * smoothstep(1.0, 0.82, arcPhase);
    float subtleBase = 0.08 + 0.92 * pow(arcAlpha, 1.35);

    float dashMask = 1.0;
    if (uDashed > 0.5) {
      float ticks = smoothstep(0.2, 0.55, sin(angle * 36.0 - uTime * 2.0));
      dashMask = 0.35 + 0.65 * ticks;
    }

    vec3 highlight = mix(uColor, vec3(0.96, 0.98, 1.0), pow(arcAlpha, 4.0) * 0.55);
    float alpha = radialGlow * subtleBase * dashMask * uOpacity;

    gl_FragColor = vec4(highlight * (1.1 + arcAlpha * 0.45), clamp(alpha, 0.0, 0.92));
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
    float glow = exp(-d * d * 3.6) * smoothstep(1.0, 0.18, d);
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
    vec3 col = mix(vec3(0.22, 0.74, 0.97), vec3(0.55, 0.52, 0.98), band);
    float alpha = (0.03 + fresnel * 0.52) * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

const PARTICLE_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;
  varying float vWarm;

  void main() {
    vWarm = step(0.68, fract(aPhase * 5.37));
    float angle = uTime * (0.06 + aPhase * 0.06);
    float s = sin(angle);
    float c = cos(angle);

    vec3 p = position;
    vec3 rotated = vec3(p.x * c - p.z * s, p.y + sin(uTime * 0.5 + aPhase * 6.283) * 0.08, p.x * s + p.z * c);

    vec4 mvPos = modelViewMatrix * vec4(rotated, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aScale * uPixelRatio * (18.0 / max(1.8, -mvPos.z));
    vAlpha = 0.35 + 0.45 * sin(uTime * 1.1 + aPhase * 6.283);
  }
`;

const PARTICLE_FRAGMENT = /* glsl */ `
  uniform float uGlobalOpacity;
  varying float vAlpha;
  varying float vWarm;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.06, d);
    vec3 teal = vec3(0.22, 0.78, 0.92);
    vec3 amber = vec3(0.98, 0.75, 0.16);
    vec3 col = mix(teal, amber, vWarm);
    gl_FragColor = vec4(col, soft * vAlpha * uGlobalOpacity);
  }
`;

/* -------------------------------------------------------------------------- */
/*                         HELPERS & CHOREOGRAPHY                             */
/* -------------------------------------------------------------------------- */

function buildOrbitalParticles(count: number) {
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const r1 = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const r2 = ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1;
    const r3 = ((Math.sin(i * 39.425) * 43758.5453) % 1 + 1) % 1;

    const theta = r1 * Math.PI * 2;
    const radius = 1.75 + r2 * 1.25;
    const y = (r3 - 0.5) * 1.9;

    positions[i * 3] = Math.cos(theta) * radius;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(theta) * radius;
    scales[i] = 0.9 + r1 * 1.4;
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
  { t: 0.0, x: 2.15, y: -0.15, z: 0.0, scale: 0.98, opacity: 1.0 },   // Act 1: Hero (right side, below navbar)
  { t: 0.23, x: 2.25, y: 0.0, z: 0.0, scale: 0.94, opacity: 0.94 },    // Act 2.1: Merchant AI Copilot (card left -> orb right)
  { t: 0.37, x: -2.25, y: 0.0, z: 0.0, scale: 0.94, opacity: 0.94 },   // Act 2.2: DuyDev Studio (card right -> orb left)
  { t: 0.53, x: 2.25, y: -0.05, z: 0.0, scale: 0.94, opacity: 0.94 },  // Act 2.3: DanDan (card left -> orb right)
  { t: 0.70, x: 2.75, y: -1.15, z: -1.2, scale: 0.68, opacity: 0.35 }, // Act 3: Skills (calm corner ambient)
  { t: 0.85, x: -2.7, y: -1.15, z: -1.3, scale: 0.66, opacity: 0.35 }, // Act 4: Credentials (calm opposite corner)
  { t: 1.0, x: 2.45, y: -1.1, z: -1.1, scale: 0.68, opacity: 0.36 },   // Act 5: Contact (calm horizon corner)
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
    // On mobile, stay tucked low-right & restrained so foreground text stays crystal clear
    return {
      x: 0.72,
      y: -1.75,
      z: -1.1,
      scale: 0.56,
      opacity: THREE.MathUtils.lerp(0.46, 0.28, scroll),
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

const SKILL_TINTS: Record<number, { teal: [number, number, number]; amber: [number, number, number] }> = {
  0: { teal: [0.176, 0.831, 0.749], amber: [0.984, 0.749, 0.141] }, // #2dd4bf + #fbbf24
  1: { teal: [0.220, 0.741, 0.973], amber: [0.984, 0.749, 0.141] }, // AI Agent: cyan-sky + amber
  2: { teal: [0.176, 0.831, 0.749], amber: [0.961, 0.620, 0.043] }, // Core Langs: teal + gold
  3: { teal: [0.320, 0.820, 0.990], amber: [0.220, 0.741, 0.973] }, // Infra/Docker: cool ice cyan
  4: { teal: [0.480, 0.760, 0.980], amber: [0.984, 0.749, 0.141] }, // Tools: sky + amber
};

/* -------------------------------------------------------------------------- */
/*                           R3F SCENE COMPONENT                              */
/* -------------------------------------------------------------------------- */

function LiquidNeuralCoreRig({ isMobile }: { isMobile: boolean }) {
  const rigRef = useRef<THREE.Group>(null);
  const ringsGroupRef = useRef<THREE.Group>(null);
  const scannerRingRef = useRef<THREE.Mesh>(null);
  const studioHalosRef = useRef<THREE.Group>(null);
  const shieldMeshRef = useRef<THREE.Mesh>(null);

  const coreMatRef = useRef<THREE.ShaderMaterial>(null);
  const ringMatRefs = useRef<(THREE.ShaderMaterial | null)[]>([]);
  const scannerMatRef = useRef<THREE.ShaderMaterial>(null);
  const studioMatRefs = useRef<(THREE.ShaderMaterial | null)[]>([]);
  const shieldMatRef = useRef<THREE.ShaderMaterial>(null);
  const particleMatRef = useRef<THREE.ShaderMaterial>(null);
  const auraCyanMatRef = useRef<THREE.ShaderMaterial>(null);
  const auraAmberMatRef = useRef<THREE.ShaderMaterial>(null);

  const smoothedScroll = useRef(0);
  const smoothedPointer = useRef({ x: 0, y: 0 });
  const smoothedOpacity = useRef(1);
  const smoothedTeal = useRef(new THREE.Color(0.176, 0.831, 0.749));
  const smoothedAmber = useRef(new THREE.Color(0.984, 0.749, 0.141));
  const targetTeal = useMemo(() => new THREE.Color(), []);
  const targetAmber = useMemo(() => new THREE.Color(), []);

  const particlesGeo = useMemo(
    () => buildOrbitalParticles(isMobile ? 42 : 82),
    [isMobile]
  );

  const ringSpecs = useMemo(
    () => [
      { inner: 1.84, outer: 1.872, rot: [1.12, 0.34, 0.18] as const, speed: 0.085, phase: 0.12, color: "#2dd4bf" },
      { inner: 2.12, outer: 2.148, rot: [0.68, -0.52, -0.35] as const, speed: -0.068, phase: 0.47, color: "#fbbf24" },
      { inner: 2.38, outer: 2.404, rot: [1.44, 0.18, 0.62] as const, speed: 0.055, phase: 0.81, color: "#38bdf8" },
    ],
    []
  );

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uGlobalOpacity: { value: 1 },
      uPrimaryTeal: { value: new THREE.Color("#2dd4bf") },
      uAccentAmber: { value: new THREE.Color("#fbbf24") },
    }),
    []
  );

  const auraCyanUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#2dd4bf") },
      uOpacity: { value: 0.16 },
    }),
    []
  );

  const auraAmberUniforms = useMemo(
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
      uGlobalOpacity: { value: 1 },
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
      1 - Math.exp(-4.5 * dt)
    );
    smoothedPointer.current.y = THREE.MathUtils.lerp(
      smoothedPointer.current.y,
      sceneSignals.pointerY,
      1 - Math.exp(-4.5 * dt)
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

    // Skill hover tint interpolation
    const pal = SKILL_TINTS[sceneSignals.skillAccentIndex] ?? SKILL_TINTS[0];
    targetTeal.setRGB(pal.teal[0], pal.teal[1], pal.teal[2]);
    targetAmber.setRGB(pal.amber[0], pal.amber[1], pal.amber[2]);
    smoothedTeal.current.lerp(targetTeal, 1 - Math.exp(-4.0 * dt));
    smoothedAmber.current.lerp(targetAmber, 1 - Math.exp(-4.0 * dt));

    if (rigRef.current) {
      rigRef.current.position.set(
        pose.x + smoothedPointer.current.x * 0.24,
        pose.y + smoothedPointer.current.y * 0.18,
        pose.z
      );
      rigRef.current.scale.setScalar(pose.scale);
      rigRef.current.rotation.y = smoothedPointer.current.x * 0.16;
      rigRef.current.rotation.x = smoothedPointer.current.y * 0.12;
    }

    if (coreMatRef.current) {
      coreMatRef.current.uniforms.uTime.value = t;
      coreMatRef.current.uniforms.uGlobalOpacity.value = smoothedOpacity.current;
      (coreMatRef.current.uniforms.uPrimaryTeal.value as THREE.Color).copy(
        smoothedTeal.current
      );
      (coreMatRef.current.uniforms.uAccentAmber.value as THREE.Color).copy(
        smoothedAmber.current
      );
    }

    if (auraCyanMatRef.current) {
      auraCyanMatRef.current.uniforms.uOpacity.value = 0.16 * smoothedOpacity.current;
      (auraCyanMatRef.current.uniforms.uColor.value as THREE.Color).copy(
        smoothedTeal.current
      );
    }
    if (auraAmberMatRef.current) {
      auraAmberMatRef.current.uniforms.uOpacity.value = 0.12 * smoothedOpacity.current;
      (auraAmberMatRef.current.uniforms.uColor.value as THREE.Color).copy(
        smoothedAmber.current
      );
    }

    if (ringsGroupRef.current) {
      ringsGroupRef.current.rotation.y = t * 0.08;
    }
    ringMatRefs.current.forEach((mat, idx) => {
      if (!mat) return;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uOpacity.value = 0.78 * smoothedOpacity.current;
      if (idx === 0) {
        (mat.uniforms.uColor.value as THREE.Color).copy(smoothedTeal.current);
      } else if (idx === 1) {
        (mat.uniforms.uColor.value as THREE.Color).copy(smoothedAmber.current);
      }
    });

    if (particleMatRef.current) {
      particleMatRef.current.uniforms.uTime.value = t;
      particleMatRef.current.uniforms.uGlobalOpacity.value = smoothedOpacity.current;
    }

    // Act 2 Project Morphs
    const p1Weight = bandWeight(scroll, 0.23, 0.08);
    const p2Weight = bandWeight(scroll, 0.37, 0.08);
    const p3Weight = bandWeight(scroll, 0.53, 0.09);

    if (scannerRingRef.current && scannerMatRef.current) {
      scannerRingRef.current.visible = p1Weight > 0.01;
      scannerRingRef.current.rotation.z = t * 0.28;
      scannerMatRef.current.uniforms.uTime.value = t;
      scannerMatRef.current.uniforms.uOpacity.value = p1Weight * 0.85 * smoothedOpacity.current;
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
      shieldMatRef.current.uniforms.uOpacity.value = p3Weight * smoothedOpacity.current;
    }
  });

  return (
    <group ref={rigRef} position={[2.15, -0.15, 0]}>
      {/* Restrained Volumetric Depth Auras */}
      <mesh position={[0.2, -0.1, -1.5]}>
        <planeGeometry args={[5.4, 5.4]} />
        <shaderMaterial
          ref={auraCyanMatRef}
          vertexShader={AURA_VERTEX}
          fragmentShader={AURA_FRAGMENT}
          uniforms={auraCyanUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[-0.35, 0.3, -1.2]}>
        <planeGeometry args={[3.8, 3.8]} />
        <shaderMaterial
          ref={auraAmberMatRef}
          vertexShader={AURA_VERTEX}
          fragmentShader={AURA_FRAGMENT}
          uniforms={auraAmberUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Smooth Organic Liquid Neural Core Sphere */}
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

      {/* 3 Razor-Thin Luminous Orbital Rings */}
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
                uColor: { value: new THREE.Color(spec.color) },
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

      {/* Sparse Orbital Micro-Particles */}
      <points geometry={particlesGeo}>
        <shaderMaterial
          ref={particleMatRef}
          vertexShader={PARTICLE_VERTEX}
          fragmentShader={PARTICLE_FRAGMENT}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Project 01 Morph: Warm Amber Precision Scanner Ring */}
      <mesh
        ref={scannerRingRef}
        visible={false}
        rotation={[1.28, -0.24, 0]}
      >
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

      {/* Project 02 Morph: Cyan Architectural Double Halo */}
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

      {/* Project 03 Morph: Smooth Violet-Cyan Protective Fresnel Shell (NO wireframe) */}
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
