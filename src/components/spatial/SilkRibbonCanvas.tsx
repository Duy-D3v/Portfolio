"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneSignals } from "@/lib/sceneSignals";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

const RIBBON_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform float uVariant;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vCrest;

  float silkWave(vec2 p, float t, float scrollOffset, float variant) {
    float phase = variant * 1.45;
    float w1 = sin(p.x * 0.56 + t * 0.62 + scrollOffset * 2.1 + phase) * 0.68;
    float w2 = cos(p.x * 0.94 - t * 0.44 + p.y * 0.65 + phase) * 0.34;
    float w3 = sin((p.x * 0.42 + p.y * 1.18) + t * 0.52 + uPointer.x * 0.45) * 0.28;
    float arch = cos(p.x * 0.24 - 0.35 + scrollOffset * 0.7) * 0.42;
    return w1 + w2 + w3 + arch;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float t = uTime;
    float eps = 0.08;

    float z0 = silkWave(pos.xy, t, uScroll, uVariant);
    float zx = silkWave(pos.xy + vec2(eps, 0.0), t, uScroll, uVariant);
    float zy = silkWave(pos.xy + vec2(0.0, eps), t, uScroll, uVariant);

    pos.z += z0;
    pos.y += sin(pos.x * 0.36 + t * 0.35 + uScroll * 1.5 + uVariant) * 0.36;
    pos.y += uPointer.y * 0.28 * (0.4 + 0.6 * sin(uv.x * 3.14159));

    vec3 tx = normalize(vec3(eps, 0.0, zx - z0));
    vec3 ty = normalize(vec3(0.0, eps, zy - z0));
    vec3 displacedNormal = normalize(cross(tx, ty));

    vCrest = clamp(z0 * 0.5 + 0.5, 0.0, 1.0);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * displacedNormal);

    gl_Position = projectionMatrix * mvPos;
  }
`;

const RIBBON_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uDrawer;
  uniform float uOpacityScale;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying float vCrest;

  void main() {
    vec3 N = normalize(vNormalView);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(vViewPos);

    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.2);

    // Dual studio lights: warm champagne-gold top-left key + cool ice-blue rim
    vec3 keyLight = normalize(vec3(-0.58, 0.72, 0.55));
    vec3 rimLight = normalize(vec3(0.68, -0.35, 0.62));

    float keyDiff = max(dot(N, keyLight), 0.0);
    float rimDiff = max(dot(N, rimLight), 0.0);

    vec3 H = normalize(keyLight + V);
    float spec = pow(max(dot(N, H), 0.0), 42.0);

    vec3 pearlBase = vec3(0.925, 0.955, 0.996);
    vec3 lavenderMist = vec3(0.765, 0.725, 0.975);
    vec3 iceBlue = vec3(0.605, 0.805, 0.995);
    vec3 champagneHighlight = vec3(0.992, 0.895, 0.715);

    float iridPhase = vUv.x * 2.6 + vCrest * 1.4 + uTime * 0.16;
    vec3 iridescence = mix(iceBlue, lavenderMist, 0.5 + 0.5 * sin(iridPhase));
    iridescence = mix(iridescence, champagneHighlight, keyDiff * 0.46 + spec * 0.58);

    vec3 color = mix(pearlBase, iridescence, 0.52 + fresnel * 0.44);
    color += champagneHighlight * spec * 0.38;
    color += iceBlue * rimDiff * 0.14;

    // Feathered silk edge mask across V and ends of U
    float edgeV = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
    float edgeU = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
    float alpha = (0.46 + fresnel * 0.36 + spec * 0.22) * edgeV * edgeU * uOpacityScale;
    alpha *= mix(1.0, 0.55, uDrawer);

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.88));
  }
`;

function SilkRibbonMesh({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const primaryMatRef = useRef<THREE.ShaderMaterial>(null);
  const secondaryMatRef = useRef<THREE.ShaderMaterial>(null);
  const smoothedPointer = useRef({ x: 0, y: 0 });
  const smoothedScroll = useRef(0);
  const smoothedDrawer = useRef(0);

  const primaryUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uVariant: { value: 0 },
      uDrawer: { value: 0 },
      uOpacityScale: { value: 1.08 },
    }),
    []
  );

  const secondaryUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uVariant: { value: 1.85 },
      uDrawer: { value: 0 },
      uOpacityScale: { value: 0.74 },
    }),
    []
  );

  const segX = isMobile ? 48 : 112;
  const segY = isMobile ? 16 : 36;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const speed = sceneSignals.reducedMotion ? 0.12 : 1.0;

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
    smoothedScroll.current = THREE.MathUtils.lerp(
      smoothedScroll.current,
      sceneSignals.scrollProgress,
      1 - Math.exp(-5.0 * dt)
    );
    smoothedDrawer.current = THREE.MathUtils.lerp(
      smoothedDrawer.current,
      sceneSignals.drawerOpen,
      1 - Math.exp(-6.0 * dt)
    );

    const t = state.clock.elapsedTime * speed;

    if (primaryMatRef.current) {
      const u = primaryMatRef.current.uniforms;
      u.uTime.value = t;
      u.uScroll.value = smoothedScroll.current;
      (u.uPointer.value as THREE.Vector2).set(
        smoothedPointer.current.x,
        smoothedPointer.current.y
      );
      u.uDrawer.value = smoothedDrawer.current;
    }

    if (secondaryMatRef.current) {
      const u = secondaryMatRef.current.uniforms;
      u.uTime.value = t * 0.92;
      u.uScroll.value = smoothedScroll.current;
      (u.uPointer.value as THREE.Vector2).set(
        smoothedPointer.current.x,
        smoothedPointer.current.y
      );
      u.uDrawer.value = smoothedDrawer.current;
    }

    if (groupRef.current) {
      groupRef.current.rotation.z =
        -0.22 + smoothedPointer.current.x * 0.045 - smoothedScroll.current * 0.08;
      groupRef.current.rotation.x =
        0.18 + smoothedPointer.current.y * 0.05;
      groupRef.current.position.z = -1.2 - smoothedDrawer.current * 0.9;
      groupRef.current.position.y = 0.35 - smoothedScroll.current * 0.65;
    }
  });

  return (
    <group ref={groupRef} position={[0.2, 0.35, -1.2]} rotation={[0.18, 0.08, -0.22]}>
      <mesh>
        <planeGeometry args={[15.5, 4.3, segX, segY]} />
        <shaderMaterial
          ref={primaryMatRef}
          vertexShader={RIBBON_VERTEX}
          fragmentShader={RIBBON_FRAGMENT}
          uniforms={primaryUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0.4, -0.75, -0.8]} rotation={[0.1, -0.14, 0.16]}>
        <planeGeometry args={[13.5, 2.35, Math.floor(segX * 0.75), Math.floor(segY * 0.75)]} />
        <shaderMaterial
          ref={secondaryMatRef}
          vertexShader={RIBBON_VERTEX}
          fragmentShader={RIBBON_FRAGMENT}
          uniforms={secondaryUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export function SilkRibbonCanvas() {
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
          dpr={[1, 1.75]}
          frameloop={isHidden ? "never" : "always"}
          camera={{ position: [0, 0, 6.4], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <SilkRibbonMesh isMobile={isMobile} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
