"use client";

import React, { useRef, useState } from "react";
import { ProjectBookEntry } from "./bookData";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";

/* ============================================================================
   CLOTHBOUND BOOK COVER ARTWORK
   - Uses transparent cutout project UI mockups (*-nbg.png / hpx-labs.png)
     with subtle editorial crosshairs.
   ============================================================================ */
export function BookCoverArtwork({
  entry,
  compact = false,
}: {
  entry: ProjectBookEntry;
  compact?: boolean;
}) {
  const { project, edition } = entry;
  const volNum = edition.volumeRoman.replace("VOLUME ", "0");
  const startDate = project.period.split("–")[0].trim();

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-3.5 sm:p-5 select-none overflow-hidden">
      {/* Subtle woven cloth texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.18] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* Left vertical spine crease groove */}
      <div
        className="absolute inset-y-0 left-2 sm:left-2.5 w-[2px] opacity-35 pointer-events-none"
        style={{ background: "linear-gradient(to right, rgba(0,0,0,0.45), rgba(255,255,255,0.35))" }}
      />

      {/* Top Edition Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 pl-2">
        <span
          className="font-mono text-[6.5px] sm:text-[8px] tracking-[0.16em] uppercase opacity-80 whitespace-nowrap"
          style={{ color: edition.foilColor }}
        >
          WORKING VOLUMES · {volNum}
        </span>
        <span
          className="font-mono text-[6.5px] sm:text-[8px] tracking-[0.12em] opacity-70 whitespace-nowrap"
          style={{ color: edition.foilColor }}
        >
          {startDate}
        </span>
      </div>

      {/* Central Stage: Transparent Cutout Device Mockup OR Geometric Radiograph */}
      <div className="relative z-10 flex-1 flex items-center justify-center pl-1.5 my-1">
        {edition.coverImage ? (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Subtle dashed orthogonal crosshairs matching the cover reference */}
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full pointer-events-none" fill="none" aria-hidden>
              <line
                x1="100"
                y1="6"
                x2="100"
                y2="194"
                stroke={edition.foilColor}
                strokeWidth="1"
                strokeDasharray="4 4"
                opacity="0.38"
              />
              <line
                x1="12"
                y1="100"
                x2="188"
                y2="100"
                stroke={edition.foilColor}
                strokeWidth="1"
                strokeDasharray="4 4"
                opacity="0.38"
              />
            </svg>

            {/* Transparent Cutout Device Cluster */}
            <img
              src={edition.coverImage}
              alt={project.title}
              draggable={false}
              className="relative z-10 w-[96%] max-h-[92%] object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.42)] pointer-events-none"
              loading="eager"
              decoding="async"
            />
          </div>
        ) : (
          /* Keep geometric Radiograph cover intact for X-Ray AI Prediction */
          <svg viewBox="0 0 200 230" className="w-[84%] h-[84%]" fill="none" aria-hidden>
            <line x1="100" y1="20" x2="100" y2="210" stroke={edition.foilColor} strokeWidth="0.8" opacity="0.4" />
            <line x1="20" y1="115" x2="180" y2="115" stroke={edition.foilColor} strokeWidth="0.8" opacity="0.4" />
            <path d="M 100 45 A 70 70 0 1 1 40 150 L 100 115 Z" fill={edition.foilColor} fillOpacity="0.88" />
            <circle cx="100" cy="115" r="46" stroke={edition.foilColor} strokeWidth="1.5" opacity="0.8" />
            <circle cx="100" cy="115" r="24" fill={edition.coverBg} />
            <circle cx="100" cy="115" r="10" fill={edition.foilSecondary} />
            <rect x="44" y="42" width="112" height="146" stroke={edition.foilColor} strokeWidth="0.9" strokeOpacity="0.45" />
          </svg>
        )}
      </div>

      {/* Bottom Book Title & Subtitle (Vietnamese-safe Editorial Font) */}
      <div className="relative z-10 pl-2">
        <div
          className={`font-editorial font-semibold tracking-tight leading-[1.1] ${
            compact ? "text-[13px] sm:text-[15px]" : "text-base sm:text-lg"
          }`}
          style={{ color: edition.foilColor }}
        >
          {project.title}
        </div>
        <div
          className="font-mono text-[6px] sm:text-[7.5px] tracking-[0.16em] uppercase opacity-75 mt-1 truncate"
          style={{ color: edition.foilColor }}
        >
          {project.category} · {project.techStack.slice(0, 2).join(" / ")}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   ARCHITECTURE & STACK VECTOR PLATES INSIDE OPEN SPREADS
   ============================================================================ */
