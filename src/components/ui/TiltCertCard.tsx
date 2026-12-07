"use client";

import React, { useEffect, useRef, useState } from "react";

interface TiltCertCardProps {
  children: React.ReactNode;
  accentHex: string;
  className?: string;
}

export function TiltCertCard({
  children,
  accentHex,
  className = "",
}: TiltCertCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltEnabledRef = useRef(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    tiltEnabledRef.current = !coarse && !reduced;
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabledRef.current || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 12;
    const rotateX = (0.5 - py) * 10;

    cardRef.current.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`;
    cardRef.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        {
          "--spotlight-color": `${accentHex}55`,
          borderColor: hovered ? `${accentHex}66` : "rgba(255,255,255,0.12)",
        } as React.CSSProperties
      }
      className={`obsidian-glass spotlight-card relative overflow-hidden transition-[transform,border-color] duration-200 ease-out will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className={`holographic-sheen pointer-events-none absolute inset-0 ${
          hovered ? "opacity-100 bg-[position:100%_100%]" : "opacity-0 bg-[position:0%_0%]"
        }`}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
