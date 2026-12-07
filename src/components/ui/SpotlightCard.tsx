"use client";

import React, { useRef } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  accentColor?: string;
  className?: string;
}

export function SpotlightCard({
  children,
  accentColor = "rgba(45, 212, 191, 0.36)",
  className = "",
  style,
  onMouseMove,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = `${e.clientX - rect.left}px`;
      const y = `${e.clientY - rect.top}px`;
      cardRef.current.style.setProperty("--mx", x);
      cardRef.current.style.setProperty("--my", y);
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handlePointerMove}
      style={
        {
          "--spotlight-color": accentColor,
          ...style,
        } as React.CSSProperties
      }
      className={`obsidian-glass spotlight-card ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
