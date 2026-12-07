"use client";

import React, { useEffect, useRef } from "react";

interface MagneticButtonBaseProps {
  children: React.ReactNode;
  className?: string;
  maxPull?: number;
}

type AnchorProps = MagneticButtonBaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: "a";
  };

type NativeButtonProps = MagneticButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    as: "button";
  };

export type MagneticButtonProps = AnchorProps | NativeButtonProps;

export function MagneticButton(props: MagneticButtonProps) {
  const { children, className = "", maxPull = 7, ...rest } = props;
  const ref = useRef<HTMLElement>(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    enabledRef.current = !coarse && !reduced;
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enabledRef.current || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    ref.current.style.transform = `translate3d(${(dx * maxPull).toFixed(2)}px, ${(dy * maxPull).toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  if (props.as === "button") {
    const { as: _as, ...btnProps } = rest as NativeButtonProps;
    void _as;
    return (
      <button
        ref={ref as React.RefObject<HTMLButtonElement>}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
        {...btnProps}
      >
        {children}
      </button>
    );
  }

  const { as: _as, ...anchorProps } = rest as AnchorProps;
  void _as;
  return (
    <a
      ref={ref as React.RefObject<HTMLAnchorElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
      {...anchorProps}
    >
      {children}
    </a>
  );
}
