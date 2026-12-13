"use client";

import React, { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { portfolioData, SkillCategory } from "@/data/portfolioData";
import { usePortfolio } from "@/context/PortfolioContext";

interface OrbitalSlot {
  id: string;
  indexLabel: string;
  /** Desktop card placement percentages matching the 1200x660 SVG orbital diagram */
  posClass: string;
  /** Radial launch origin offset relative to card's resting position (points back to center core) */
  launchFrom: { x: number; y: number };
  /** Bezier curve from orbital ring perimeter to the card's inner edge inside 1200x660 viewBox */
  pathD: string;
  /** Anchor dot sitting along the outer/mid orbital ring */
  ringNode: { cx: number; cy: number };
  /** Anchor dot right at the card connection edge */
  cardNode: { cx: number; cy: number };
  /** Delay index for staggered radial burst */
  staggerIdx: number;
}

const ORBITAL_SLOTS: OrbitalSlot[] = [
  // LEFT COLUMN (01 -> 04)
  {
    id: "mobile",
    indexLabel: "01",
    posClass: "top-[16px] left-[4%] w-[28.5%] max-w-[356px]",
    launchFrom: { x: 310, y: 245 },
    pathD: "M 498 184 C 455 126, 438 82, 392 78",
    ringNode: { cx: 498, cy: 184 },
    cardNode: { cx: 392, cy: 78 },
    staggerIdx: 0,
  },
  {
    id: "frontend",
    indexLabel: "02",
    posClass: "top-[184px] left-[0%] w-[28.5%] max-w-[356px]",
    launchFrom: { x: 365, y: 80 },
    pathD: "M 434 274 C 396 260, 378 248, 344 244",
    ringNode: { cx: 434, cy: 274 },
    cardNode: { cx: 344, cy: 244 },
    staggerIdx: 2,
  },
  {
    id: "backend",
    indexLabel: "03",
    posClass: "top-[354px] left-[1.8%] w-[28.5%] max-w-[356px]",
    launchFrom: { x: 345, y: -85 },
    pathD: "M 434 388 C 398 400, 384 410, 366 414",
    ringNode: { cx: 434, cy: 388 },
    cardNode: { cx: 366, cy: 414 },
    staggerIdx: 4,
  },
  {
    id: "ai",
    indexLabel: "04",
    posClass: "top-[522px] left-[6%] w-[28.5%] max-w-[356px]",
    launchFrom: { x: 280, y: -240 },
    pathD: "M 502 478 C 464 532, 444 574, 416 580",
    ringNode: { cx: 502, cy: 478 },
    cardNode: { cx: 416, cy: 580 },
    staggerIdx: 6,
  },

  // RIGHT COLUMN (05 -> 08)
  {
    id: "database",
    indexLabel: "05",
    posClass: "top-[16px] right-[4%] w-[28.5%] max-w-[356px]",
    launchFrom: { x: -310, y: 245 },
    pathD: "M 702 184 C 745 126, 762 82, 808 78",
    ringNode: { cx: 702, cy: 184 },
    cardNode: { cx: 808, cy: 78 },
    staggerIdx: 1,
  },
  {
    id: "tools",
    indexLabel: "06",
    posClass: "top-[184px] right-[0%] w-[28.5%] max-w-[356px]",
    launchFrom: { x: -365, y: 80 },
    pathD: "M 766 274 C 804 260, 822 248, 856 244",
    ringNode: { cx: 766, cy: 274 },
    cardNode: { cx: 856, cy: 244 },
    staggerIdx: 3,
  },
  {
    id: "softskills",
    indexLabel: "07",
    posClass: "top-[354px] right-[1.8%] w-[28.5%] max-w-[356px]",
    launchFrom: { x: -345, y: -85 },
    pathD: "M 766 388 C 802 400, 816 410, 834 414",
    ringNode: { cx: 766, cy: 388 },
    cardNode: { cx: 834, cy: 414 },
    staggerIdx: 5,
  },
  {
    id: "languages",
    indexLabel: "08",
    posClass: "top-[522px] right-[6%] w-[28.5%] max-w-[356px]",
    launchFrom: { x: -280, y: -240 },
    pathD: "M 698 478 C 736 532, 756 574, 784 580",
    ringNode: { cx: 698, cy: 478 },
    cardNode: { cx: 784, cy: 580 },
    staggerIdx: 7,
  },
];

/* =========================================================================
   BESPOKE THUMBNAIL VISUALS FOR EACH OF THE 8 ENGINEERING DOMAINS
   - Cool architectural monochrome + subtle blue/slate shading (Light & Dark)
   ========================================================================= */
function DomainVisual({ id }: { id: string }) {
  switch (id) {
    case "mobile":
      // Sleek architectural high-rise perspective (Mobile engineering precision)
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full" aria-hidden>
          <defs>
            <linearGradient id="visMobBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="visMobTower" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="55%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          <rect width="120" height="96" fill="url(#visMobBg)" className="dark:opacity-75" />
          <polygon points="10,96 64,10 120,26 120,96" fill="url(#visMobTower)" opacity="0.88" />
          <polygon points="48,96 86,20 120,34 120,96" fill="#1e293b" opacity="0.55" />
          <g stroke="#e2e8f0" strokeOpacity="0.55" strokeWidth="1.2">
            <line x1="22" y1="96" x2="72" y2="14" />
            <line x1="36" y1="96" x2="82" y2="17" />
            <line x1="52" y1="96" x2="94" y2="21" />
            <line x1="68" y1="96" x2="106" y2="26" />
            <line x1="36" y1="54" x2="120" y2="66" />
            <line x1="24" y1="74" x2="120" y2="85" />
            <line x1="49" y1="34" x2="120" y2="45" />
          </g>
          <path d="M10,96 L64,10" stroke="#38bdf8" strokeOpacity="0.7" strokeWidth="1.5" />
        </svg>
      );

    case "frontend":
      // Flowing sculptural fluid silk waves
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full" aria-hidden>
          <defs>
            <linearGradient id="visFeBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id="visFeWave1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="50%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id="visFeWave2" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="65%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <rect width="120" height="96" fill="url(#visFeBg)" />
          <path d="M-10,72 C24,20 62,88 128,16 L128,96 L-10,96 Z" fill="url(#visFeWave1)" />
          <path d="M-10,48 C34,86 72,18 128,62 L128,96 L-10,96 Z" fill="url(#visFeWave2)" opacity="0.82" />
          <path d="M-10,82 C38,44 82,78 128,38" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.6" />
        </svg>
      );

    case "backend":
      // Vertical fluted architectural fins / backend cluster blades
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full" aria-hidden>
          <rect width="120" height="96" fill="#0f172a" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((col) => {
            const x = col * 15;
            return (
              <g key={col}>
                <rect x={x} y={0} width={9} height={96} fill={col % 2 === 0 ? "#475569" : "#334155"} />
                <rect x={x + 9} y={0} width={3} height={96} fill="#94a3b8" opacity="0.65" />
                <rect x={x + 12} y={0} width={3} height={96} fill="#020617" opacity="0.85" />
              </g>
            );
          })}
          <rect width="120" height="96" fill="url(#backendSheen)" />
          <defs>
            <linearGradient id="backendSheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#0f172a" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0.45" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "ai":
      // Luminous neural silk folds
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full" aria-hidden>
          <defs>
            <linearGradient id="visAi1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="visAi2" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="55%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <rect width="120" height="96" fill="#94a3b8" />
          <path d="M-8,12 C32,58 74,4 128,50 L128,96 L-8,96 Z" fill="url(#visAi1)" />
          <path d="M-8,46 C26,10 68,84 128,28 L128,96 L-8,96 Z" fill="url(#visAi2)" opacity="0.88" />
          <path d="M10,96 C46,56 76,68 116,12" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.5" />
          <circle cx="88" cy="36" r="2.5" fill="#38bdf8" opacity="0.9" />
        </svg>
      );

    case "database":
      // Dark isometric server vaults perspective
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full" aria-hidden>
          <rect width="120" height="96" fill="#0f172a" />
          <polygon points="0,16 56,6 56,96 0,96" fill="#1e293b" />
          <polygon points="62,4 120,18 120,96 62,96" fill="#334155" />
          {[18, 30, 42, 54, 66, 78].map((y) => (
            <g key={y}>
              <line x1="8" y1={y} x2="48" y2={y - 3} stroke="#64748b" strokeWidth="1.5" strokeOpacity="0.65" />
              <circle cx="13" cy={y} r="1.4" fill="#38bdf8" opacity="0.85" />
              <line x1="68" y1={y - 2} x2="110" y2={y + 3} stroke="#94a3b8" strokeWidth="1.5" strokeOpacity="0.55" />
              <circle cx="72" cy={y - 2} r="1.4" fill="#60a5fa" opacity="0.85" />
            </g>
          ))}
          <rect x="55" y="0" width="8" height="96" fill="#020617" />
        </svg>
      );

    case "tools":
      // Sleek metallic laptop keyboard perspective macro
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full" aria-hidden>
          <defs>
            <linearGradient id="visKeyBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>
          <rect width="120" height="96" fill="url(#visKeyBg)" />
          <polygon points="0,24 120,0 120,96 0,96" fill="#1e293b" opacity="0.92" />
          <g fill="#0f172a" stroke="#64748b" strokeOpacity="0.45" strokeWidth="0.7">
            {[0, 1, 2, 3, 4].map((row) =>
              [0, 1, 2, 3, 4, 5].map((col) => {
                const kx = 8 + col * 18 - row * 4;
                const ky = 22 + row * 14 - col * 2.2;
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={kx}
                    y={ky}
                    width="14"
                    height="10"
                    rx="1.8"
                    transform={`skewY(-8)`}
                  />
                );
              })
            )}
          </g>
          <line x1="0" y1="24" x2="120" y2="0" stroke="#93c5fd" strokeOpacity="0.55" strokeWidth="1.4" />
        </svg>
      );

    case "softskills":
      // Minimalist team collaboration silhouettes in cool editorial mist
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full" aria-hidden>
          <defs>
            <linearGradient id="visTeamBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          <rect width="120" height="96" fill="url(#visTeamBg)" />
          {/* Three minimalist silhouettes */}
          <g fill="#475569" opacity="0.72">
            <circle cx="34" cy="40" r="8.5" />
            <path d="M18,96 C18,64 50,64 50,96 Z" />
          </g>
          <g fill="#1e293b" opacity="0.88">
            <circle cx="62" cy="36" r="9.5" />
            <path d="M43,96 C43,60 81,60 81,96 Z" />
          </g>
          <g fill="#64748b" opacity="0.68">
            <circle cx="88" cy="42" r="8" />
            <path d="M74,96 C74,66 102,66 102,96 Z" />
          </g>
          <rect width="120" height="96" fill="url(#teamMist)" />
          <defs>
            <linearGradient id="teamMist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.45" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "languages":
    default:
      // Studio wireless headphones on cool silver backdrop
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full" aria-hidden>
          <defs>
            <radialGradient id="visAudioBg" cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </radialGradient>
          </defs>
          <rect width="120" height="96" fill="url(#visAudioBg)" />
          <ellipse cx="60" cy="78" rx="30" ry="7" fill="#64748b" opacity="0.22" />
          {/* Headband arc */}
          <path
            d="M34,54 C34,26 86,26 86,54"
            fill="none"
            stroke="#1e293b"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M36,52 C36,28 84,28 84,52"
            fill="none"
            stroke="#64748b"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Left & Right Earcups */}
          <rect x="27" y="48" width="14" height="24" rx="7" fill="#0f172a" />
          <rect x="31" y="51" width="12" height="18" rx="6" fill="#334155" />
          <rect x="79" y="48" width="14" height="24" rx="7" fill="#0f172a" />
          <rect x="77" y="51" width="12" height="18" rx="6" fill="#334155" />
          <circle cx="34" cy="60" r="2.2" fill="#38bdf8" opacity="0.7" />
          <circle cx="86" cy="60" r="2.2" fill="#38bdf8" opacity="0.7" />
        </svg>
      );
  }
}

