"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePortfolio } from "@/context/PortfolioContext";
import { CounterBadge } from "@/hooks/useCounter";
import { GraduationCap, Globe, Briefcase, Trophy, Users } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const PILLARS = [
  { label: "Flutter & Dart", logo: "/images/logos/flutter.png" },
  { label: "iOS", logo: "/images/logos/ios.png" },
  { label: "Android", logo: "/images/logos/android.png" },
  { label: "SwiftUI", logo: "/images/logos/swiftui.png" },
  { label: "Node.js & FastAPI", logo: "/images/logos/nodejs.png" },
  { label: "PostgreSQL & PostGIS", logo: "/images/logos/postgresql.png" },
  { label: "AI/ML", logo: "/images/logos/ai-agent-logo.png" },
];

/* ---------- Custom Crisp Brand Emblems for the 3 Floating Cards ---------- */
function UmtBadge() {
  return (
    <span className="shrink-0 inline-flex items-center justify-center px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-white border border-slate-200/90 shadow-2xs text-[9px] sm:text-[11px] font-black text-[#172e6e] tracking-tight leading-none">
      UMT<sup className="text-[#2563EB] text-[8px] sm:text-[9px] ml-0.5 font-extrabold">+</sup>
    </span>
  );
}

function UnEmblemBadge() {
  return (
    <span className="shrink-0 w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center p-1">
      <svg viewBox="0 0 36 36" className="w-full h-full text-[#0284C7]" fill="none" aria-hidden>
        <circle cx="18" cy="17" r="7.5" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="18" cy="17" rx="3.8" ry="7.5" stroke="currentColor" strokeWidth="1.2" />
        <line x1="10.5" y1="17" x2="25.5" y2="17" stroke="currentColor" strokeWidth="1.2" />
        <line x1="18" y1="9.5" x2="18" y2="24.5" stroke="currentColor" strokeWidth="1.2" />
        <path
          d="M11 26.5C7.2 23.8 5.8 18.8 7.2 13.8C8 11 9.8 8.8 12 7.5M25 26.5C28.8 23.8 30.2 18.8 28.8 13.8C28 11 26.2 8.8 24 7.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="2.2 1.6"
        />
        <path d="M14.5 27.5L18 25.5L21.5 27.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function VpbankBadge() {
  return (
    <span className="shrink-0 inline-flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-white border border-slate-200/90 shadow-2xs leading-none">
      <svg viewBox="0 0 20 18" className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" fill="none" aria-hidden>
        <path d="M10 2C8.4 5.2 8.4 8.5 10 11.5C11.6 8.5 11.6 5.2 10 2Z" fill="#E31837" />
        <path d="M3 6.5C4.5 9.8 6.8 11.6 9.8 12C8.2 9 6 7.1 3 6.5Z" fill="#E31837" />
        <path d="M17 6.5C15.5 9.8 13.2 11.6 10.2 12C11.8 9 14 7.1 17 6.5Z" fill="#E31837" />
        <path d="M6.5 13.5C8.5 14.8 11.5 14.8 13.5 13.5" stroke="#008744" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className="text-[9px] sm:text-[11px] font-extrabold text-[#008744] tracking-tight">vpbank</span>
    </span>
  );
}

/* ---------- Floating Glassmorphic Credential Card ---------- */
function CredentialCard({
  className = "",
  tiltClass = "",
  icon,
  iconSolid = true,
  eyebrow,
  title,
  brand,
  singleBar = false,
  cornerSpark = false,
}: {
  className?: string;
  tiltClass?: string;
  icon: React.ReactNode;
  iconSolid?: boolean;
  eyebrow: string;
  title: React.ReactNode;
  brand: React.ReactNode;
  singleBar?: boolean;
  cornerSpark?: boolean;
}) {
  return (
    <div className={`about-float absolute z-20 ${className}`}>
      <div
        className={`rounded-[18px] sm:rounded-[22px] p-2.5 sm:p-4 bg-white/80 dark:bg-[#0b152b]/82 backdrop-blur-xl border border-white/95 dark:border-sky-400/20 shadow-[0_16px_40px_rgba(30,64,175,0.14)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:scale-[1.03] ${tiltClass}`}
      >
        {cornerSpark && (
          <span className="hidden sm:flex absolute top-2.5 right-2.5 w-4 h-4 rounded-md bg-sky-500/10 text-[#0284C7] dark:text-sky-400 items-center justify-center">
            <GraduationCap className="w-2.5 h-2.5" />
          </span>
        )}

        <div className="flex items-center gap-1.5 mb-1 sm:mb-2">
          <span
            className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shrink-0 ${
              iconSolid
                ? "bg-[#0284C7] dark:bg-sky-500 text-white shadow-2xs"
                : "bg-[#2563EB]/12 dark:bg-sky-400/15 text-[#2563EB] dark:text-sky-400"
            }`}
          >
            {icon}
          </span>
          <span className="font-mono text-[7.5px] sm:text-[9.5px] font-bold uppercase tracking-[0.11em] text-[#0284C7] dark:text-sky-400 truncate">
            {eyebrow}
          </span>
        </div>

        <div className="text-[10px] sm:text-[13.5px] xl:text-[14.5px] font-extrabold leading-[1.28] text-[#0A0D14] dark:text-white mb-2 sm:mb-3 tracking-[-0.01em]">
          {title}
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {brand}
          {singleBar ? (
            <div className="flex-1 h-2 sm:h-2.5 rounded-full bg-[#dbeafe]/90 dark:bg-white/10 overflow-hidden p-[1px]">
              <div className="h-full w-[58%] rounded-full bg-gradient-to-r from-[#1e40af] via-[#2563EB] to-[#60a5fa]" />
            </div>
          ) : (
            <div className="flex-1 space-y-1 sm:space-y-1.5">
              <div className="h-1.5 sm:h-2 w-full rounded-full bg-gradient-to-r from-[#2563EB]/85 via-[#60a5fa]/65 to-[#dbeafe]/40 dark:from-sky-400/80 dark:to-white/10" />
              <div className="h-1.5 sm:h-2 w-3/4 rounded-full bg-[#dbeafe]/85 dark:bg-white/10" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function About() {
  const { locale } = usePortfolio();
  const isVi = locale === "vi";
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
      gsap.fromTo(
        ".about-portrait",
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
      gsap.fromTo(
        ".about-float",
        { opacity: 0, scale: 0.92, y: 18 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          delay: 0.2,
          ease: "back.out(1.35)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const metrics = [
    {
      icon: <Users className="w-5 h-5 sm:w-6 sm:h-6" />,
      value: <CounterBadge value={31} />,
      line1: "Public Repos",
      line2: "(GitHub)",
    },
    {
      icon: <Trophy className="w-5 h-5 sm:w-6 sm:h-6" />,
      value: <CounterBadge value={175} suffix="M" />,
      line1: "Maker Award",
      line2: "(UMT)",
    },
    {
      icon: <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />,
      value: "3.23",
      line1: "GPA",
      line2: "(4.0)",
    },
    {
      icon: <Globe className="w-5 h-5 sm:w-6 sm:h-6" />,
      value: "B1 - 5.5",
      line1: "VSTEP",
      line2: isVi ? "(Tiếng Anh)" : "(English)",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full overflow-hidden bg-[#edf4ff] dark:bg-[#050b1a] select-none"
    >
      {/* =====================================================================
          BACKGROUND ARTWORK
          - Desktop: Futuristic Blue Cityscape Waves.png
          - Mobile:  Futuristic Blue Skyline and Light Waves.png
          ===================================================================== */}
      <img
        src="/images/Futuristic Blue Cityscape Waves.png"
        alt=""
        aria-hidden
        className="hidden lg:block absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 dark:brightness-[0.36] dark:saturate-[1.35] dark:contrast-[1.12]"
        loading="lazy"
        decoding="async"
      />
      <img
        src="/images/Futuristic Blue Skyline and Light Waves.png"
        alt=""
        aria-hidden
        className="lg:hidden absolute inset-0 w-full h-full object-cover object-bottom transition-all duration-700 dark:brightness-[0.36] dark:saturate-[1.35] dark:contrast-[1.12]"
        loading="lazy"
        decoding="async"
      />

      {/* Deep atmospheric feather fades so Hero -> About -> Work blend seamlessly */}
      <div
        className="hidden dark:block absolute inset-x-0 top-0 h-36 sm:h-44 pointer-events-none z-[2]"
        style={{ background: "linear-gradient(to bottom, #050b1a 0%, rgba(5,11,26,0.85) 28%, rgba(5,11,26,0.4) 62%, transparent 100%)" }}
      />
      <div
        className="dark:hidden absolute inset-x-0 top-0 h-36 sm:h-44 pointer-events-none z-[2]"
        style={{ background: "linear-gradient(to bottom, #edf4ff 0%, rgba(237,244,255,0.85) 28%, rgba(237,244,255,0.4) 62%, transparent 100%)" }}
      />
      <div
        className="hidden dark:block absolute inset-x-0 bottom-0 h-40 sm:h-52 pointer-events-none z-[5]"
        style={{ background: "linear-gradient(to top, #07080c 0%, rgba(7,8,12,0.88) 28%, rgba(7,8,12,0.42) 64%, transparent 100%)" }}
      />
      <div
        className="dark:hidden absolute inset-x-0 bottom-0 h-40 sm:h-52 pointer-events-none z-[5]"
        style={{ background: "linear-gradient(to top, #f8fafc 0%, rgba(248,250,252,0.88) 28%, rgba(248,250,252,0.42) 64%, transparent 100%)" }}
      />

      {/* Dark mode atmospheric glow & top-bottom blend */}
      <div className="hidden dark:block absolute inset-0 bg-gradient-to-b from-[#050a18]/70 via-[#07122b]/30 to-[#050a18]/80 pointer-events-none" />
      <div className="hidden dark:block absolute inset-0 bg-[radial-gradient(circle_at_64%_42%,rgba(37,99,235,0.32),transparent_55%)] pointer-events-none" />

      {/* =====================================================================
          DOUBLE-EXPOSURE GHOST PORTRAIT (Upper-Right Atmospheric Silhouette)
          - White-Shirt.png in Light Mode, Black-Shirt.png in Dark Mode
          ===================================================================== */}
      <div
        className="hidden lg:block absolute top-[1%] right-[6%] w-[26%] max-w-[380px] h-[58%] pointer-events-none z-[1] opacity-[0.26] dark:opacity-[0.20]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 62% at 50% 36%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.45) 62%, transparent 88%)",
          maskImage:
            "radial-gradient(ellipse 68% 62% at 50% 36%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.45) 62%, transparent 88%)",
        }}
      >
        <img
          src="/images/White-Shirt.png"
          alt=""
          aria-hidden
          className="w-full h-full object-cover object-top grayscale brightness-105 contrast-95 sepia-[0.25] hue-rotate-[185deg] saturate-[2.2] transition-opacity duration-700 opacity-100 dark:opacity-0"
          loading="lazy"
        />
        <img
          src="/images/Black-Shirt.png"
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover object-top grayscale brightness-125 contrast-95 sepia-[0.3] hue-rotate-[185deg] saturate-[2.5] transition-opacity duration-700 opacity-0 dark:opacity-100"
          loading="lazy"
        />
      </div>

      {/* =====================================================================
          MAIN CONTAINER
          ===================================================================== */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 pt-20 pb-12 lg:pt-24 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* =================================================================
              LEFT COLUMN: Manifesto Typography & 7 Core Expertise Pillars
              ================================================================= */}
          <div className="lg:col-span-5 relative z-20 lg:py-6">
            {/* Eyebrow Capsule + Decorative Line */}
            <div className="about-reveal flex items-center gap-3.5 mb-5 sm:mb-6">
              <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/80 backdrop-blur-md border border-white dark:border-sky-400/25 shadow-[0_4px_16px_rgba(37,99,235,0.08)] font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.15em] uppercase text-slate-600 dark:text-sky-300">
                <span className="w-2 h-2 rounded-full bg-[#2563EB] dark:bg-sky-400 shadow-[0_0_6px_#2563EB]" />
                {isVi ? "TUYÊN NGÔN NGƯỜI KIẾN TẠO" : "THE BUILDER MANIFESTO"}
              </span>
              <span className="hidden sm:block w-24 md:w-32 h-px bg-slate-300/90 dark:bg-slate-700" />
            </div>

            {/* 2-Line Display Heading matching reference 100% */}
            <h2 className="about-reveal tracking-[-0.035em] leading-[1.03] text-[clamp(2.55rem,6.5vw,4.55rem)] mb-5 sm:mb-6">
              <span className="block text-[#0c1838] dark:text-white">
                <span className="font-extrabold">The </span>
                <span className="font-black">Mindset</span>
              </span>
              <span className="block font-black">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ea5ff] via-[#2678e6] to-[#1b57d0] dark:from-[#60a5fa] dark:via-[#38bdf8] dark:to-[#3b82f6]">
                  of a Builder
                </span>
                <span className="text-[#0c1838] dark:text-white">.</span>
              </span>
            </h2>

            {/* Narrative Paragraph */}
            <p className="about-reveal text-[14px] sm:text-[15px] leading-[1.72] text-slate-600 dark:text-slate-300 max-w-[500px] mb-7 sm:mb-8 font-normal">
              {isVi
                ? "Tôi là kỹ sư phần mềm với niềm đam mê phát triển ứng dụng di động và phần mềm tích hợp AI. Qua các dự án học thuật và cá nhân, tôi đã khám phá Flutter, phát triển Android native, SwiftUI, backend API, cơ sở dữ liệu và học máy để xây dựng trải nghiệm phần mềm trọn vẹn — từ giao diện người dùng đến hệ thống vận hành phía sau."
                : "I'm a software engineer with a strong interest in mobile application development and AI-powered software. Through academic and personal projects, I have explored Flutter, native Android development, SwiftUI, backend APIs, databases, and machine learning to build complete software experiences, from application interfaces to the systems that support them."}
            </p>

            {/* CORE EXPERTISE PILLARS Header */}
            <div className="about-reveal flex items-center gap-2.5 mb-3.5">
              <span className="w-[3px] h-3.5 rounded-full bg-[#2563EB] dark:bg-sky-400" />
              <span className="font-mono text-[10.5px] sm:text-[11px] font-bold tracking-[0.17em] uppercase text-slate-600 dark:text-slate-300">
                {isVi ? "TRỤ CỘT CHUYÊN MÔN CỐT LÕI" : "CORE EXPERTISE PILLARS"}
              </span>
            </div>

            {/* 7 Tech Pills with Square Logos Rounded Slightly */}
            <div className="about-reveal flex flex-wrap gap-2 sm:gap-2.5 max-w-[530px]">
              {PILLARS.map((p) => (
                <span
                  key={p.label}
                  className="group inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-2xl bg-white/88 dark:bg-slate-900/75 backdrop-blur-md border border-white dark:border-white/12 shadow-[0_4px_14px_rgba(15,23,42,0.05)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.4)] text-[12px] sm:text-[13px] font-semibold text-slate-700 dark:text-slate-100 hover:-translate-y-0.5 hover:border-[#2563EB]/35 dark:hover:border-sky-400/40 hover:shadow-[0_8px_20px_rgba(37,99,235,0.14)] transition-all duration-250"
                >
                  <span className="w-5 h-5 sm:w-[22px] sm:h-[22px] rounded-[6px] bg-white overflow-hidden shrink-0 shadow-2xs ring-1 ring-slate-900/6 flex items-center justify-center">
                    <img
                      src={p.logo}
                      alt={p.label}
                      className="w-full h-full object-cover rounded-[6px]"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span>{p.label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* =================================================================
              RIGHT COLUMN (DESKTOP): Portrait, Halo, Wave Laser & 3 Cards
              ================================================================= */}
          <div className="hidden lg:block lg:col-span-7 relative h-[640px] xl:h-[680px]">
            {/* Translucent Blue Circular Halo behind Character */}
            <div className="absolute left-[47%] top-[23%] -translate-x-1/2 w-[380px] xl:w-[420px] aspect-square rounded-full bg-gradient-to-b from-[#93c5fd]/45 via-[#bae6fd]/30 to-transparent dark:from-[#2563EB]/30 dark:via-sky-500/15 dark:to-transparent pointer-events-none" />
            <div className="absolute left-[47%] top-[19%] -translate-x-1/2 w-[450px] xl:w-[490px] aspect-square rounded-full border border-white/75 dark:border-sky-400/20 pointer-events-none" />

            {/* Main Cutout Portrait: White-Shirt (Light) / Black-Shirt (Dark), cleanly masked along the diagonal wave */}
            <div
              className="about-portrait absolute left-[47%] -translate-x-1/2 top-[1%] w-[360px] xl:w-[395px] h-[630px] xl:h-[675px] z-10 pointer-events-none"
              style={{
                WebkitMaskImage:
                  "linear-gradient(166deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 79%, rgba(0,0,0,0) 85%)",
                maskImage:
                  "linear-gradient(166deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 79%, rgba(0,0,0,0) 85%)",
              }}
            >
              <img
                src="/images/White-Shirt.png"
                alt="Lê Công Hoàng Phúc"
                className="absolute inset-0 w-full h-full object-contain object-top drop-shadow-[0_18px_38px_rgba(15,23,42,0.16)] transition-opacity duration-700 ease-in-out opacity-100 dark:opacity-0"
                loading="lazy"
                decoding="async"
              />
              <img
                src="/images/Black-Shirt.png"
                alt="Lê Công Hoàng Phúc"
                className="absolute inset-0 w-full h-full object-contain object-top drop-shadow-[0_20px_44px_rgba(0,0,0,0.65)] transition-opacity duration-700 ease-in-out opacity-0 dark:opacity-100"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Diagonal Glowing Blue/White Wave Laser Streak sweeping across waist */}
            <svg
              viewBox="0 0 700 220"
              className="absolute left-[6%] bottom-[3%] w-[92%] h-[195px] z-15 pointer-events-none overflow-visible"
              fill="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="waveLaserDesktop" x1="60" y1="195" x2="660" y2="30" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                  <stop offset="28%" stopColor="#38BDF8" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
                  <stop offset="75%" stopColor="#2563EB" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                </linearGradient>
                <filter id="laserGlow" x="-20%" y="-40%" width="140%" height="180%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path
                d="M 40 205 Q 340 135 680 32"
                stroke="url(#waveLaserDesktop)"
                strokeWidth="3.2"
                strokeLinecap="round"
                filter="url(#laserGlow)"
              />
            </svg>

            {/* CARD 1: Top-Left Tilted (-7deg) — UMT Software Engineering */}
            <CredentialCard
              className="left-[-2%] xl:left-[0%] top-[14%] w-[240px] xl:w-[258px]"
              tiltClass="-rotate-[7deg]"
              icon={<GraduationCap className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
              eyebrow={isVi ? "HỌC THUẬT • DANH DỰ" : "ACADEMIA • HONORS"}
              title={
                isVi
                  ? "Kỹ thuật Phần mềm UMT - Học bổng Maker 175M"
                  : "UMT Software Engineering - 175M Maker Scholarship"
              }
              brand={<UmtBadge />}
              singleBar
              cornerSpark
            />

            {/* CARD 2: Lower-Left Tilted (-4deg) — UNJ Indonesia Fellowship */}
            <CredentialCard
              className="left-[-3%] xl:left-[-1%] top-[48%] w-[232px] xl:w-[248px]"
              tiltClass="-rotate-[4deg]"
              icon={<Globe className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
              eyebrow={isVi ? "TRẢI NGHIỆM QUỐC TẾ" : "GLOBAL EXPERIENCE"}
              title={
                isVi
                  ? "UNJ Indonesia Fellowship - Industrial Immersion"
                  : "UNJ Indonesia Fellowship - Industrial Immersion"
              }
              brand={<UnEmblemBadge />}
            />

            {/* CARD 3: Right Upright — VPBank Technology Hackathon 2025 */}
            <CredentialCard
              className="right-[-1%] xl:right-[1%] top-[44%] w-[242px] xl:w-[262px]"
              tiltClass="rotate-[1deg]"
              icon={<Briefcase className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
              eyebrow={isVi ? "ĐẤU TRƯỜNG CÔNG NGHỆ" : "COMPETITIVE ARENAS"}
              title={
                isVi ? (
                  <>
                    VPBank Technology
                    <br />
                    Hackathon 2025
                    <br />
                    Thí sinh (AWS Cloud)
                  </>
                ) : (
                  <>
                    VPBank Technology
                    <br />
                    Hackathon 2025
                    <br />
                    Participant (AWS Cloud)
                  </>
                )
              }
              brand={<VpbankBadge />}
            />
          </div>

          {/* =================================================================
              MOBILE / TABLET PORTRAIT STAGE (< lg)
              - Uses White-Shirt (light) & Black-Shirt (dark)
              - Ghost double-exposure + 3 floating cards framed cleanly without covering face
              ================================================================= */}
          <div className="lg:hidden relative h-[495px] sm:h-[570px] -mx-3 sm:mx-0 mt-2">
            {/* Ghost double-exposure silhouette on mobile (upper-right) */}
            <div
              className="absolute top-0 right-1 w-[46%] max-w-[210px] h-[56%] pointer-events-none opacity-[0.22] dark:opacity-[0.18]"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 60% at 50% 36%, rgba(0,0,0,1) 25%, transparent 86%)",
                maskImage:
                  "radial-gradient(ellipse 68% 60% at 50% 36%, rgba(0,0,0,1) 25%, transparent 86%)",
              }}
            >
              <img
                src="/images/White-Shirt.png"
                alt=""
                aria-hidden
                className="w-full h-full object-cover object-top grayscale sepia-[0.25] hue-rotate-[185deg] saturate-[2] dark:hidden"
                loading="lazy"
              />
              <img
                src="/images/Black-Shirt.png"
                alt=""
                aria-hidden
                className="w-full h-full object-cover object-top grayscale brightness-125 sepia-[0.3] hue-rotate-[185deg] saturate-[2.4] hidden dark:block"
                loading="lazy"
              />
            </div>

            {/* Translucent Circular Halo */}
            <div className="absolute left-1/2 top-[15%] -translate-x-1/2 w-[260px] sm:w-[340px] aspect-square rounded-full bg-gradient-to-b from-[#93c5fd]/45 via-[#bae6fd]/25 to-transparent dark:from-[#2563EB]/30 dark:to-transparent border border-white/60 dark:border-sky-400/20 pointer-events-none" />

            {/* Main Mobile Cutout Portrait */}
            <div
              className="about-portrait absolute left-1/2 -translate-x-1/2 top-0 w-[245px] sm:w-[310px] h-[465px] sm:h-[550px] z-10 pointer-events-none"
              style={{
                WebkitMaskImage:
                  "linear-gradient(168deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 87%)",
                maskImage:
                  "linear-gradient(168deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 87%)",
              }}
            >
              <img
                src="/images/White-Shirt.png"
                alt="Lê Công Hoàng Phúc"
                className="absolute inset-0 w-full h-full object-contain object-top drop-shadow-[0_14px_28px_rgba(15,23,42,0.16)] transition-opacity duration-700 opacity-100 dark:opacity-0"
                loading="lazy"
                decoding="async"
              />
              <img
                src="/images/Black-Shirt.png"
                alt="Lê Công Hoàng Phúc"
                className="absolute inset-0 w-full h-full object-contain object-top drop-shadow-[0_16px_34px_rgba(0,0,0,0.65)] transition-opacity duration-700 opacity-0 dark:opacity-100"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Mobile Diagonal Laser Wave */}
            <svg
              viewBox="0 0 400 120"
              className="absolute inset-x-0 bottom-[6%] w-full h-[105px] z-15 pointer-events-none"
              fill="none"
              aria-hidden
            >
              <path
                d="M 10 110 Q 200 72 390 20"
                stroke="#60A5FA"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.85"
              />
            </svg>

            {/* Mobile Floating Cards positioned around shoulders/arms well below chin so face stays 100% clear */}
            <CredentialCard
              className="left-1 sm:left-6 top-[33%] w-[148px] sm:w-[215px]"
              tiltClass="-rotate-[5deg]"
              icon={<GraduationCap className="w-2.5 h-2.5" />}
              eyebrow="ACADEMIA"
              title="UMT Software Eng. - 175M Maker"
              brand={<UmtBadge />}
              singleBar
            />

            <CredentialCard
              className="left-1.5 sm:left-8 bottom-[7%] w-[148px] sm:w-[215px]"
              tiltClass="-rotate-[3deg]"
              icon={<Globe className="w-2.5 h-2.5" />}
              eyebrow="GLOBAL EXP."
              title="UNJ Indonesia Fellowship"
              brand={<UnEmblemBadge />}
            />

            <CredentialCard
              className="right-1 sm:right-6 top-[49%] w-[150px] sm:w-[220px]"
              tiltClass="rotate-[2deg]"
              icon={<Briefcase className="w-2.5 h-2.5" />}
              eyebrow="HACKATHON"
              title="VPBank Tech Hackathon 2025"
              brand={<VpbankBadge />}
            />
          </div>
        </div>

        {/* ===================================================================
            BOTTOM FLOATING METRICS DOCK (4 Columns, Centered Capsule)
            =================================================================== */}
        <div className="about-reveal relative z-30 max-w-[880px] mx-auto -mt-8 sm:-mt-10 lg:-mt-14">
          <div className="grid grid-cols-2 sm:grid-cols-4 rounded-[24px] sm:rounded-[28px] bg-white/92 dark:bg-[#0b1428]/90 backdrop-blur-2xl border border-white dark:border-sky-400/18 shadow-[0_20px_50px_rgba(30,64,175,0.12)] dark:shadow-[0_22px_55px_rgba(0,0,0,0.65)] px-2 sm:px-4 py-3.5 sm:py-5">
            {metrics.map((m, i) => (
              <div
                key={m.line1}
                className={`flex items-center justify-center sm:justify-start gap-3 sm:gap-3.5 px-3 sm:px-6 py-2 sm:py-1 ${
                  i % 2 === 1 ? "border-l" : ""
                } ${i >= 2 ? "border-t sm:border-t-0" : ""} ${
                  i === 2 ? "sm:border-l" : ""
                } border-slate-200/90 dark:border-white/10`}
              >
                <span className="text-[#0284C7] dark:text-sky-400 shrink-0">{m.icon}</span>
                <div>
                  <div className="text-xl sm:text-[26px] font-black tracking-tight leading-none text-[#0A0D14] dark:text-white">
                    {m.value}
                  </div>
                  <div className="text-[11px] sm:text-[12px] text-slate-500 dark:text-slate-400 mt-1 leading-[1.25] font-medium">
                    {m.line1}
                    <br />
                    {m.line2}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
