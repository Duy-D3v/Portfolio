"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import type { PortfolioDictionary } from "@/data/portfolio";

interface AboutActProps {
  section: PortfolioDictionary["aboutSection"];
  hasAvatar: boolean;
}

export function AboutAct({ section, hasAvatar }: AboutActProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showRealAvatar = hasAvatar && !imgFailed;

  return (
    <section
      id="about"
      data-theme="about"
      className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Swiss-editorial section divider header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.2em] text-[#2dd4bf]">
          {section.indexLabel}
        </p>
        <span className="font-mono-tech text-xs text-[#94a3b8]">
          DuyDev.
        </span>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Stylized Portrait Frame (4:5) with clean architectural fallback */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-3xl border border-white/12 bg-[#080e1d] shadow-[0_28px_70px_-24px_rgba(2,6,16,0.9)] lg:mx-0">
            {showRealAvatar ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/avatar.jpg"
                  alt="Đặng Hoàng Anh Duy"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/90 via-transparent to-transparent"
                />
              </>
            ) : (
              <div
                aria-label="Portrait monogram fallback for Đặng Hoàng Anh Duy"
                className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_68%_24%,rgba(45,212,191,0.16),transparent_55%),radial-gradient(circle_at_22%_78%,rgba(251,191,36,0.12),transparent_50%),linear-gradient(165deg,#0c1528_0%,#060913_100%)] p-6"
              >
                {/* Concentric architectural orbital hairlines */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 400"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                >
                  <circle
                    cx="160"
                    cy="178"
                    r="112"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="160"
                    cy="178"
                    r="76"
                    fill="none"
                    stroke="rgba(45,212,191,0.32)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <line
                    x1="28"
                    y1="178"
                    x2="292"
                    y2="178"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />
                  <line
                    x1="160"
                    y1="38"
                    x2="160"
                    y2="318"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />
                </svg>

                <div className="font-mono-tech relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#94a3b8]">
                  <span>PORTRAIT</span>
                  <span className="tabular-nums text-[#2dd4bf]">
                    10.87°N 106.80°E
                  </span>
                </div>

                <div className="relative z-10 flex flex-col items-center justify-center py-6 text-center">
                  <span className="font-serif-editorial signature-gradient-italic text-7xl font-normal tracking-tight select-none sm:text-8xl">
                    AD
                  </span>
                  <span className="font-mono-tech mt-3 text-[11px] tracking-[0.18em] uppercase text-[#cbd5e1]/85">
                    Đặng Hoàng Anh Duy
                  </span>
                </div>

                <div className="h-8" aria-hidden="true" />
              </div>
            )}

            {/* Live location badge */}
            <div className="obsidian-pill absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#f8fafc]">
              <MapPin className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
              <span>{section.locationBadge}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Engineering Story & Hairline Ledger */}
        <div className="lg:col-span-7">
          <h2 className="font-serif-editorial text-2xl font-normal tracking-[-0.02em] text-[#f8fafc] leading-[1.22] sm:text-4xl">
            {section.heading}
          </h2>

          <div
            data-cursor="text"
            className="mt-6 space-y-4 text-[15px] leading-[1.78] text-[#cbd5e1] sm:text-base"
          >
            <p>{section.paragraphs[0]}</p>
            <p>{section.paragraphs[1]}</p>
          </div>

          <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {section.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <dt className="font-mono-tech shrink-0 text-xs uppercase tracking-wider text-[#94a3b8]">
                  {fact.label}
                </dt>
                <dd className="text-sm font-medium text-[#f8fafc] sm:text-right sm:text-[15px]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