/* =========================================================================
   CENTRAL 3D STACKED FROSTED GLASS PLANES CORE
   ========================================================================= */
function CentralGlassCore({
  isInView,
  reducedMotion,
  activeHighlight,
}: {
  isInView: boolean;
  reducedMotion: boolean;
  activeHighlight: boolean;
}) {
  const panes = [
    { w: "w-[74px] sm:w-[88px]", h: "h-[94px] sm:h-[112px]", offset: "-translate-x-10 -translate-y-1 z-10", delay: 0 },
    { w: "w-[96px] sm:w-[116px]", h: "h-[118px] sm:h-[140px]", offset: "-translate-x-3 translate-y-1 z-20", delay: 0.05 },
    { w: "w-[88px] sm:w-[106px]", h: "h-[106px] sm:h-[126px]", offset: "translate-x-5 translate-y-2 z-30", delay: 0.1 },
    { w: "w-[70px] sm:w-[84px]", h: "h-[82px] sm:h-[96px]", offset: "translate-x-12 translate-y-4 z-40", delay: 0.15 },
  ];

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.35 }}
      animate={isInView ? { opacity: 1, scale: activeHighlight ? 1.05 : 1 } : {}}
      transition={{ type: "spring", stiffness: 130, damping: 18 }}
      className="relative flex items-center justify-center w-[220px] h-[220px] sm:w-[250px] sm:h-[250px] pointer-events-none select-none"
    >
      {/* Ambient blue radial core halo */}
      <div
        className={`absolute inset-4 rounded-full blur-2xl transition-opacity duration-500 ${
          activeHighlight ? "opacity-80" : "opacity-55"
        } bg-[radial-gradient(circle,rgba(56,189,248,0.28)_0%,rgba(37,99,235,0.12)_52%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(56,189,248,0.34)_0%,rgba(37,99,235,0.18)_52%,transparent_75%)]`}
      />

      {/* Concentric circular pedestals immediately framing the glass core */}
      <div className="absolute inset-2 rounded-full bg-white/45 dark:bg-sky-950/35 border border-white/80 dark:border-sky-400/20 shadow-[inset_0_2px_20px_rgba(255,255,255,0.85),0_18px_45px_rgba(15,23,42,0.06)] dark:shadow-[inset_0_2px_22px_rgba(56,189,248,0.12),0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-md" />
      <div className="absolute inset-7 rounded-full border border-slate-300/60 dark:border-sky-400/18 bg-gradient-to-b from-white/60 to-slate-100/35 dark:from-slate-900/60 dark:to-sky-950/30" />

      {/* 4 Stacked 3D Isometric Frosted Glass Sheets */}
      <div className="relative flex items-center justify-center w-full h-full">
        {panes.map((pane, idx) => (
          <motion.div
            key={idx}
            initial={reducedMotion ? undefined : { opacity: 0, scale: 0.5 }}
            animate={
              isInView
                ? {
                    opacity: 1,
                    scale: 1,
                    y: reducedMotion ? 0 : [0, idx % 2 === 0 ? -4 : 4, 0],
                  }
                : {}
            }
            transition={{
              opacity: { duration: 0.45, delay: pane.delay },
              scale: { type: "spring", stiffness: 140, damping: 18, delay: pane.delay },
              y: { duration: 4.5 + idx * 0.6, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{
              transform: "perspective(900px) rotateY(-34deg) rotateX(9deg) skewY(-4deg)",
            }}
            className={`absolute ${pane.w} ${pane.h} ${pane.offset} rounded-[14px] sm:rounded-[16px] backdrop-blur-md border transition-colors duration-300 ${
              idx === 1
                ? "bg-gradient-to-br from-white/85 via-sky-100/45 to-slate-300/45 dark:from-sky-300/25 dark:via-sky-500/12 dark:to-slate-900/65 border-white/95 dark:border-sky-300/40 shadow-[10px_18px_36px_rgba(15,23,42,0.16)] dark:shadow-[12px_20px_42px_rgba(0,0,0,0.65)]"
                : idx === 0
                ? "bg-gradient-to-br from-slate-400/70 via-slate-500/45 to-slate-600/55 dark:from-slate-700/70 dark:via-slate-800/60 dark:to-slate-950/75 border-white/60 dark:border-sky-400/25 shadow-[8px_14px_26px_rgba(15,23,42,0.18)]"
                : "bg-gradient-to-br from-white/75 via-slate-200/50 to-slate-400/40 dark:from-sky-400/18 dark:via-slate-800/45 dark:to-slate-950/70 border-white/90 dark:border-sky-300/30 shadow-[10px_16px_30px_rgba(15,23,42,0.14)]"
            }`}
          >
            {/* Specular inner rim edge */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-white via-sky-200 to-transparent opacity-90" />
            <div className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(135deg,rgba(255,255,255,0.45)_0%,transparent_48%,rgba(2,132,199,0.08)_100%)]" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* =========================================================================
   DOMAIN CARD (Matches Mockup 100%: Left Text + Index, Right Visual Box)
   ========================================================================= */
function DomainCard({
  category,
  indexLabel,
  locale,
  isHighlighted,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: {
  category: SkillCategory;
  indexLabel: string;
  locale: "en" | "vi";
  isHighlighted: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      onClick={onSelect}
      className={`group w-full text-left flex items-center justify-between gap-3 sm:gap-3.5 p-3.5 sm:p-4 rounded-[18px] sm:rounded-[20px] backdrop-blur-xl border transition-all duration-300 cursor-pointer ${
        isHighlighted
          ? "bg-white/95 dark:bg-[#0e1b36]/95 border-[#0284C7]/55 dark:border-sky-400/55 shadow-[0_18px_42px_rgba(2,132,199,0.18)] dark:shadow-[0_20px_48px_rgba(56,189,248,0.22)] -translate-y-0.5"
          : "bg-white/85 dark:bg-[#0b1428]/85 border-white/95 dark:border-white/12 shadow-[0_12px_34px_rgba(15,23,42,0.06)] dark:shadow-[0_14px_38px_rgba(0,0,0,0.45)] hover:border-[#0284C7]/45 dark:hover:border-sky-400/40 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(2,132,199,0.14)]"
      }`}
    >
      {/* Left Text Block */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 mb-0.5">
          <span
            className={`font-mono text-[10px] font-bold tracking-wider transition-colors ${
              isHighlighted
                ? "text-[#0284C7] dark:text-sky-400"
                : "text-slate-400 dark:text-sky-400/65 group-hover:text-[#0284C7] dark:group-hover:text-sky-400"
            }`}
          >
            {indexLabel}
          </span>
        </div>

        <h3 className="text-[14px] sm:text-[15px] font-extrabold tracking-tight text-[#0A0D14] dark:text-white leading-snug mb-1.5 group-hover:text-[#0284C7] dark:group-hover:text-sky-300 transition-colors">
          {locale === "vi" ? category.title.vi : category.title.en}
        </h3>

        <p className="text-[10.5px] sm:text-[11px] leading-[1.48] text-slate-500 dark:text-slate-300/90 font-medium">
          {category.skills.join(" • ")}
        </p>
      </div>

      {/* Right Crisp Architectural / Tech Thumbnail */}
      <div
        className={`w-[78px] h-[68px] sm:w-[88px] sm:h-[74px] xl:w-[94px] xl:h-[78px] rounded-[12px] sm:rounded-[14px] overflow-hidden shrink-0 border transition-transform duration-300 group-hover:scale-[1.03] ${
          isHighlighted
            ? "border-[#0284C7]/40 dark:border-sky-400/40"
            : "border-slate-200/80 dark:border-white/10"
        }`}
      >
        <DomainVisual id={category.id} />
      </div>
    </button>
  );
}

/* =========================================================================
   MAIN EXPORT
   ========================================================================= */
export function TechStack() {
  const { locale, playUiSound } = usePortfolio();
  const isVi = locale === "vi";
  const reducedMotion = Boolean(useReducedMotion());

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { once: true, amount: 0.16 });

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const categories = portfolioData.skills;
  const activeId = hoveredId ?? categories[selectedIdx]?.id ?? null;

  const stepCategory = (dir: -1 | 1) => {
    playUiSound("click");
    setHoveredId(null);
    setSelectedIdx((prev) => (prev + dir + categories.length) % categories.length);
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10 overflow-hidden bg-[#f8fafc] dark:bg-[#07080c] transition-colors duration-500"
    >
      {/* Subtle Light/Dark Atmospheric Orbital Wave Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-80 dark:opacity-45"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 50% 56%, rgba(219,234,254,0.65) 0%, rgba(239,246,255,0.35) 45%, transparent 78%)",
        }}
      />
      <div
        className="hidden dark:block absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 58% at 50% 56%, rgba(37,99,235,0.16) 0%, rgba(2,132,199,0.06) 48%, transparent 78%)",
        }}
      />

      {/* Sweeping architectural background arcs */}
      <svg
        viewBox="0 0 1440 820"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45 dark:opacity-20"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden
      >
        <path
          d="M -80 620 C 320 790, 960 760, 1520 340"
          stroke="currentColor"
          className="text-slate-300/70 dark:text-sky-500/20"
          strokeWidth="1.2"
        />
        <path
          d="M 1020 -40 C 1220 220, 1240 560, 980 860"
          stroke="currentColor"
          className="text-slate-300/60 dark:text-sky-500/20"
          strokeWidth="1.2"
        />
      </svg>

      {/* ===================================================================
          EDITORIAL HEADER (Matching Reference Layout & Portfolio Theme)
          =================================================================== */}
      <div className="relative z-10 max-w-[1320px] mx-auto mb-10 lg:mb-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-sky-400 mb-2.5 flex items-center gap-2">
              <span>04</span>
              <span className="text-[#0284C7] dark:text-sky-400">•</span>
              <span>{isVi ? "KỸ NĂNG CHUYÊN MÔN" : "ENGINEERING SKILLS"}</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-[-0.03em] leading-[1.03] text-[#0A0D14] dark:text-white mb-3">
              {isVi ? (
                <>
                  Công Nghệ{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#60A5FA]">
                    &amp;
                  </span>{" "}
                  Công Cụ.
                </>
              ) : (
                <>
                  Stack{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#60A5FA]">
                    &amp;
                  </span>{" "}
                  Tooling.
                </>
              )}
            </h2>

            <p className="text-[13.5px] sm:text-[14.5px] text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
              {isVi
                ? "Bộ công cụ công nghệ và nền tảng cốt lõi đồng hành trong hành trình phát triển sản phẩm."
                : "A curated toolkit of technologies and tools that power my development journey."}
            </p>

            {/* Thin decorative left divider matching reference */}
            <div className="mt-4 flex items-center gap-2">
              <span className="w-7 h-[1.5px] bg-[#0284C7] dark:bg-sky-400 rounded-full" />
              <span className="w-12 h-[1px] bg-slate-300 dark:bg-slate-700" />
            </div>
          </div>

          {/* Top-right callout with bullet dot & fine divider */}
          <div className="md:pt-8 md:text-left max-w-[300px]">
            <div className="flex items-start gap-2.5 text-[12px] leading-relaxed text-slate-600 dark:text-slate-300 font-medium">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0A0D14] dark:bg-sky-400 shrink-0" />
              <p>
                {isVi
                  ? "Phân nhóm theo 8 lĩnh vực kỹ thuật thực tế. Tuyệt đối không dùng thanh phần trăm giả định."
                  : "Grouped by 8 concrete engineering domains. Strictly zero arbitrary percentage progress bars."}
              </p>
            </div>
            <div className="mt-3 h-px w-full bg-slate-200 dark:bg-white/10" />
          </div>
        </div>
      </div>

      {/* ===================================================================
          ORBITAL RADIAL STAGE (DESKTOP lg+)
          =================================================================== */}
      <div ref={stageRef} className="relative z-10 max-w-[1320px] mx-auto">
        <div className="hidden lg:block relative h-[660px] w-full">
          {/* Concentric Orbital Rings & Radial SVG Spokes */}
          <svg
            viewBox="0 0 1200 660"
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden
          >
            {/* Outer Orbital Rings */}
            <motion.circle
              cx="600"
              cy="330"
              r="182"
              stroke="currentColor"
              className="text-slate-300/75 dark:text-sky-400/20"
              strokeWidth="1"
              initial={reducedMotion ? undefined : { scale: 0.45, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.7, ease: "easeOut" }}
              style={{ transformOrigin: "600px 330px" }}
            />
            <motion.circle
              cx="600"
              cy="330"
              r="248"
              stroke="currentColor"
              className="text-slate-300/50 dark:text-sky-400/12"
              strokeWidth="1"
              strokeDasharray="4 6"
              initial={reducedMotion ? undefined : { scale: 0.4, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.85, delay: 0.06, ease: "easeOut" }}
              style={{ transformOrigin: "600px 330px" }}
            />
            <motion.circle
              cx="600"
              cy="330"
              r="305"
              stroke="currentColor"
              className="text-slate-200/70 dark:text-sky-400/10"
              strokeWidth="1"
              initial={reducedMotion ? undefined : { scale: 0.35, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.95, delay: 0.1, ease: "easeOut" }}
              style={{ transformOrigin: "600px 330px" }}
            />

            {/* Vertical & Horizontal Crosshair Hairlines */}
            <line
              x1="600"
              y1="20"
              x2="600"
              y2="640"
              stroke="currentColor"
              className="text-slate-200/70 dark:text-white/5"
              strokeWidth="1"
            />
            <line
              x1="330"
              y1="330"
              x2="870"
              y2="330"
              stroke="currentColor"
              className="text-slate-200/70 dark:text-white/5"
              strokeWidth="1"
            />

            {/* Radial Curved Bezier Connector Lines + Endpoint Nodes */}
            {ORBITAL_SLOTS.map((slot) => {
              const isLit = activeId === slot.id;
              return (
                <g key={slot.id}>
                  <motion.path
                    d={slot.pathD}
                    stroke={isLit ? "#0284C7" : "currentColor"}
                    className={
                      isLit
                        ? "text-[#0284C7] dark:text-sky-400"
                        : "text-slate-300/85 dark:text-sky-400/25"
                    }
                    strokeWidth={isLit ? "2" : "1.15"}
                    initial={reducedMotion ? undefined : { pathLength: 0, opacity: 0 }}
                    animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                    transition={{
                      pathLength: { duration: 0.65, delay: 0.16 + slot.staggerIdx * 0.04, ease: "easeOut" },
                      opacity: { duration: 0.35, delay: 0.16 + slot.staggerIdx * 0.04 },
                    }}
                  />

                  {/* Orbital Ring Node Dot */}
                  <motion.circle
                    cx={slot.ringNode.cx}
                    cy={slot.ringNode.cy}
                    r={isLit ? 4.5 : 3.2}
                    className={
                      isLit
                        ? "fill-[#0284C7] dark:fill-sky-400"
                        : "fill-[#1e293b] dark:fill-sky-400/80"
                    }
                    initial={reducedMotion ? undefined : { scale: 0, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.18 + slot.staggerIdx * 0.04, duration: 0.35 }}
                  />

                  {/* Card Edge Node Dot */}
                  <motion.circle
                    cx={slot.cardNode.cx}
                    cy={slot.cardNode.cy}
                    r={isLit ? 4 : 2.8}
                    className={
                      isLit
                        ? "fill-[#2563EB] dark:fill-sky-300"
                        : "fill-slate-400 dark:fill-slate-500"
                    }
                    initial={reducedMotion ? undefined : { scale: 0, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.25 + slot.staggerIdx * 0.04, duration: 0.35 }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Center 3D Layered Frosted Glass Core */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <CentralGlassCore
              isInView={isInView}
              reducedMotion={reducedMotion}
              activeHighlight={hoveredId !== null}
            />
          </div>

          {/* 8 Domain Cards Launching Radially Outward From Center Core */}
          {ORBITAL_SLOTS.map((slot, idx) => {
            const category = categories.find((c) => c.id === slot.id) ?? categories[idx];
            if (!category) return null;

            return (
              <motion.div
                key={category.id}
                className={`absolute z-20 ${slot.posClass}`}
                initial={
                  reducedMotion
                    ? { opacity: 1, x: 0, y: 0, scale: 1 }
                    : {
                        opacity: 0,
                        x: slot.launchFrom.x,
                        y: slot.launchFrom.y,
                        scale: 0.24,
                        filter: "blur(6px)",
                      }
                }
                animate={
                  isInView
                    ? {
                        opacity: 1,
                        x: 0,
                        y: 0,
                        scale: 1,
                        filter: "blur(0px)",
                      }
                    : {}
                }
                transition={{
                  type: "spring",
                  stiffness: 118,
                  damping: 18,
                  mass: 0.9,
                  delay: 0.14 + slot.staggerIdx * 0.045,
                }}
              >
                <DomainCard
                  category={category}
                  indexLabel={slot.indexLabel}
                  locale={locale}
                  isHighlighted={activeId === category.id}
                  onHoverStart={() => setHoveredId(category.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  onSelect={() => {
                    playUiSound("click");
                    setSelectedIdx(categories.findIndex((c) => c.id === category.id));
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* =================================================================
            TABLET & MOBILE ORBITAL GRID (< lg)
            - Compact Central Core above cards + radial burst entrance
            ================================================================= */}
        <div className="lg:hidden space-y-6">
          <div className="flex justify-center py-2">
            <CentralGlassCore
              isInView={isInView}
              reducedMotion={reducedMotion}
              activeHighlight={hoveredId !== null}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {ORBITAL_SLOTS.map((slot, idx) => {
              const category = categories.find((c) => c.id === slot.id) ?? categories[idx];
              if (!category) return null;
              return (
                <motion.div
                  key={category.id}
                  initial={
                    reducedMotion
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: -36, scale: 0.72 }
                  }
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{
                    type: "spring",
                    stiffness: 135,
                    damping: 18,
                    delay: 0.08 + idx * 0.05,
                  }}
                >
                  <DomainCard
                    category={category}
                    indexLabel={slot.indexLabel}
                    locale={locale}
                    isHighlighted={activeId === category.id}
                    onHoverStart={() => setHoveredId(category.id)}
                    onHoverEnd={() => setHoveredId(null)}
                    onSelect={() => {
                      playUiSound("click");
                      setSelectedIdx(categories.findIndex((c) => c.id === category.id));
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ===================================================================
            BOTTOM PERIMETER METADATA & DOMAIN CYCLER (Matching Reference Bottom Corners)
            =================================================================== */}
        <div className="mt-6 lg:mt-2 flex items-center justify-between text-xs font-mono">
          {/* Bottom-left subtle vertical marker */}
          <div className="hidden sm:flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-slate-400 dark:text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] dark:bg-sky-400" />
            <span>
              {isVi ? "LĨNH VỰC ĐANG CHỌN:" : "ACTIVE ORBIT:"}{" "}
              <strong className="text-[#0A0D14] dark:text-white font-bold">
                {locale === "vi" ? categories[selectedIdx]?.title.vi : categories[selectedIdx]?.title.en}
              </strong>
            </span>
          </div>

          {/* Bottom-right subtle counter + prev/next arrows matching 01 / 08 < > */}
          <div className="ml-auto flex items-center gap-3">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              <span className="text-[#0A0D14] dark:text-white">
                0{selectedIdx + 1}
              </span>
              <span className="mx-1 text-slate-300 dark:text-slate-600">/</span>
              <span>0{categories.length}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepCategory(-1)}
                aria-label="Previous domain"
                className="w-7 h-7 rounded-full border border-slate-200 dark:border-white/15 bg-white/85 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:border-[#0284C7] hover:text-[#0284C7] dark:hover:border-sky-400 dark:hover:text-sky-400 flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => stepCategory(1)}
                aria-label="Next domain"
                className="w-7 h-7 rounded-full border border-slate-200 dark:border-white/15 bg-white/85 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:border-[#0284C7] hover:text-[#0284C7] dark:hover:border-sky-400 dark:hover:text-sky-400 flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
