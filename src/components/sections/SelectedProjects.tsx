"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { IconGithub } from "@/components/ui/SocialIcons";
import { PROJECT_BOOKS } from "./book/bookData";
import { BookCoverArtwork, InteractiveOpenBook3D } from "./book/HardcoverBook3D";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Layers,
  ArrowUpRight,
} from "lucide-react";

const SPREAD_TITLES = [
  { en: "Closed", vi: "Đóng bìa", subEn: "DRAG OR CLICK BOOK TO OPEN", subVi: "KÉO HOẶC NHẤN SÁCH ĐỂ MỞ" },
  { en: "Title page", vi: "Trang tựa", subEn: "01 / 05", subVi: "01 / 05" },
  { en: "System map · Plate", vi: "Sơ đồ hệ thống", subEn: "02 / 05", subVi: "02 / 05" },
  { en: "Architecture · Notes", vi: "Kiến trúc & Điểm nhấn", subEn: "03 / 05", subVi: "03 / 05" },
  { en: "Stack proof · Matrix", vi: "Ma trận công nghệ", subEn: "04 / 05", subVi: "04 / 05" },
  { en: "Colophon & Archive", vi: "Hồ sơ & Liên kết", subEn: "05 / 05", subVi: "05 / 05" },
];

export function SelectedProjects() {
  const { locale, theme, playUiSound, modalProject, openProjectModal, closeProjectModal } = usePortfolio();
  const isVi = locale === "vi";
  const isDark = theme === "dark";

  const [activeBookIdx, setActiveBookIdx] = useState<number>(0);
  const [isInspectMode, setIsInspectMode] = useState<boolean>(false);
  const [spreadIndex, setSpreadIndex] = useState<number>(0);
  const [isSectionFocused, setIsSectionFocused] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);

  const activeEntry = PROJECT_BOOKS[activeBookIdx];
  const { project, edition } = activeEntry;

  const activeStageBg = isDark ? edition.stageBgDark : edition.stageBgLight;
  const activeStageGlow = isDark ? edition.stageGlowDark : edition.stageGlowLight;

  const textPrimary = isDark ? "text-[#f8fafc]" : "text-[#0f172a]";
  const textSecondary = isDark ? "text-white/75" : "text-slate-700";
  const textMuted = isDark ? "text-white/50" : "text-slate-500";
  const borderHairline = isDark ? "border-white/15" : "border-slate-900/12";
  const pillControl = isDark
    ? "border-white/25 text-white hover:bg-white hover:text-slate-950"
    : "border-slate-900/20 text-slate-900 bg-white/70 hover:bg-slate-900 hover:text-white shadow-xs";

  const prevBook = useCallback(() => {
    playUiSound("switch");
    setActiveBookIdx((prev) => (prev - 1 + PROJECT_BOOKS.length) % PROJECT_BOOKS.length);
  }, [playUiSound]);

  const nextBook = useCallback(() => {
    playUiSound("switch");
    setActiveBookIdx((prev) => (prev + 1) % PROJECT_BOOKS.length);
  }, [playUiSound]);

  const openBookInspector = useCallback(
    (idx?: number) => {
      playUiSound("click");
      if (typeof idx === "number") setActiveBookIdx(idx);
      setSpreadIndex(0);
      setIsInspectMode(true);
    },
    [playUiSound]
  );

  const closeBookInspector = useCallback(() => {
    playUiSound("click");
    setIsInspectMode(false);
    setSpreadIndex(0);
  }, [playUiSound]);

  const handleSetSpread = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(5, next));
      if (clamped !== spreadIndex) {
        playUiSound("switch");
        setSpreadIndex(clamped);
      }
    },
    [spreadIndex, playUiSound]
  );

  // Keyboard navigation when interacting with or hovering #work
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modalProject) return;
      if (isInspectMode) {
        if (e.key === "Escape") {
          closeBookInspector();
        } else if (e.key === "ArrowRight") {
          handleSetSpread(spreadIndex + 1);
        } else if (e.key === "ArrowLeft") {
          handleSetSpread(spreadIndex - 1);
        }
        return;
      }

      if (!isSectionFocused) return;
      if (e.key === "ArrowLeft") prevBook();
      else if (e.key === "ArrowRight") nextBook();
      else if (e.key === "Enter") openBookInspector();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    modalProject,
    isInspectMode,
    isSectionFocused,
    spreadIndex,
    closeBookInspector,
    handleSetSpread,
    prevBook,
    nextBook,
    openBookInspector,
  ]);

  return (
    <section
      ref={sectionRef}
      id="work"
      onMouseEnter={() => setIsSectionFocused(true)}
      onMouseLeave={() => setIsSectionFocused(false)}
      className="relative w-full min-h-[760px] lg:min-h-screen flex flex-col justify-between overflow-x-clip overflow-y-hidden select-none transition-colors duration-700 ease-out"
      style={{ backgroundColor: activeStageBg }}
    >
      {/* Dynamic Atmospheric Spotlight matching active book & theme */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 70% 58% at 50% 44%, ${activeStageGlow}, transparent 75%)`,
        }}
      />

      {/* Deep multi-stop edge fades so any book stage color melts smoothly into About & Skills */}
      <div
        className="absolute inset-x-0 top-0 h-40 sm:h-52 pointer-events-none z-[2] transition-opacity duration-700"
        style={{
          background: isDark
            ? "linear-gradient(to bottom, #07080c 0%, rgba(7,8,12,0.86) 28%, rgba(7,8,12,0.42) 62%, transparent 100%)"
            : "linear-gradient(to bottom, #f8fafc 0%, rgba(248,250,252,0.88) 28%, rgba(248,250,252,0.45) 62%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 sm:h-52 pointer-events-none z-[2] transition-opacity duration-700"
        style={{
          background: isDark
            ? "linear-gradient(to top, #07080c 0%, rgba(7,8,12,0.86) 28%, rgba(7,8,12,0.42) 62%, transparent 100%)"
            : "linear-gradient(to top, #f8fafc 0%, rgba(248,250,252,0.88) 28%, rgba(248,250,252,0.45) 62%, transparent 100%)",
        }}
      />

      {/* Subtle diagonal studio light shaft */}
      <div
        className="absolute -top-24 left-1/4 w-[60vw] h-[120vh] pointer-events-none opacity-35 rotate-[-18deg]"
        style={{
          background: isDark
            ? "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)"
            : "linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)",
        }}
      />

      {/* =====================================================================
          TOP EDITORIAL BAR (Clear of floating header pill)
          ===================================================================== */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 pt-22 sm:pt-24 lg:pt-20 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className={`font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase ${textSecondary}`}>
            03 · {isVi ? "DỰ ÁN CHỌN LỌC" : "FEATURED ENGINEERING"}
          </div>
          <div className={`font-mono text-[9.5px] sm:text-[10px] tracking-[0.18em] uppercase mt-1 ${textMuted}`}>
            {isVi ? "NĂM ẤN PHẨM KỸ THUẬT CỐT LÕI" : "FIVE FIELD GUIDES FOR MAKING"}
          </div>
        </div>

        <div className="text-right font-mono text-[9.5px] sm:text-[10px] tracking-[0.18em] uppercase">
          <div className={textSecondary}>EDITION 02 · 2026</div>
          <div className={`mt-1 ${textMuted}`}>{edition.paletteLabel}</div>
        </div>
      </div>

      {/* =====================================================================
          CENTER INTERACTIVE STAGE (SHELF VIEW vs FOCUSED BOOK INSPECTOR)
          ===================================================================== */}
      <div className="relative z-10 flex-1 flex flex-col justify-center w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-6">
        <AnimatePresence mode="wait">
          {!isInspectMode ? (
            /* ---------------------------------------------------------------
               MODE A: 3D HARDCOVER BOOKSHELF CAROUSEL
               --------------------------------------------------------------- */
            <motion.div
              key="shelf-mode"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex flex-col items-center justify-center my-auto"
            >
              {/* Drag-enabled shelf stage (touchAction pan-y preserves vertical page scroll) */}
              <motion.div
                className="relative w-full h-[360px] sm:h-[420px] lg:h-[460px] flex items-end justify-center cursor-grab active:cursor-grabbing"
                style={{ perspective: "1500px", touchAction: "pan-y" }}
                drag="x"
                dragDirectionLock={true}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.14}
                onDragEnd={(_, info) => {
                  const swipe = Math.abs(info.offset.x) > 36 || Math.abs(info.velocity.x) > 400;
                  if (swipe && info.offset.x > 0) prevBook();
                  else if (swipe && info.offset.x < 0) nextBook();
                }}
              >
                {/* The 5 Hardcover Project Books standing on the shelf */}
                <div className="relative w-full h-full flex items-end justify-center pb-[26px] sm:pb-[30px]">
                  {PROJECT_BOOKS.map((entryItem, idx) => {
                    const total = PROJECT_BOOKS.length;
                    let diff = (idx - activeBookIdx + total) % total;
                    if (diff > 2) diff -= total;

                    const isActive = diff === 0;
                    const isAdjacent = Math.abs(diff) === 1;

                    const xOffsetPercent = diff * 116;
                    const rotateY = diff === 0 ? 0 : diff < 0 ? 12 : -12;
                    const scale = isActive ? 1.13 : isAdjacent ? 0.92 : 0.82;
                    const opacity = isActive ? 1 : isAdjacent ? 0.94 : 0.72;
                    const zIndex = isActive ? 30 : isAdjacent ? 20 : 10;

                    return (
                      <motion.div
                        key={entryItem.project.id}
                        className="absolute bottom-[26px] sm:bottom-[30px] w-[185px] h-[270px] sm:w-[215px] sm:h-[312px] lg:w-[235px] lg:h-[342px] cursor-pointer will-change-transform origin-bottom"
                        style={{
                          zIndex,
                          transformStyle: "preserve-3d",
                          touchAction: "pan-y",
                        }}
                        animate={{
                          x: `${xOffsetPercent}%`,
                          rotateY,
                          scale,
                          opacity,
                          y: isActive ? -6 : 0,
                        }}
                        whileHover={{
                          y: isActive ? -12 : -6,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 26,
                          mass: 0.85,
                        }}
                        onClick={() => {
                          if (isActive) openBookInspector(idx);
                          else {
                            playUiSound("switch");
                            setActiveBookIdx(idx);
                          }
                        }}
                      >
                        {/* Floor contact shadow under book */}
                        <div
                          className="absolute -bottom-2.5 inset-x-2 h-4 rounded-full blur-md pointer-events-none transition-opacity"
                          style={{
                            background: isActive ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.32)",
                          }}
                        />

                        {/* Bookmark Ribbon hanging off the shelf edge */}
                        <div
                          className="absolute left-5 -bottom-2.5 w-2 h-3.5 rounded-b-xs shadow-sm z-10 pointer-events-none"
                          style={{ backgroundColor: entryItem.edition.ribbonColor }}
                        />

                        {/* 3D Book Volume Container */}
                        <div
                          className="relative w-full h-full rounded-r-md rounded-l-xs overflow-hidden transition-shadow duration-300"
                          style={{
                            backgroundColor: entryItem.edition.coverBg,
                            boxShadow: isActive
                              ? "12px 16px 38px rgba(0,0,0,0.38), -3px 0 12px rgba(0,0,0,0.2)"
                              : "6px 10px 24px rgba(0,0,0,0.26)",
                          }}
                        >
                          {/* Subtle right-side page thickness accent */}
                          <div
                            className="absolute inset-y-1 right-0 w-[6px] pointer-events-none opacity-85"
                            style={{
                              background:
                                "repeating-linear-gradient(90deg, #ede7d9 0px, #ede7d9 1px, #d1c7b2 1px, #d1c7b2 2px)",
                            }}
                          />
                          <BookCoverArtwork entry={entryItem} compact />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Sculpted Architectural Shelf Plank adapting smoothly to Light/Dark Mode */}
                <div className="absolute bottom-0 inset-x-[-8vw] h-[28px] sm:h-[32px] pointer-events-none z-25">
                  <div
                    className="h-[5px] w-full transition-colors duration-700"
                    style={{
                      background: isDark
                        ? "linear-gradient(to bottom, rgba(255,255,255,0.16), rgba(45,35,30,0.95))"
                        : "linear-gradient(to bottom, rgba(255,255,255,0.75), rgba(203,213,225,0.95))",
                    }}
                  />
                  <div
                    className="h-[18px] sm:h-[22px] w-full transition-colors duration-700"
                    style={{
                      background: isDark
                        ? "linear-gradient(to bottom, #2c2421, #191412)"
                        : "linear-gradient(to bottom, #e2e8f0, #cbd5e1)",
                    }}
                  />
                  <div
                    className="h-10 w-full transition-colors duration-700"
                    style={{
                      background: isDark
                        ? "linear-gradient(to bottom, rgba(0,0,0,0.55), transparent)"
                        : "linear-gradient(to bottom, rgba(15,23,42,0.14), transparent)",
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          ) : (
            /* ---------------------------------------------------------------
               MODE B: FOCUSED 3D OPENABLE BOOK INSPECTION VIEW
               --------------------------------------------------------------- */
            <motion.div
              key="inspect-mode"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center my-auto"
            >
              {/* Left Stage: Interactive 3D Hardcover Book */}
              <div className="lg:col-span-7 min-w-0 w-full flex flex-col items-center justify-center relative">
                <InteractiveOpenBook3D
                  entry={activeEntry}
                  spreadIndex={spreadIndex}
                  onSetSpread={handleSetSpread}
                  onInspectFullModal={() => {
                    playUiSound("click");
                    openProjectModal(project);
                  }}
                  locale={locale}
                />
              </div>

              {/* Right Column: Editorial Project Specification & Page Controls */}
              <div className="lg:col-span-5 min-w-0 flex flex-col justify-center space-y-4 sm:space-y-5 max-w-xl mx-auto lg:mx-0 w-full px-1 sm:px-0">
                {/* Eyebrow + Close Button Row */}
                <div className="flex items-start justify-between gap-4">
                  <div className={`font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase pt-1 ${textSecondary}`}>
                    {edition.volumeRoman} · {edition.discipline[locale]}
                  </div>

                  <button
                    onClick={closeBookInspector}
                    aria-label="Close book inspector"
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer shrink-0 ${pillControl}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Editorial Serif Title (Vietnamese-safe Lora font) */}
                <h3 className={`font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.08] ${textPrimary}`}>
                  {project.title}
                </h3>

                {/* Narrative Summary */}
                <p className={`text-sm sm:text-[15px] leading-relaxed font-normal ${textSecondary}`}>
                  {project.summary[locale]}
                </p>

                {/* 2x2 Architectural Spec Grid */}
                <div className={`py-4 border-y grid grid-cols-2 gap-x-6 gap-y-4 ${borderHairline}`}>
                  <div>
                    <div className={`font-mono text-[9.5px] tracking-[0.18em] uppercase mb-1 ${textMuted}`}>
                      {isVi ? "ĐÓNG GÁY / BÌA" : "BINDING"}
                    </div>
                    <div className={`text-xs sm:text-[13px] leading-snug ${textPrimary}`}>
                      {edition.bindingDesc[locale]}
                    </div>
                  </div>

                  <div>
                    <div className={`font-mono text-[9.5px] tracking-[0.18em] uppercase mb-1 ${textMuted}`}>
                      {isVi ? "ĐỊNH DẠNG" : "FORMAT"}
                    </div>
                    <div className={`text-xs sm:text-[13px] leading-snug ${textPrimary}`}>
                      {edition.formatDesc[locale]}
                    </div>
                  </div>

                  <div>
                    <div className={`font-mono text-[9.5px] tracking-[0.18em] uppercase mb-1 ${textMuted}`}>
                      {isVi ? "VAI TRÒ & THỜI GIAN" : "ROLE & PERIOD"}
                    </div>
                    <div className={`text-xs sm:text-[13px] leading-snug ${textPrimary}`}>
                      {project.role[locale]} · {project.period}
                    </div>
                  </div>

                  <div>
                    <div className={`font-mono text-[9.5px] tracking-[0.18em] uppercase mb-1 ${textMuted}`}>
                      {isVi ? "CHỦ ĐỀ BÌA" : "MOTIF"}
                    </div>
                    <div className={`text-xs sm:text-[13px] leading-snug ${textPrimary}`}>
                      {edition.motifTitle[locale]}
                    </div>
                  </div>
                </div>

                {/* Page Turner Bar */}
                <div className="flex items-center justify-between gap-4 pt-1">
                  <button
                    onClick={() => handleSetSpread(spreadIndex - 1)}
                    disabled={spreadIndex === 0}
                    aria-label="Previous spread"
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${pillControl}`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="text-center">
                    <div className={`font-editorial text-base sm:text-lg font-medium ${textPrimary}`}>
                      {isVi ? SPREAD_TITLES[spreadIndex].vi : SPREAD_TITLES[spreadIndex].en}
                    </div>
                    <div className={`font-mono text-[9px] sm:text-[10px] tracking-[0.18em] uppercase mt-0.5 ${textMuted}`}>
                      {isVi ? SPREAD_TITLES[spreadIndex].subVi : SPREAD_TITLES[spreadIndex].subEn}
                    </div>
                  </div>

                  <button
                    onClick={() => handleSetSpread(spreadIndex + 1)}
                    disabled={spreadIndex === 5}
                    aria-label="Next spread"
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${pillControl}`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Deep Dive Action Pills */}
                <div className={`pt-3 border-t flex flex-wrap items-center justify-between gap-3 ${borderHairline}`}>
                  <button
                    onClick={() => {
                      playUiSound("click");
                      openProjectModal(project);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-mono font-bold transition-all cursor-pointer ${pillControl}`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>{isVi ? "Xem Case Study & Sơ Đồ" : "Full Case Study & Diagram"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex flex-wrap items-center gap-3.5">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0284C7] hover:bg-[#2563EB] text-white text-xs font-mono font-bold transition-colors shadow-sm"
                      >
                        <span>{isVi ? "Tải & Cài Đặt App" : "Desktop Install Page"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold hover:underline ${textSecondary}`}
                      >
                        <IconGithub className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      !project.demoUrl && (
                        <span className={`font-mono text-[10px] uppercase tracking-wider ${textMuted}`}>
                          {project.isComingSoon ? (isVi ? "Sắp ra mắt" : "Coming Soon") : "Research Prototype"}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* =====================================================================
          BOTTOM BOOKSHELF BAR
          ===================================================================== */}
      {!isInspectMode ? (
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 pb-12 sm:pb-14 pt-2">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            {/* Left: 01 / 05 + Title + Tagline */}
            <div className="max-w-md">
              <div className="flex items-baseline gap-3 sm:gap-4">
                <span className={`font-mono text-xs sm:text-sm font-semibold ${textMuted}`}>
                  0{activeBookIdx + 1} / 0{PROJECT_BOOKS.length}
                </span>
                <h2 className={`font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight ${textPrimary}`}>
                  {project.title}
                </h2>
              </div>
              <p className={`text-xs sm:text-sm mt-1.5 line-clamp-1 ${textSecondary}`}>
                {project.tagline[locale]}
              </p>
            </div>

            {/* Center: <  OPEN  > Controls */}
            <div className="flex items-center gap-3 self-start md:self-center">
              <button
                onClick={prevBook}
                aria-label="Previous project book"
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${textSecondary} hover:opacity-100`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => openBookInspector()}
                className={`px-6 py-2.5 rounded-full border font-mono text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase transition-all cursor-pointer active:scale-95 ${pillControl}`}
              >
                {isVi ? "MỞ SÁCH" : "OPEN"}
              </button>

              <button
                onClick={nextBook}
                aria-label="Next project book"
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${textSecondary} hover:opacity-100`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right: Progress Segment Bars + Hint */}
            <div className="flex flex-col items-start md:items-end gap-2">
              <div className="flex items-center gap-1.5">
                {PROJECT_BOOKS.map((b, i) => {
                  const active = i === activeBookIdx;
                  return (
                    <button
                      key={b.project.id}
                      onClick={() => {
                        playUiSound("switch");
                        setActiveBookIdx(i);
                      }}
                      aria-label={`Select ${b.project.title}`}
                      className={`h-[2.5px] rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? isDark
                            ? "w-7 bg-white"
                            : "w-7 bg-slate-900"
                          : isDark
                            ? "w-3.5 bg-white/30 hover:bg-white/60"
                            : "w-3.5 bg-slate-900/25 hover:bg-slate-900/55"
                      }`}
                    />
                  );
                })}
              </div>
              <div className={`font-mono text-[9.5px] tracking-[0.18em] uppercase ${textMuted}`}>
                {isVi ? "KÉO · PHÍM MŨI TÊN · CHỌN" : "DRAG · ARROWS · SELECT"}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 pb-6 flex justify-center lg:justify-end">
          <div className={`font-mono text-[9.5px] tracking-[0.18em] uppercase ${textMuted}`}>
            {isVi ? "KÉO HOẶC NHẤN TRANG ĐỂ LẬT · ESC ĐỂ QUAY LẠI KỆ SÁCH" : "DRAG OR CLICK PAGES TO TURN · ESC TO RETURN TO SHELF"}
          </div>
        </div>
      )}

      {/* Existing Full Interactive Case Study Modal */}
      {modalProject && <ProjectModal project={modalProject} onClose={closeProjectModal} />}
    </section>
  );
}
