"use client";

import React, { useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePortfolio } from "@/context/PortfolioContext";
import { Preloader } from "@/components/ui/Preloader";
import { Header } from "@/components/ui/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { CertificatesShowcase } from "@/components/sections/CertificatesShowcase";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { TechStack } from "@/components/sections/TechStack";
import { Experience } from "@/components/sections/Experience";
import { EducationAchievements } from "@/components/sections/EducationAchievements";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { GitHubRadar } from "@/components/sections/GitHubRadar";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/ui/Footer";
import { SectionBridge } from "@/components/ui/SectionBridge";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const { setActiveSection } = usePortfolio();

  // Global Scroll Spy via GSAP ScrollTrigger
  useEffect(() => {
    if (typeof window === "undefined") return;

    const sectionIds = ["hero", "about", "work", "skills", "experience", "capabilities", "certificates", "contact"];
    const triggers: ScrollTrigger[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
        triggers.push(trigger);
      }
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [setActiveSection]);

  return (
    <main className="min-h-screen relative overflow-x-clip bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Preloader with HP Monogram & Core Boot Sequence */}
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      {/* Floating Pill Dock Navigation */}
      <Header />

      {/* 01: Hero Section */}
      <Hero />

      <SectionBridge index="02" labelEn="Builder Manifesto" labelVi="Triết Lý Kiến Tạo" variant="prism" />

      {/* 02: The Mindset of a Builder */}
      <About />

      <SectionBridge index="03" labelEn="Featured Engineering" labelVi="Dự Án Chọn Lọc" variant="prism" />

      {/* 03: Selected Projects Showcase */}
      <SelectedProjects />

      <SectionBridge index="04" labelEn="Technical Matrix" labelVi="Hệ Sinh Thái Kỹ Năng" variant="horizon" />

      {/* 04: Categorized Tech Stack */}
      <TechStack />

      <SectionBridge index="05" labelEn="Career Timeline" labelVi="Kinh Nghiệm & Cột Mốc" variant="horizon" />

      {/* 05: Experience & Milestones Timeline */}
      <Experience />

      <SectionBridge index="06" labelEn="Honors & Badges" labelVi="Danh Hiệu & Thành Tích" variant="prism" />

      {/* 06: Education & Verified Honors */}
      <EducationAchievements />

      <SectionBridge index="07" labelEn="What I Bring" labelVi="Năng Lực Cốt Lõi" variant="horizon" />

      {/* 07: What I Bring */}
      <WhatIDo />

      <SectionBridge index="08" labelEn="Archival Museum" labelVi="Bảo Tàng Chứng Chỉ" variant="prism" />

      {/* 08: Verified Credentials & Certificates Showcase */}
      <CertificatesShowcase />

      <SectionBridge index="09" labelEn="Open Source Radar" labelVi="Hoạt Động GitHub" variant="horizon" />

      {/* 09: Open Source & Live GitHub Telemetry */}
      <GitHubRadar />

      <SectionBridge index="10" labelEn="Let's Connect" labelVi="Kết Nối Hợp Tác" variant="prism" />

      {/* 10: Contact */}
      <Contact />

      {/* 11: Footer with Launch Back to Top & Konami Easter Egg */}
      <Footer />
    </main>
  );
}
