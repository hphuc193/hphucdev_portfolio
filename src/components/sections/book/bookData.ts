import { portfolioData, ProjectItem } from "@/data/portfolioData";

export interface BookEditionStyle {
  volumeRoman: string;
  discipline: { en: string; vi: string };
  paletteLabel: string;
  stageBgLight: string;
  stageGlowLight: string;
  stageBgDark: string;
  stageGlowDark: string;
  coverBg: string;
  spineBg: string;
  foilColor: string;
  foilSecondary: string;
  ribbonColor: string;
  coverImage?: string;
  bindingDesc: { en: string; vi: string };
  formatDesc: { en: string; vi: string };
  motifTitle: { en: string; vi: string };
  artworkType: "contour-blocks" | "waveform" | "aperture" | "spatial-orbits" | "radiograph";
}

export interface ProjectBookEntry {
  project: ProjectItem;
  edition: BookEditionStyle;
}

const EDITION_STYLES: Record<string, BookEditionStyle> = {
  "flood-early-warning": {
    volumeRoman: "VOLUME I",
    discipline: {
      en: "GEOSPATIAL & REAL-TIME AI",
      vi: "ĐỊA KHÔNG GIAN & AI THỜI GIAN THỰC",
    },
    paletteLabel: "ULTRAMARINE · BONE · COPPER",
    stageBgLight: "#eaf0fb",
    stageGlowLight: "rgba(30, 64, 175, 0.14)",
    stageBgDark: "#121a2d",
    stageGlowDark: "rgba(56, 189, 248, 0.24)",
    coverBg: "#1b305c",
    spineBg: "#122142",
    foilColor: "#f3ede2",
    foilSecondary: "#d49a6a",
    ribbonColor: "#d49a6a",
    coverImage: "/images/projects/flood-warning-nbg.png",
    bindingDesc: {
      en: "Ultramarine cloth · bone & copper foil",
      vi: "Vải xanh thẫm · ép kim trắng ngà & đồng",
    },
    formatDesc: {
      en: "Capstone Thesis · Flutter + PostGIS",
      vi: "Đồ án Tốt nghiệp · Flutter + PostGIS",
    },
    motifTitle: {
      en: "Real-time flood telemetry & AI forecasts",
      vi: "Quan trắc ngập lụt & dự báo AI thời gian thực",
    },
    artworkType: "contour-blocks",
  },
  "ai-video-studio": {
    volumeRoman: "VOLUME II",
    discipline: {
      en: "ANDROID MEDIA3 & AI SYNTHESIS",
      vi: "ANDROID MEDIA3 & TỔNG HỢP VIDEO AI",
    },
    paletteLabel: "BURNT ORANGE · CREAM · BURGUNDY",
    stageBgLight: "#faeee9",
    stageGlowLight: "rgba(222, 90, 44, 0.14)",
    stageBgDark: "#4a170e",
    stageGlowDark: "rgba(251, 146, 60, 0.24)",
    coverBg: "#d8572a",
    spineBg: "#a83c17",
    foilColor: "#fcebd5",
    foilSecondary: "#fbbf24",
    ribbonColor: "#fde68a",
    coverImage: "/images/projects/video-studio-nbg.png",
    bindingDesc: {
      en: "Terracotta cloth · warm cream foil",
      vi: "Vải cam đất · ép kim kem ấm",
    },
    formatDesc: {
      en: "Android Kotlin · FastAPI Workers",
      vi: "Android Kotlin · FastAPI Bất đồng bộ",
    },
    motifTitle: {
      en: "Generative AI video queue & Media3 studio",
      vi: "Hàng đợi sinh video AI & studio Media3",
    },
    artworkType: "waveform",
  },
  "cinema-ticket-tmovie": {
    volumeRoman: "VOLUME III",
    discipline: {
      en: "CROSS-PLATFORM & FINTECH FLOW",
      vi: "DI ĐỘNG ĐA NỀN TẢNG & THANH TOÁN",
    },
    paletteLabel: "CITRON · INK · OFF-WHITE",
    stageBgLight: "#f4f6da",
    stageGlowLight: "rgba(180, 198, 42, 0.22)",
    stageBgDark: "#1d220b",
    stageGlowDark: "rgba(212, 224, 72, 0.20)",
    coverBg: "#dce54d",
    spineBg: "#b8c232",
    foilColor: "#141812",
    foilSecondary: "#365314",
    ribbonColor: "#18181b",
    coverImage: "/images/projects/cinema-ticket-nbg.png",
    bindingDesc: {
      en: "Citron linen · matte carbon ink foil",
      vi: "Vải vàng chanh · dập chìm mực đen",
    },
    formatDesc: {
      en: "Flutter Provider · PayPal Sandbox",
      vi: "Flutter Provider · Cổng PayPal Sandbox",
    },
    motifTitle: {
      en: "Live theater booking & PayPal ticket flow",
      vi: "Đặt ghế rạp phim & thanh toán PayPal",
    },
    artworkType: "aperture",
  },
  "homeservice-platform": {
    volumeRoman: "VOLUME IV",
    discipline: {
      en: "SPATIAL MULTI-PLATFORM SYSTEMS",
      vi: "HỆ THỐNG ĐA NỀN TẢNG IOS · WEB · .NET",
    },
    paletteLabel: "COBALT · SKY · SILVER",
    stageBgLight: "#e8f0fc",
    stageGlowLight: "rgba(37, 99, 235, 0.16)",
    stageBgDark: "#10216b",
    stageGlowDark: "rgba(96, 165, 250, 0.28)",
    coverBg: "#2244c2",
    spineBg: "#162d8a",
    foilColor: "#eef4ff",
    foilSecondary: "#7dd3fc",
    ribbonColor: "#cbd5e1",
    coverImage: "/images/projects/homeservice-nbg.png",
    bindingDesc: {
      en: "Cobalt cloth · cool-silver foil",
      vi: "Vải xanh cô-ban · ép kim bạc lạnh",
    },
    formatDesc: {
      en: "SwiftUI iOS · React · .NET API",
      vi: "SwiftUI iOS · React · .NET Core API",
    },
    motifTitle: {
      en: "SwiftUI booking map & .NET service core",
      vi: "Bản đồ đặt lịch SwiftUI & lõi .NET API",
    },
    artworkType: "spatial-orbits",
  },
  "xray-ai-prediction": {
    volumeRoman: "VOLUME V",
    discipline: {
      en: "COMPUTER VISION & IMAGING",
      vi: "THỊ GIÁC MÁY TÍNH & XỬ LÝ ẢNH",
    },
    paletteLabel: "VERMILION · IVORY · SLATE",
    stageBgLight: "#f1f4f7",
    stageGlowLight: "rgba(227, 79, 61, 0.12)",
    stageBgDark: "#18232b",
    stageGlowDark: "rgba(248, 113, 113, 0.22)",
    coverBg: "#e34f3d",
    spineBg: "#b93727",
    foilColor: "#fff4f0",
    foilSecondary: "#1e293b",
    ribbonColor: "#f8fafc",
    // No -nbg image available for X-Ray AI Prediction -> preserves geometric radiograph cover
    coverImage: undefined,
    bindingDesc: {
      en: "Vermilion cloth · ivory & slate foil",
      vi: "Vải đỏ son · ép kim ngà & xám đá",
    },
    formatDesc: {
      en: "Python CV · Streamlit Research",
      vi: "Python CV · Giao diện Streamlit",
    },
    motifTitle: {
      en: "Diagnostic aperture & concentric scans",
      vi: "Vòng quét đồng tâm & chuẩn hóa X-quang",
    },
    artworkType: "radiograph",
  },
};

export const PROJECT_BOOKS: ProjectBookEntry[] = portfolioData.projects.map((project, idx) => {
  const fallbackKeys = Object.keys(EDITION_STYLES);
  const edition = EDITION_STYLES[project.id] || EDITION_STYLES[fallbackKeys[idx % fallbackKeys.length]];
  return { project, edition };
});
