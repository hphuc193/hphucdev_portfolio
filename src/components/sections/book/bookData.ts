import { portfolioData, ProjectItem } from "@/data/portfolioData";

export interface BookEditionStyle {
  volumeRoman: string;
  discipline: { en: string; vi: string };
  paletteLabel: string;
  stageBg: string;
  stageAccentGlow: string;
  isLightBackdrop: boolean;
  coverBg: string;
  spineBg: string;
  foilColor: string;
  foilSecondary: string;
  ribbonColor: string;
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
    stageBg: "#181d2c",
    stageAccentGlow: "rgba(56, 189, 248, 0.22)",
    isLightBackdrop: false,
    coverBg: "#1e325c",
    spineBg: "#142240",
    foilColor: "#f3ede2",
    foilSecondary: "#d49a6a",
    ribbonColor: "#d49a6a",
    bindingDesc: {
      en: "Ultramarine cloth · bone & copper foil",
      vi: "Vải xanh thẫm · ép kim trắng ngà & đồng",
    },
    formatDesc: {
      en: "Capstone Thesis · Flutter + PostGIS",
      vi: "Đồ án Tốt nghiệp · Flutter + PostGIS",
    },
    motifTitle: {
      en: "Stepped floodplains & telemetry contours",
      vi: "Địa tầng ngập lụt & đường đồng mức trạm đo",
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
    stageBg: "#7f2718",
    stageAccentGlow: "rgba(251, 146, 60, 0.24)",
    isLightBackdrop: false,
    coverBg: "#de5a2c",
    spineBg: "#b13f19",
    foilColor: "#fcebd5",
    foilSecondary: "#fbbf24",
    ribbonColor: "#fde68a",
    bindingDesc: {
      en: "Terracotta cloth · warm cream foil",
      vi: "Vải cam đất · ép kim kem ấm",
    },
    formatDesc: {
      en: "Android Kotlin · FastAPI Workers",
      vi: "Android Kotlin · FastAPI Bất đồng bộ",
    },
    motifTitle: {
      en: "Harmonic motion waves & keyframe ripples",
      vi: "Sóng chuyển động & gợn khung hình AI",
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
    stageBg: "#d4dc53",
    stageAccentGlow: "rgba(15, 23, 42, 0.10)",
    isLightBackdrop: true,
    coverBg: "#dde64e",
    spineBg: "#bcc635",
    foilColor: "#141812",
    foilSecondary: "#365314",
    ribbonColor: "#18181b",
    bindingDesc: {
      en: "Citron linen · matte carbon ink foil",
      vi: "Vải vàng chanh · dập chìm mực đen",
    },
    formatDesc: {
      en: "Flutter Provider · PayPal Sandbox",
      vi: "Flutter Provider · Cổng PayPal Sandbox",
    },
    motifTitle: {
      en: "Cinema aperture & live seat vectors",
      vi: "Khẩu độ rạp chiếu & vector ghế ngồi",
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
    stageBg: "#1b339e",
    stageAccentGlow: "rgba(96, 165, 250, 0.28)",
    isLightBackdrop: false,
    coverBg: "#2447c8",
    spineBg: "#18308f",
    foilColor: "#e6f0ff",
    foilSecondary: "#7dd3fc",
    ribbonColor: "#cbd5e1",
    bindingDesc: {
      en: "Cobalt cloth · cool-silver foil",
      vi: "Vải xanh cô-ban · ép kim bạc lạnh",
    },
    formatDesc: {
      en: "SwiftUI iOS · React · .NET API",
      vi: "SwiftUI iOS · React · .NET Core API",
    },
    motifTitle: {
      en: "Suspended planes & synced service orbits",
      vi: "Mặt phẳng lơ lửng & quỹ đạo đồng bộ",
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
    stageBg: "#5d6f79",
    stageAccentGlow: "rgba(248, 113, 113, 0.22)",
    isLightBackdrop: false,
    coverBg: "#e34f3d",
    spineBg: "#b93727",
    foilColor: "#fff4f0",
    foilSecondary: "#1e293b",
    ribbonColor: "#f8fafc",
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