function PlateArchitectureSvg({ projectId }: { projectId: string }) {
  const stroke = "#1e3a8a";
  const accent = "#0284c7";

  if (projectId === "flood-early-warning") {
    return (
      <svg viewBox="0 0 220 220" className="w-full max-w-[185px] mx-auto" fill="none">
        <rect x="20" y="24" width="180" height="32" rx="6" stroke={stroke} strokeWidth="1.2" />
        <text x="110" y="44" textAnchor="middle" fill={stroke} fontSize="9" fontFamily="monospace">
          FLUTTER MAP CLIENT
        </text>
        <line x1="110" y1="56" x2="110" y2="82" stroke={accent} strokeWidth="1.4" strokeDasharray="3 2" />
        <ellipse cx="110" cy="110" rx="66" ry="26" stroke={stroke} strokeWidth="1.3" />
        <text x="110" y="113" textAnchor="middle" fill={stroke} fontSize="9" fontFamily="monospace">
          NODE.JS · WEBSOCKET
        </text>
        <line x1="70" y1="133" x2="54" y2="162" stroke={accent} strokeWidth="1.2" />
        <line x1="150" y1="133" x2="166" y2="162" stroke={accent} strokeWidth="1.2" />
        <rect x="14" y="164" width="84" height="32" rx="6" stroke={stroke} strokeWidth="1.2" />
        <text x="56" y="183" textAnchor="middle" fill={stroke} fontSize="8" fontFamily="monospace">
          POSTGIS DB
        </text>
        <rect x="122" y="164" width="84" height="32" rx="6" stroke={accent} strokeWidth="1.3" />
        <text x="164" y="183" textAnchor="middle" fill={accent} fontSize="8" fontFamily="monospace">
          PYTHON ML
        </text>
      </svg>
    );
  }

  if (projectId === "hpx-labs") {
    return (
      <svg viewBox="0 0 220 220" className="w-full max-w-[185px] mx-auto" fill="none">
        <rect x="20" y="24" width="180" height="32" rx="6" stroke={stroke} strokeWidth="1.2" />
        <text x="110" y="44" textAnchor="middle" fill={stroke} fontSize="8.5" fontFamily="monospace">
          ELECTRON 41 · REACT 19
        </text>
        <line x1="110" y1="56" x2="110" y2="82" stroke={accent} strokeWidth="1.4" strokeDasharray="3 2" />
        <ellipse cx="110" cy="110" rx="68" ry="26" stroke={stroke} strokeWidth="1.3" />
        <text x="110" y="113" textAnchor="middle" fill={stroke} fontSize="8.5" fontFamily="monospace">
          IPC QUEUE · DPAPI
        </text>
        <line x1="70" y1="133" x2="54" y2="162" stroke={accent} strokeWidth="1.2" />
        <line x1="150" y1="133" x2="166" y2="162" stroke={accent} strokeWidth="1.2" />
        <rect x="14" y="164" width="84" height="32" rx="6" stroke={stroke} strokeWidth="1.2" />
        <text x="56" y="183" textAnchor="middle" fill={stroke} fontSize="8" fontFamily="monospace">
          PYTHON POOL
        </text>
        <rect x="122" y="164" width="84" height="32" rx="6" stroke={accent} strokeWidth="1.3" />
        <text x="164" y="183" textAnchor="middle" fill={accent} fontSize="8" fontFamily="monospace">
          FFMPEG · AI
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 220" className="w-full max-w-[185px] mx-auto" fill="none">
      <ellipse cx="110" cy="110" rx="74" ry="30" transform="rotate(-24 110 110)" stroke={stroke} strokeWidth="1.2" />
      <ellipse cx="110" cy="110" rx="52" ry="22" transform="rotate(24 110 110)" stroke={accent} strokeWidth="1.2" />
      <circle cx="110" cy="110" r="34" stroke={stroke} strokeWidth="0.9" strokeDasharray="3 3" />
      <rect x="104" y="104" width="12" height="12" rx="2" fill={stroke} />
      <circle cx="164" cy="84" r="5" fill={accent} />
      <circle cx="56" cy="136" r="4" fill={stroke} />
    </svg>
  );
}

function PolarMatrixSvg({ stack }: { stack: string[] }) {
  return (
    <svg viewBox="0 0 220 220" className="w-full max-w-[175px] mx-auto" fill="none">
      {[82, 62, 42, 22].map((r) => (
        <circle key={r} cx="110" cy="110" r={r} stroke="#cbd5e1" strokeWidth="1" />
      ))}
      <line x1="22" y1="110" x2="198" y2="110" stroke="#cbd5e1" strokeWidth="0.9" />
      <line x1="110" y1="22" x2="110" y2="198" stroke="#cbd5e1" strokeWidth="0.9" />
      <line x1="48" y1="48" x2="172" y2="172" stroke="#e2e8f0" strokeWidth="0.8" />
      <line x1="172" y1="48" x2="48" y2="172" stroke="#e2e8f0" strokeWidth="0.8" />
      <polygon
        points="110,38 168,84 152,164 62,158 46,88"
        fill="rgba(37, 99, 235, 0.12)"
        stroke="#2563EB"
        strokeWidth="1.4"
      />
      {stack.slice(0, 4).map((tech, idx) => {
        const coords = [
          [110, 18],
          [190, 110],
          [110, 206],
          [30, 110],
        ];
        const [x, y] = coords[idx];
        return (
          <text
            key={tech}
            x={x}
            y={y}
            textAnchor="middle"
            fill="#475569"
            fontSize="7.5"
            fontFamily="monospace"
          >
            {tech.toUpperCase()}
          </text>
        );
      })}
    </svg>
  );
}

/* ============================================================================
   MAIN 3D OPENABLE HARDCOVER BOOK STAGE
   - Supports BOTH clicking pages AND press-hold-dragging left/right to flip!
   ============================================================================ */
export function InteractiveOpenBook3D({
  entry,
  spreadIndex,
  onSetSpread,
  onInspectFullModal,
  locale,
}: {
  entry: ProjectBookEntry;
  spreadIndex: number; // 0 = Closed, 1..5 = Open page spreads
  onSetSpread: (idx: number) => void;
  onInspectFullModal: () => void;
  locale: "en" | "vi";
}) {
  const { project, edition } = entry;
  const isClosed = spreadIndex === 0;
  const isVi = locale === "vi";

  // Press-hold-drag horizontal page flip state (mouse & touch)
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const justDraggedRef = useRef<boolean>(false);
  const [dragOffsetDeg, setDragOffsetDeg] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy)) {
      const clampedDeg = Math.max(-10, Math.min(10, dx * 0.08));
      setDragOffsetDeg(clampedDeg);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    dragStartRef.current = null;
    setIsDragging(false);
    setDragOffsetDeg(0);

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (Math.abs(dx) >= 34) {
      justDraggedRef.current = true;
      setTimeout(() => {
        justDraggedRef.current = false;
      }, 150);

      // Drag left (dx < 0) = flip forward to next page; Drag right (dx > 0) = flip backward
      if (dx < 0) {
        onSetSpread(spreadIndex + 1);
      } else {
        onSetSpread(spreadIndex - 1);
      }
    }
  };

  const guardedClick = (targetSpread: number) => {
    if (justDraggedRef.current) return;
    onSetSpread(targetSpread);
  };

  const getLeafStyle = (leafNum: number): React.CSSProperties => {
    const flipped = spreadIndex >= leafNum + 1;
    const zPos = flipped ? 10 + leafNum : 20 - leafNum;
    const angle = isClosed ? -leafNum * 0.4 : flipped ? -168 + leafNum * 1.8 : -4 + leafNum * 0.8;
    const zDepth = isClosed ? (5 - leafNum) * 1.2 : flipped ? leafNum * 0.6 : (5 - leafNum) * 1.0;
    return {
      transformStyle: "preserve-3d",
      transformOrigin: "left center",
      transform: `translateZ(${zDepth}px) rotateY(${angle}deg)`,
      transition: "transform 0.82s cubic-bezier(0.22, 1, 0.36, 1)",
      zIndex: zPos,
    };
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      className={`relative flex items-center justify-center w-full h-[270px] sm:h-[420px] lg:h-[520px] select-none overflow-visible ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={{ perspective: "1800px", touchAction: "pan-y" }}
    >
      {/* Dynamic floor contact shadow */}
      <div
        className="absolute bottom-3 sm:bottom-8 left-1/2 -translate-x-1/2 transition-all duration-700 pointer-events-none rounded-full blur-2xl"
        style={{
          width: isClosed ? "190px" : "min(86vw, 480px)",
          height: "32px",
          background: "rgba(5, 10, 25, 0.42)",
        }}
      />

      {/* Spine-anchored 3D Book Assembly */}
      <div
        className="relative w-[156px] h-[228px] sm:w-[250px] sm:h-[360px] md:w-[285px] md:h-[410px] lg:w-[300px] lg:h-[432px]"
        style={{
          transformStyle: "preserve-3d",
          transition: isDragging ? "transform 0.08s linear" : "transform 0.7s ease-out",
          transform: isClosed
            ? `translateX(0px) rotateY(${-18 + dragOffsetDeg}deg) rotateX(4deg)`
            : `translateX(50%) rotateY(${-5 + dragOffsetDeg}deg) rotateX(2deg)`,
        }}
      >
        {/* 1. Bookmark Ribbon peeking out below the spine */}
        <div
          className="absolute left-4 sm:left-5 -bottom-3 sm:-bottom-4 w-2 sm:w-2.5 h-5 sm:h-6 rounded-b-xs shadow-md transition-transform duration-700"
          style={{
            backgroundColor: edition.ribbonColor,
            transform: "translateZ(-2px) rotate(-3deg)",
          }}
        />

        {/* 2. Hardcover Back Board */}
        <div
          className="absolute inset-0 rounded-r-lg rounded-l-xs shadow-2xl"
          style={{
            backgroundColor: edition.spineBg,
            transform: "translateZ(-16px)",
          }}
        />

        {/* 3. Right Side Cream Paper Block Edge Thickness */}
        <div
          className="absolute top-1.5 bottom-1.5 right-0 w-[14px] sm:w-[18px] pointer-events-none"
          style={{
            background:
              "repeating-linear-gradient(90deg, #ede6d6 0px, #ede6d6 1px, #dcd3bf 1px, #dcd3bf 2px)",
            transformOrigin: "right center",
            transform: "rotateY(90deg) translateZ(0px)",
          }}
        />

        {/* 4. Fixed Back Cream Page (Visible on Right side at Spread 5: Colophon) */}
        <div
          onClick={() => guardedClick(4)}
          className={`absolute inset-y-2 left-1 right-2 rounded-r-md bg-[#f6f2e9] text-slate-800 shadow-inner p-3 sm:p-7 flex flex-col justify-between overflow-hidden cursor-pointer transition-opacity duration-300 ${
            spreadIndex >= 4 ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          style={{ transform: "translateZ(0px)", zIndex: 1 }}
        >
          <div className="flex items-center justify-between font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
            <span>{edition.volumeRoman} · COLOPHON</span>
            <span>05</span>
          </div>

          <div className="text-center space-y-1.5 sm:space-y-3 my-auto">
            <div className="font-editorial text-xs sm:text-xl font-bold text-slate-900 leading-tight">
              {project.title}
            </div>
            <p className="hidden sm:block text-xs text-slate-600 leading-relaxed max-w-[210px] mx-auto">
              {isVi
                ? "Ấn phẩm kỹ thuật lưu trữ hệ thống kiến trúc & mã nguồn của Lê Công Hoàng Phúc."
                : "Engineering field guide documenting architecture, stack & craft by Lê Công Hoàng Phúc."}
            </p>
            <div className="pt-1 sm:pt-2 flex flex-col items-center gap-1.5 sm:gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onInspectFullModal();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-slate-900 text-white text-[8.5px] sm:text-[10px] font-mono font-bold hover:bg-sky-700 transition-colors cursor-pointer shadow-sm"
              >
                <Layers className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                <span>{isVi ? "Case Study" : "Full Case Study"}</span>
                <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[8.5px] sm:text-[10px] font-mono font-bold text-[#2563EB] hover:underline"
                  >
                    <span>{isVi ? "Cài Đặt Desktop" : "Desktop Setup"}</span>
                    <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[8.5px] sm:text-[10px] font-mono font-bold text-sky-700 hover:underline"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="font-mono text-[6.5px] sm:text-[8px] text-slate-400 text-center tracking-widest uppercase">
            HOANGPHUC · 2026
          </div>
        </div>

        {/* 5. LEAF 4: Front (Spread 4 Right) / Back (Spread 5 Left) */}
        <div
          style={getLeafStyle(4)}
          className="absolute inset-y-2 left-1 right-2 rounded-r-md cursor-pointer"
        >
          <div
            onClick={() => guardedClick(5)}
            className="absolute inset-0 bg-[#f6f2e9] rounded-r-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-l border-slate-300/60"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="flex items-center justify-between font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
              <span>PLATE 02 · STACK MATRIX</span>
              <span>04</span>
            </div>

            <PolarMatrixSvg stack={project.techStack} />

            <div className="flex flex-wrap gap-1 justify-center">
              {project.techStack.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="px-1.5 py-0.5 rounded bg-slate-200/70 text-[7px] sm:text-[8px] font-mono text-slate-700 font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div
            onClick={() => guardedClick(4)}
            className="absolute inset-0 bg-[#f1ece1] rounded-l-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-r border-slate-300/60"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase truncate">
              {edition.formatDesc[locale]}
            </div>
            <div className="space-y-1.5 sm:space-y-2 text-[8.5px] sm:text-[11px] text-slate-600 leading-relaxed">
              <div className="font-bold text-slate-800 font-editorial text-xs sm:text-sm">
                {isVi ? "Quy cách ấn phẩm" : "Specification Notes"}
              </div>
              <p className="line-clamp-2">{edition.bindingDesc[locale]}.</p>
              <p className="line-clamp-2">
                {isVi ? "Vai trò: " : "Role: "}
                <strong className="text-slate-800">{project.role[locale]}</strong>
              </p>
            </div>
            <div className="font-mono text-[7px] sm:text-[8px] text-slate-400">04 / 05</div>
          </div>
        </div>

        {/* 6. LEAF 3: Front (Spread 3 Right) / Back (Spread 4 Left) */}
        <div
          style={getLeafStyle(3)}
          className="absolute inset-y-2 left-1 right-2 rounded-r-md cursor-pointer"
        >
          <div
            onClick={() => guardedClick(4)}
            className="absolute inset-0 bg-[#f7f3ea] rounded-r-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-l border-slate-300/60"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="flex items-center justify-between font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
              <span>NOTES · FIELD LOG</span>
              <span>03</span>
            </div>

            <div
              className="flex-1 my-1.5 sm:my-3 py-1 sm:py-2 flex flex-col justify-center space-y-1.5 sm:space-y-2.5 overflow-hidden"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, transparent, transparent 17px, rgba(148,163,184,0.3) 18px)",
              }}
            >
              {project.highlights.slice(0, 3).map((h, i) => (
                <div key={i} className="text-[8px] sm:text-[11px] text-slate-700 leading-[16px] sm:leading-[20px] flex gap-1">
                  <span className="text-sky-700 font-bold shrink-0">0{i + 1}.</span>
                  <span className="line-clamp-2">{h[locale]}</span>
                </div>
              ))}
            </div>

            <div className="font-mono text-[7px] sm:text-[8px] text-slate-400 uppercase tracking-wider">
              {project.period}
            </div>
          </div>

          <div
            onClick={() => guardedClick(3)}
            className="absolute inset-0 bg-[#f1ece1] rounded-l-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-r border-slate-300/60"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
              CHAPTER 03 · PROOF
            </div>
            <div className="space-y-1.5 sm:space-y-3 my-auto">
              <div className="font-editorial text-xs sm:text-xl text-slate-900 font-semibold">
                {isVi ? "Kiểm chứng kỹ thuật" : "Spatial proof"}
              </div>
              {project.academicMetrics?.confirm ? (
                <div className="grid grid-cols-2 gap-1.5 sm:gap-2 pt-1 font-mono text-[8px] sm:text-[9.5px]">
                  <div className="p-1.5 sm:p-2 rounded bg-white/70 border border-slate-200">
                    <div className="text-slate-400 text-[7px] sm:text-[8px]">ACCURACY</div>
                    <div className="font-bold text-slate-900 text-[10px] sm:text-xs">{project.academicMetrics.accuracy}</div>
                  </div>
                  <div className="p-1.5 sm:p-2 rounded bg-white/70 border border-slate-200">
                    <div className="text-slate-400 text-[7px] sm:text-[8px]">RECALL</div>
                    <div className="font-bold text-slate-900 text-[10px] sm:text-xs">{project.academicMetrics.recall}</div>
                  </div>
                </div>
              ) : (
                <p className="text-[8.5px] sm:text-[11px] text-slate-600 leading-relaxed line-clamp-4">
                  {project.architecture[locale]}
                </p>
              )}
            </div>
            <div className="font-mono text-[6.5px] sm:text-[8px] text-slate-400 uppercase truncate">
              {edition.motifTitle[locale]}
            </div>
          </div>
        </div>

        {/* 7. LEAF 2: Front (Spread 2 Right) / Back (Spread 3 Left) */}
        <div
          style={getLeafStyle(2)}
          className="absolute inset-y-2 left-1 right-2 rounded-r-md cursor-pointer"
        >
          <div
            onClick={() => guardedClick(3)}
            className="absolute inset-0 bg-[#f6f2e9] rounded-r-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-l border-slate-300/60"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="flex items-center justify-between font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
              <span>PLATE 01 · SYSTEM MAP</span>
              <span>02</span>
            </div>

            <PlateArchitectureSvg projectId={project.id} />

            <div className="font-mono text-[6.5px] sm:text-[8px] text-slate-400 text-center uppercase tracking-wider truncate">
              {edition.discipline[locale]}
            </div>
          </div>

          <div
            onClick={() => guardedClick(2)}
            className="absolute inset-0 bg-[#f1ece1] rounded-l-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-r border-slate-300/60"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
              CHAPTER 02 · ARCHITECTURE
            </div>
            <div className="space-y-1.5 sm:space-y-2.5 my-auto">
              <div className="font-editorial text-xs sm:text-xl text-slate-900 font-semibold">
                {isVi ? "Kiến trúc & Giải pháp" : "System architecture"}
              </div>
              <p className="text-[8.5px] sm:text-[11px] text-slate-600 leading-relaxed line-clamp-5">
                {project.solution[locale]}
              </p>
            </div>
            <div className="font-mono text-[7px] sm:text-[8px] text-slate-400">{project.category.toUpperCase()}</div>
          </div>
        </div>

        {/* 8. LEAF 1: Front (Spread 1 Right: Title Page) / Back (Spread 2 Left: Overview) */}
        <div
          style={getLeafStyle(1)}
          className="absolute inset-y-2 left-1 right-2 rounded-r-md cursor-pointer"
        >
          <div
            onClick={() => guardedClick(2)}
            className="absolute inset-0 bg-[#f6f2e9] rounded-r-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-l border-slate-300/60"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="flex items-center justify-between font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
              <span>{edition.volumeRoman}</span>
              <span>01</span>
            </div>

            <div className="my-auto space-y-1.5 sm:space-y-2.5">
              <div className="font-mono text-[7px] sm:text-[8px] tracking-[0.16em] uppercase text-sky-700 font-semibold truncate">
                {project.role[locale]}
              </div>
              <h4 className="font-editorial text-sm sm:text-2xl font-bold text-slate-900 leading-tight">
                {project.title}
              </h4>
              <p className="text-[8.5px] sm:text-[11px] text-slate-500 leading-relaxed line-clamp-3 sm:line-clamp-none">
                {project.tagline[locale]}
              </p>
            </div>

            <div className="flex items-center justify-between font-mono text-[7px] sm:text-[8px] text-slate-400 uppercase tracking-wider">
              <span>{project.period}</span>
              <span>{isVi ? "KÉO HOẶC CHẠM →" : "DRAG OR CLICK →"}</span>
            </div>
          </div>

          <div
            onClick={() => guardedClick(1)}
            className="absolute inset-0 bg-[#f1ece1] rounded-l-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-r border-slate-300/60"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
              CHAPTER 01 · OVERVIEW
            </div>
            <div className="space-y-1.5 sm:space-y-2.5 my-auto">
              <div className="font-editorial text-xs sm:text-xl text-slate-900 font-semibold">
                {isVi ? "Tổng quan bài toán" : "System map"}
              </div>
              <p className="text-[8.5px] sm:text-[11px] text-slate-600 leading-relaxed line-clamp-4 sm:line-clamp-5">
                {project.problem[locale]}
              </p>
            </div>
            <div className="font-mono text-[6.5px] sm:text-[8px] text-slate-400 truncate">
              {edition.motifTitle[locale]}
            </div>
          </div>
        </div>

        {/* 9. FRONT HARDCOVER */}
        <div
          onClick={() => guardedClick(isClosed ? 1 : 0)}
          className="absolute inset-0 rounded-r-lg rounded-l-xs cursor-pointer shadow-2xl"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "left center",
            transform: `translateZ(${isClosed ? 18 : 2}px) rotateY(${isClosed ? 0 : -170}deg)`,
            transition: "transform 0.92s cubic-bezier(0.22, 1, 0.36, 1)",
            zIndex: isClosed ? 30 : 2,
          }}
        >
          <div
            className="absolute inset-0 rounded-r-lg rounded-l-xs overflow-hidden shadow-[0_25px_55px_rgba(0,0,0,0.45)]"
            style={{
              backgroundColor: edition.coverBg,
              backfaceVisibility: "hidden",
            }}
          >
            <BookCoverArtwork entry={entry} />
          </div>

          <div
            onClick={(e) => {
              e.stopPropagation();
              guardedClick(0);
            }}
            className="absolute inset-0 rounded-l-lg rounded-r-xs p-4 sm:p-7 flex flex-col justify-between border-r border-black/15"
            style={{
              backgroundColor: "#e6dfd1",
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div className="font-mono text-[7px] sm:text-[8px] text-slate-500 uppercase tracking-widest">
              EX LIBRIS · HOANGPHUC
            </div>
            <div className="font-editorial italic text-[10px] sm:text-xs text-slate-600 line-clamp-4">
              {project.tagline[locale]}
            </div>
            <div className="font-mono text-[7px] sm:text-[8px] text-slate-500 uppercase">
              ← {isVi ? "Đóng bìa sách" : "Close cover"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
