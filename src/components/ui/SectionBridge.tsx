"use client";

import React from "react";
import { usePortfolio } from "@/context/PortfolioContext";

interface SectionBridgeProps {
  index: string;
  labelEn: string;
  labelVi: string;
  variant?: "mist" | "horizon" | "prism";
  tone?: "sky" | "base";
}

/**
 * Seamless atmospheric transition veil straddling section boundaries.
 * Blends upper & lower sections using a soft bell-curve mist + radial glow
 * with zero hard horizontal divider lines.
 */
export function SectionBridge({
  index,
  labelEn,
  labelVi,
  tone = "base",
}: SectionBridgeProps) {
  const { locale, theme } = usePortfolio();
  const label = locale === "vi" ? labelVi : labelEn;
  const isDark = theme === "dark";

  // Match exact surface tone at the midpoint of the transition
  const mistRgb =
    tone === "sky"
      ? isDark
        ? "5, 11, 26"
        : "237, 244, 255"
      : isDark
        ? "7, 8, 12"
        : "248, 250, 252";

  return (
    <div
      aria-hidden="true"
      className="relative z-30 -my-16 sm:-my-20 h-32 sm:h-40 flex items-center justify-center pointer-events-none select-none overflow-visible"
    >
      {/* 1. Soft Bell-Curve Blur Veil straddling the exact seam (peak at 50%, fading cleanly to 0% top & bottom) */}
      <div
        className="absolute inset-0 backdrop-blur-[6px]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 28%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.45) 72%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 28%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.45) 72%, transparent 100%)",
        }}
      />

      {/* 2. Continuous Atmospheric Mist Fill peaking at the boundary */}
      <div
        className="absolute inset-0 transition-colors duration-700"
        style={{
          background: `linear-gradient(to bottom,
            rgba(${mistRgb}, 0) 0%,
            rgba(${mistRgb}, 0.42) 26%,
            rgba(${mistRgb}, 0.88) 44%,
            rgba(${mistRgb}, 0.96) 50%,
            rgba(${mistRgb}, 0.88) 56%,
            rgba(${mistRgb}, 0.42) 74%,
            rgba(${mistRgb}, 0) 100%)`,
        }}
      />

      {/* 3. Wide Ambient Blue Glow Aura */}
      <div
        className="absolute left-1/2 -translate-x-1/2 w-[min(94vw,820px)] h-32 rounded-full blur-3xl pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(ellipse at center, rgba(56,189,248,0.16) 0%, transparent 72%)"
            : "radial-gradient(ellipse at center, rgba(2,132,199,0.12) 0%, transparent 72%)",
        }}
      />

      {/* 4. Clean Floating Chapter Pill (Zero horizontal lines or arcs on either side) */}
      <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/88 dark:bg-[#0b1222]/88 backdrop-blur-xl border border-white dark:border-sky-400/20 shadow-[0_8px_28px_rgba(2,132,199,0.10)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.5)]">
        <svg viewBox="0 0 16 16" className="w-2.5 h-2.5 text-[#0284C7] dark:text-sky-400 shrink-0" fill="currentColor">
          <path d="M8 0 Q8 8 16 8 Q8 8 8 16 Q8 8 0 8 Q8 8 8 0 Z" />
        </svg>

        <span className="font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.18em] uppercase text-slate-600 dark:text-sky-200/90 whitespace-nowrap">
          {index} · {label}
        </span>

        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] dark:bg-sky-400 animate-pulse shrink-0" />
      </div>
    </div>
  );
}
