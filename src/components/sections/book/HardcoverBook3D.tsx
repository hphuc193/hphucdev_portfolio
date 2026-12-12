"use client";

import React from "react";
import { ProjectBookEntry } from "./bookData";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";

/* ============================================================================
   BESPOKE GEOMETRIC FOIL COVER ARTWORK (MATCHING EDITORIAL BOOK COVERS)
   ============================================================================ */
export function BookCoverArtwork({
  entry,
  compact = false,
}: {
  entry: ProjectBookEntry;
  compact?: boolean;
}) {
  const { project, edition } = entry;

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none overflow-hidden">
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
        className="absolute inset-y-0 left-2.5 w-[2px] opacity-35 pointer-events-none"
        style={{ background: "linear-gradient(to right, rgba(0,0,0,0.45), rgba(255,255,255,0.35))" }}
      />

      {/* Top Edition Header */}
      <div className="relative z-10 flex items-center justify-between pl-2">
        <span
          className="font-mono text-[7px] sm:text-[8.5px] tracking-[0.22em] uppercase opacity-75"
          style={{ color: edition.foilColor }}
        >
          WORKING VOLUMES · {edition.volumeRoman.replace("VOLUME ", "0")}
        </span>
        <span
          className="font-mono text-[7px] sm:text-[8px] tracking-[0.14em] opacity-60"
          style={{ color: edition.foilColor }}
        >
          {project.period.split("–")[0].trim()}
        </span>
      </div>

      {/* Central Geometric Foil Emblem */}
      <div className="relative z-10 flex-1 flex items-center justify-center pl-2 my-1">
        {edition.artworkType === "contour-blocks" && (
          <svg viewBox="0 0 200 230" className="w-[82%] h-[82%]" fill="none" aria-hidden>
            <line x1="100" y1="0" x2="100" y2="230" stroke={edition.foilSecondary} strokeWidth="0.9" strokeDasharray="3 3" opacity="0.7" />
            <line x1="10" y1="115" x2="190" y2="115" stroke={edition.foilSecondary} strokeWidth="0.9" strokeDasharray="3 3" opacity="0.7" />
            <rect x="40" y="38" width="120" height="154" rx="4" fill={edition.foilColor} />
            <rect x="56" y="54" width="88" height="122" rx="3" fill={edition.coverBg} stroke={edition.foilSecondary} strokeWidth="1" />
            <rect x="70" y="68" width="60" height="94" rx="2" fill={edition.foilColor} opacity="0.92" />
            <rect x="82" y="82" width="36" height="66" rx="2" fill={edition.spineBg} />
            <rect x="91" y="96" width="18" height="38" rx="1.5" fill={edition.foilSecondary} opacity="0.9" />
            <circle cx="100" cy="115" r="4" fill={edition.foilColor} />
          </svg>
        )}

        {edition.artworkType === "waveform" && (
          <svg viewBox="0 0 200 230" className="w-[84%] h-[84%]" fill="none" aria-hidden>
            {[74, 62, 50, 38, 26, 15].map((r, i) => (
              <path
                key={r}
                d={`M ${100 - r} ${95 - r * 0.4} C ${100 - r * 0.6} ${95 - r * 1.05}, ${100 + r * 0.6} ${95 - r * 1.05}, ${100 + r} ${95 - r * 0.3} C ${100 + r * 1.05} ${95 + r * 0.55}, ${100 + r * 0.45} ${95 + r * 0.85}, 100 ${155 + i * 7} C ${100 - r * 0.45} ${95 + r * 0.85}, ${100 - r * 1.05} ${95 + r * 0.55}, ${100 - r} ${95 - r * 0.4} Z`}
                stroke={edition.foilColor}
                strokeWidth={i === 0 ? "1.6" : "1.1"}
                fill={i % 2 === 0 ? edition.foilColor : "none"}
                fillOpacity={i % 2 === 0 ? 0.14 : 0}
                opacity={0.95 - i * 0.08}
              />
            ))}
            <circle cx="100" cy="96" r="8" fill={edition.foilColor} />
            <polygon points="97,91 106,96 97,101" fill={edition.coverBg} />
          </svg>
        )}

        {edition.artworkType === "aperture" && (
          <svg viewBox="0 0 200 230" className="w-[86%] h-[86%]" fill="none" aria-hidden>
            <line x1="28" y1="204" x2="156" y2="76" stroke={edition.foilColor} strokeWidth="1.2" opacity="0.45" />
            <line x1="20" y1="186" x2="132" y2="74" stroke={edition.foilColor} strokeWidth="1.8" opacity="0.65" />
            <polygon points="74,56 144,126 106,132 124,174 108,181 90,139 64,162" fill={edition.foilColor} />
            <circle cx="136" cy="64" r="16" stroke={edition.foilColor} strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="136" cy="64" r="5" fill={edition.foilColor} />
          </svg>
        )}

        {edition.artworkType === "spatial-orbits" && (
          <svg viewBox="0 0 200 230" className="w-[88%] h-[88%]" fill="none" aria-hidden>
            <line x1="100" y1="8" x2="100" y2="222" stroke={edition.foilColor} strokeWidth="0.9" strokeDasharray="2 4" opacity="0.65" />
            {/* Three floating isometric spatial planes */}
            <polygon points="48,54 148,40 162,72 62,86" fill={edition.foilColor} fillOpacity="0.92" />
            <ellipse cx="105" cy="63" rx="22" ry="9" fill={edition.coverBg} />
            <polygon points="38,104 144,88 160,124 54,140" fill={edition.foilColor} fillOpacity="0.95" />
            <ellipse cx="99" cy="114" rx="24" ry="10" fill={edition.coverBg} />
            <polygon points="52,162 150,152 164,184 66,194" fill={edition.foilColor} fillOpacity="0.88" />
            <ellipse cx="108" cy="173" rx="20" ry="8" fill={edition.coverBg} />
            {/* Orbiting rings & spheres */}
            <ellipse cx="100" cy="116" rx="76" ry="30" transform="rotate(-14 100 116)" stroke={edition.foilColor} strokeWidth="1.4" opacity="0.9" />
            <circle cx="100" cy="24" r="5" fill={edition.foilColor} />
            <circle cx="99" cy="112" r="7" fill={edition.foilColor} />
            <circle cx="100" cy="208" r="5.5" fill={edition.foilColor} />
          </svg>
        )}

        {edition.artworkType === "radiograph" && (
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

      {/* Bottom Book Title & Subtitle */}
      <div className="relative z-10 pl-2">
        <div
          className={`font-serif font-medium tracking-tight leading-[1.08] ${
            compact ? "text-sm sm:text-base" : "text-lg sm:text-xl"
          }`}
          style={{ color: edition.foilColor }}
        >
          {project.title}
        </div>
        <div
          className="font-mono text-[6.5px] sm:text-[7.5px] tracking-[0.18em] uppercase opacity-75 mt-1 truncate"
          style={{ color: edition.foilColor }}
        >
          {project.category} · {project.techStack.slice(0, 2).join(" / ")}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   INTERACTIVE 3D ARCHITECTURE DIAGRAMS INSIDE SPREAD 2 (SYSTEM MAP)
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

/* ============================================================================
   CONCENTRIC MATRIX DIAGRAM FOR SPREAD 4 (PROOF & STACK MATRIX)
   ============================================================================ */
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
   MAIN 3D OPENABLE HARDCOVER BOOK STAGE (USED IN FOCUSED INSPECTION MODE)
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

  // Helper to determine Z-index and flip state for leaves 1..4 with zero Z-fighting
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
      className="relative flex items-center justify-center w-full h-[270px] sm:h-[420px] lg:h-[520px] select-none overflow-visible"
      style={{ perspective: "1800px" }}
    >
      {/* Dynamic floor contact shadow */}
      <div
        className="absolute bottom-3 sm:bottom-8 left-1/2 -translate-x-1/2 transition-all duration-700 pointer-events-none rounded-full blur-2xl"
        style={{
          width: isClosed ? "190px" : "min(86vw, 480px)",
          height: "32px",
          background: "rgba(5, 10, 25, 0.52)",
        }}
      />

      {/* Spine-anchored 3D Book Assembly */}
      <div
        className="relative w-[156px] h-[228px] sm:w-[250px] sm:h-[360px] md:w-[285px] md:h-[410px] lg:w-[300px] lg:h-[432px] transition-transform duration-700 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: isClosed
            ? "translateX(0px) rotateY(-18deg) rotateX(4deg)"
            : "translateX(50%) rotateY(-5deg) rotateX(2deg)",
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

        {/* 2. Hardcover Back Board (stays anchored on right under page block) */}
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
          onClick={() => onSetSpread(4)}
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
            <div className="font-serif text-xs sm:text-xl font-bold text-slate-900 leading-tight">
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

          <div className="font-mono text-[6.5px] sm:text-[8px] text-slate-400 text-center tracking-widest uppercase">
            HOANGPHUC · 2026
          </div>
        </div>

        {/* 5. LEAF 4: Front (Spread 4 Right: Tech & Proof Matrix) / Back (Spread 5 Left: Colophon Notes) */}
        <div
          style={getLeafStyle(4)}
          className="absolute inset-y-2 left-1 right-2 rounded-r-md cursor-pointer"
        >
          {/* Front Face -> Right page of Spread 4 */}
          <div
            onClick={() => onSetSpread(5)}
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

          {/* Back Face -> Left page of Spread 5 */}
          <div
            onClick={() => onSetSpread(4)}
            className="absolute inset-0 bg-[#f1ece1] rounded-l-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-r border-slate-300/60"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase truncate">
              {edition.formatDesc[locale]}
            </div>
            <div className="space-y-1.5 sm:space-y-2 text-[8.5px] sm:text-[11px] text-slate-600 leading-relaxed">
              <div className="font-bold text-slate-800 font-serif text-xs sm:text-sm">
                {isVi ? "Đánh giá & Quy cách" : "Specification Notes"}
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

        {/* 6. LEAF 3: Front (Spread 3 Right: Ruled Engineering Notes) / Back (Spread 4 Left: Verification & Proof) */}
        <div
          style={getLeafStyle(3)}
          className="absolute inset-y-2 left-1 right-2 rounded-r-md cursor-pointer"
        >
          {/* Front Face -> Right page of Spread 3 */}
          <div
            onClick={() => onSetSpread(4)}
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
                backgroundImage: "repeating-linear-gradient(to bottom, transparent, transparent 17px, rgba(148,163,184,0.3) 18px)",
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

          {/* Back Face -> Left page of Spread 4 */}
          <div
            onClick={() => onSetSpread(3)}
            className="absolute inset-0 bg-[#f1ece1] rounded-l-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-r border-slate-300/60"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
              CHAPTER 03 · PROOF
            </div>
            <div className="space-y-1.5 sm:space-y-3 my-auto">
              <div className="font-serif text-xs sm:text-xl text-slate-900">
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

        {/* 7. LEAF 2: Front (Spread 2 Right: System Diagram Plate) / Back (Spread 3 Left: Problem & Solution) */}
        <div
          style={getLeafStyle(2)}
          className="absolute inset-y-2 left-1 right-2 rounded-r-md cursor-pointer"
        >
          {/* Front Face -> Right page of Spread 2 */}
          <div
            onClick={() => onSetSpread(3)}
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

          {/* Back Face -> Left page of Spread 3 */}
          <div
            onClick={() => onSetSpread(2)}
            className="absolute inset-0 bg-[#f1ece1] rounded-l-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-r border-slate-300/60"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
              CHAPTER 02 · ARCHITECTURE
            </div>
            <div className="space-y-1.5 sm:space-y-2.5 my-auto">
              <div className="font-serif text-xs sm:text-xl text-slate-900">
                {isVi ? "Kiến trúc & Giải pháp" : "System architecture"}
              </div>
              <p className="text-[8.5px] sm:text-[11px] text-slate-600 leading-relaxed line-clamp-5">
                {project.solution[locale]}
              </p>
            </div>
            <div className="font-mono text-[7px] sm:text-[8px] text-slate-400">{project.category.toUpperCase()}</div>
          </div>
        </div>

        {/* 8. LEAF 1: Front (Spread 1 Right: Title Page) / Back (Spread 2 Left: System Map Intro) */}
        <div
          style={getLeafStyle(1)}
          className="absolute inset-y-2 left-1 right-2 rounded-r-md cursor-pointer"
        >
          {/* Front Face -> Right page of Spread 1 (Title Page) */}
          <div
            onClick={() => onSetSpread(2)}
            className="absolute inset-0 bg-[#f6f2e9] rounded-r-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-l border-slate-300/60"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="flex items-center justify-between font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
              <span>{edition.volumeRoman}</span>
              <span>01</span>
            </div>

            <div className="my-auto space-y-1.5 sm:space-y-2.5">
              <div className="font-mono text-[7px] sm:text-[8px] tracking-[0.18em] uppercase text-sky-700 font-semibold truncate">
                {project.role[locale]}
              </div>
              <h4 className="font-serif text-sm sm:text-2xl font-bold text-slate-900 leading-tight">
                {project.title}
              </h4>
              <p className="text-[8.5px] sm:text-[11px] text-slate-500 leading-relaxed line-clamp-3 sm:line-clamp-none">
                {project.tagline[locale]}
              </p>
            </div>

            <div className="flex items-center justify-between font-mono text-[7px] sm:text-[8px] text-slate-400 uppercase tracking-wider">
              <span>{project.period}</span>
              <span>CLICK →</span>
            </div>
          </div>

          {/* Back Face -> Left page of Spread 2 */}
          <div
            onClick={() => onSetSpread(1)}
            className="absolute inset-0 bg-[#f1ece1] rounded-l-md p-3 sm:p-7 flex flex-col justify-between overflow-hidden shadow-sm border-r border-slate-300/60"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="font-mono text-[7px] sm:text-[9px] text-slate-400 tracking-widest uppercase">
              CHAPTER 01 · OVERVIEW
            </div>
            <div className="space-y-1.5 sm:space-y-2.5 my-auto">
              <div className="font-serif text-xs sm:text-xl text-slate-900">
                {isVi ? "Bản đồ hệ thống" : "System map"}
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

        {/* 9. FRONT HARDCOVER (Hinges open around spine on Spread >= 1) */}
        <div
          onClick={() => {
            if (isClosed) onSetSpread(1);
            else onSetSpread(0);
          }}
          className="absolute inset-0 rounded-r-lg rounded-l-xs cursor-pointer shadow-2xl"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "left center",
            transform: `translateZ(${isClosed ? 18 : 2}px) rotateY(${isClosed ? 0 : -170}deg)`,
            transition: "transform 0.92s cubic-bezier(0.22, 1, 0.36, 1)",
            zIndex: isClosed ? 30 : 2,
          }}
        >
          {/* Outer Cloth Front Cover */}
          <div
            className="absolute inset-0 rounded-r-lg rounded-l-xs overflow-hidden shadow-[0_25px_55px_rgba(0,0,0,0.45)]"
            style={{
              backgroundColor: edition.coverBg,
              backfaceVisibility: "hidden",
            }}
          >
            <BookCoverArtwork entry={entry} />
          </div>

          {/* Inner Endpaper Lining (Visible on Left when book is open) */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              onSetSpread(0);
            }}
            className="absolute inset-0 rounded-l-lg rounded-r-xs p-5 sm:p-7 flex flex-col justify-between border-r border-black/15"
            style={{
              backgroundColor: "#e6dfd1",
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div className="font-mono text-[8px] text-slate-500 uppercase tracking-widest">
              EX LIBRIS · HOANGPHUC
            </div>
            <div className="font-serif italic text-xs text-slate-500">
              {project.tagline[locale]}
            </div>
            <div className="font-mono text-[8px] text-slate-400 uppercase">
              ← {isVi ? "Đóng bìa sách" : "Close cover"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
