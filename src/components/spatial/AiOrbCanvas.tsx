"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { decayOrbPulse, sceneSignals } from "@/lib/sceneSignals";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

const ORB_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uThinking;
  uniform float uPulse;
  uniform vec2 uPointer;

  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vDisplacement;

  float harmonicFluid(vec3 p, float t, float energy) {
    float n1 = sin(p.x * 3.4 + t * 1.45) * cos(p.y * 3.1 - t * 1.15);
    float n2 = sin(p.z * 3.8 + t * 1.75) * cos(p.x * 2.6 + p.y * 2.4);
    float swirl = sin((p.x + p.y + p.z) * 4.5 - t * (1.8 + energy * 3.2));
    return (n1 * 0.45 + n2 * 0.35 + swirl * 0.2) * (0.042 + energy * 0.055);
  }

  void main() {
    float energy = clamp(uThinking + uPulse * 0.65, 0.0, 1.4);
    float breath = sin(uTime * 1.8) * 0.018;
    float disp = harmonicFluid(position, uTime, energy) + breath;

    vec3 displaced = position + normal * disp;

    // Finite-difference perturbed normal for liquid caustic ripples
    float eps = 0.04;
    vec3 tangentA = normalize(cross(normal, abs(normal.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
    vec3 tangentB = normalize(cross(normal, tangentA));
    float dA = harmonicFluid(position + tangentA * eps, uTime, energy);
    float dB = harmonicFluid(position + tangentB * eps, uTime, energy);
    vec3 perturbedNormal = normalize(normal - tangentA * ((dA - disp + breath) / eps) * 0.35 - tangentB * ((dB - disp + breath) / eps) * 0.35);

    vDisplacement = disp;
    vLocalPos = displaced;

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * perturbedNormal);

    gl_Position = projectionMatrix * mvPos;
  }
`;

const ORB_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uThinking;
  uniform float uPulse;

  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vDisplacement;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.1);

    // Caustic band flow across the fluid core
    float causticWave = sin(vLocalPos.x * 5.2 + vLocalPos.y * 4.1 - uTime * (1.5 + uThinking * 2.6));
    float causticBand = smoothstep(-0.35, 0.85, causticWave + vDisplacement * 9.0);

    vec3 cobaltCore = vec3(0.145, 0.388, 0.922);
    vec3 cyanCaustic = vec3(0.220, 0.741, 0.973);
    vec3 pearlCrown = vec3(0.945, 0.976, 1.0);
    vec3 violetThink = vec3(0.545, 0.415, 0.965);

    vec3 bodyColor = mix(cobaltCore, cyanCaustic, causticBand * 0.75 + 0.12);
    bodyColor = mix(bodyColor, violetThink, uThinking * (0.42 + 0.35 * sin(uTime * 6.0 + vLocalPos.y * 3.0)));
    bodyColor = mix(bodyColor, pearlCrown, fresnel * 0.78 + uPulse * 0.25);

    // Specular optical highlight (champagne-white top-left studio light)
    vec3 keyLight = normalize(vec3(-0.55, 0.72, 0.68));
    vec3 H = normalize(keyLight + V);
    float spec = pow(max(dot(N, H), 0.0), 56.0);
    bodyColor += vec3(1.0, 0.985, 0.95) * spec * 0.85;

    // Soft glass rim glow
    bodyColor += cyanCaustic * fresnel * (0.35 + uThinking * 0.35);

    gl_FragColor = vec4(bodyColor, 0.96);
  }
`;

function FluidOrbMesh({ isMobile }: { isMobile: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const smoothedThinking = useRef(0);
  const smoothedPulse = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uThinking: { value: 0 },
      uPulse: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  const detail = isMobile ? 20 : 40;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const speed = sceneSignals.reducedMotion ? 0.18 : 1.0;

    const targetThink = sceneSignals.orbState === 1 ? 1.0 : 0.0;
    smoothedThinking.current = THREE.MathUtils.lerp(
      smoothedThinking.current,
      targetThink,
      1 - Math.exp(-8.0 * dt)
    );

    decayOrbPulse(dt);
    smoothedPulse.current = THREE.MathUtils.lerp(
      smoothedPulse.current,
      sceneSignals.orbPulseEnergy,
      1 - Math.exp(-10.0 * dt)
    );

    if (matRef.current) {
      const u = matRef.current.uniforms;
      u.uTime.value = state.clock.elapsedTime * speed;
      u.uThinking.value = smoothedThinking.current;
      u.uPulse.value = smoothedPulse.current;
      (u.uPointer.value as THREE.Vector2).set(
        sceneSignals.pointerX,
        sceneSignals.pointerY
      );
    }

    if (meshRef.current) {
      meshRef.current.rotation.y =
        state.clock.elapsedTime * 0.25 * speed + sceneSignals.pointerX * 0.28;
      meshRef.current.rotation.x = sceneSignals.pointerY * 0.18;
      const scale =
        1.0 + smoothedThinking.current * 0.055 + smoothedPulse.current * 0.04;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.02, detail]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={ORB_VERTEX}
        fragmentShader={ORB_FRAGMENT}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

export function AiOrbCanvas() {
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
    <WebGLErrorBoundary
      fallback={
        <div className="mx-auto h-32 w-32 rounded-full bg-gradient-to-br from-[#93c5fd] via-[#38bdf8] to-[#2563eb] shadow-lg" />
      }
    >
      <div className="relative h-[156px] w-full sm:h-[172px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 inset-y-4 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.28)_0%,rgba(37,99,235,0.12)_55%,rgba(255,255,255,0)_76%)] blur-xl"
        />
        <Canvas
          dpr={[1, 1.75]}
          frameloop={isHidden ? "never" : "always"}
          camera={{ position: [0, 0, 3.05], fov: 38 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <FluidOrbMesh isMobile={isMobile} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
