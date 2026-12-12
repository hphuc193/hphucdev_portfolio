"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";

interface SectionBridgeProps {
  index: string;
  labelEn: string;
  labelVi: string;
  variant?: "mist" | "horizon" | "prism";
}

/**
 * Architectural atmospheric transition bridge placed between major sections
 * so backgrounds, light fields, and narrative cadence flow continuously.
 */
export function SectionBridge({
  index,
  labelEn,
  labelVi,
  variant = "horizon",
}: SectionBridgeProps) {
  const { locale } = usePortfolio();
  const label = locale === "vi" ? labelVi : labelEn;

  return (
    <div
      aria-hidden="true"
      className="relative z-30 -my-6 h-12 sm:h-14 flex items-center justify-center pointer-events-none select-none overflow-visible"
    >
      {/* 1. Ambient Overlapping Horizon Mist connecting upper & lower sections */}
      <div className="absolute left-1/2 -translate-x-1/2 w-[min(92vw,760px)] h-28 rounded-full bg-gradient-to-r from-transparent via-[#0284C7]/14 to-transparent dark:via-sky-400/18 blur-2xl" />

      {/* 2. Optional ultra-thin curved orbital arc */}
      {variant === "prism" && (
        <svg
          viewBox="0 0 800 64"
          className="absolute inset-x-0 mx-auto w-[min(90vw,780px)] h-16 opacity-45 dark:opacity-55"
          fill="none"
        >
          <path
            d="M 20 32 Q 400 2 780 32"
            stroke="url(#bridgeArc)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <path
            d="M 20 32 Q 400 62 780 32"
            stroke="url(#bridgeArc)"
            strokeWidth="0.9"
            opacity="0.65"
          />
          <defs>
            <linearGradient id="bridgeArc" x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284C7" stopOpacity="0" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {/* 3. Precision Fading Gradient Hairline */}
      <div className="w-[min(88vw,1120px)] h-px bg-gradient-to-r from-transparent via-[#0284C7]/30 dark:via-sky-400/35 to-transparent" />

      {/* 4. Center Translucent Transition Node Pill */}
      <div className="absolute left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/85 dark:bg-[#0b1222]/85 backdrop-blur-xl border border-sky-500/20 dark:border-sky-400/25 shadow-[0_6px_24px_rgba(2,132,199,0.12)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
        {/* Subtle 4-point star vector */}
        <svg viewBox="0 0 16 16" className="w-2.5 h-2.5 text-[#0284C7] dark:text-sky-400 shrink-0" fill="currentColor">
          <path d="M8 0 Q8 8 16 8 Q8 8 8 16 Q8 8 0 8 Q8 8 8 0 Z" />
        </svg>

        <span className="font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.18em] uppercase text-slate-600 dark:text-sky-200/85 whitespace-nowrap">
          {index} · {label}
        </span>

        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] dark:bg-sky-400 animate-pulse shrink-0" />
      </div>
    </div>
  );
}
