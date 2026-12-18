"use client";

import type { ReactNode } from "react";

/**
 * Cool, recognizable technology glyphs rendered inside a white chip.
 * Used on case-study cards, the Technology page, and case-study detail
 * (Webnyxa-style "what stack this ran on" icon rows).
 *
 * Iconic brands get a real SVG glyph; everything else falls back to a
 * deterministic colored initial-badge so the row always looks designed.
 */

const GLYPHS: Record<string, ReactNode> = {
  "react": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <circle cx="12" cy="12" r="2.1" fill="#149eca" />
      <g fill="none" stroke="#149eca" strokeWidth="1.1">
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),
  "react-native": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <circle cx="12" cy="12" r="2.1" fill="#149eca" />
      <g fill="none" stroke="#149eca" strokeWidth="1.05">
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </g>
      <rect x="9" y="9" width="6" height="6" rx="1.4" fill="#fff" opacity="0.55" />
    </svg>
  ),
  "next.js": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#111827" />
      <path d="M15.5 6.5 L15.5 17.5 M8.5 17.5 L8.5 8.5 L13 17.5 L13 14.2" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "typescript": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#3178c1" />
      <text x="12" y="15.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8.5" fontWeight="800" fill="#fff">TS</text>
    </svg>
  ),
  "javascript": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#f7df1e" />
      <text x="12" y="15.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="8.5" fontWeight="800" fill="#111">JS</text>
    </svg>
  ),
  "node.js": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <path d="M12 2.5 L20 7 V17 L12 21.5 L4 17 V7 Z" fill="#3c873a" />
      <text x="12" y="15" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7" fontWeight="800" fill="#fff">JS</text>
    </svg>
  ),
  "angular": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <path d="M12 2 L21 5 V13 C21 17.5 17 21 12 22 C7 21 3 17.5 3 13 V5 Z" fill="#dd0031" />
      <text x="12" y="15.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="800" fill="#fff">A</text>
    </svg>
  ),
  "flutter": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <path d="M14.5 3 L21 9.5 L14.5 9.5 L14.5 15 L11 11.5 L14.5 8 L10 8 Z" fill="#47c5fb" />
      <path d="M8.5 10.5 L11 13 L8.5 15.5 L5 12 Z" fill="#00569d" />
      <path d="M9 16.5 L12 13.5 L15 16.5 L9 22.5 Z" fill="#47c5fb" />
    </svg>
  ),
  "aws": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <text x="12" y="13" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="7.5" fontWeight="800" fill="#ff9900">aws</text>
      <path d="M4 16.5 C8 19 16 19 20 16.5" stroke="#ff9900" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M17 15 L19.5 17 L16.5 18 Z" fill="#ff9900" />
    </svg>
  ),
  "azure": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <path d="M3.5 14 L8 5 L11 5 L8 10 Z" fill="#0078d4" />
      <path d="M8 14 L11 8.5 L19.5 8.5 L13.5 14 Z" fill="#289ce2" />
      <path d="M5 14 L8 9 L10.5 14 Z" fill="#0078d4" opacity="0.7" />
    </svg>
  ),
  "vercel": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <polygon points="12,3.5 21,20 3,20" fill="#111827" />
    </svg>
  ),
  "docker": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <g fill="#2496ed">
        <rect x="4" y="9" width="3" height="3" />
        <rect x="8" y="9" width="3" height="3" />
        <rect x="4" y="13" width="3" height="3" />
        <rect x="8" y="13" width="3" height="3" />
        <rect x="12" y="13" width="3" height="3" />
      </g>
      <path d="M3 17 C6 18.5 12 18.5 14 15.5 C14 12.5 15.5 11.5 18 10.5 C18.7 12 21 12 22.5 11 V12.5 C21 15.5 15 18 8 17.5 Z" fill="#2496ed" />
    </svg>
  ),
  "github": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <g fill="none" stroke="#111827" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="6" cy="6.5" r="2.2" />
        <circle cx="6" cy="17.5" r="2.2" />
        <circle cx="18" cy="9" r="2.2" />
        <path d="M6 8.7 V15.3 M18 11.2 C18 14.5 12 13 8 16" />
      </g>
    </svg>
  ),
  "figma": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <path d="M8 2 H12 A4 4 0 0 1 12 10 H8 Z" fill="#f24e1e" />
      <path d="M12 10 H16 A4 4 0 0 1 16 18 H12 Z" fill="#1abc9c" />
      <path d="M8 10 H12 V18 H8 A4 4 0 0 1 8 10 Z" fill="#ff7262" />
      <circle cx="8" cy="14" r="4" fill="#a259ff" />
      <path d="M12 2 H16 A4 4 0 0 1 16 10 H12 Z" fill="#f24e1e" />
    </svg>
  ),
  "stripe": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <text x="12" y="16" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="800" fill="#635bff">S</text>
    </svg>
  ),
  "swift": (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <path d="M2 11 C6 8 12 8 15 9 C14 12 12 12 10 12 C13 13 17 13 21 11 C19 15 12 16 8 15 C4 14 2 12 2 11 Z" fill="#f05138" />
    </svg>
  ),
};

const COLORS: Record<string, string> = {
  postgresql: "#4169e1",
  redis: "#a41e11",
  prisma: "#2d3748",
  supabase: "#3ecf8e",
  firebase: "#ffca28",
  kotlin: "#a97bff",
  java: "#f8981d",
  laravel: "#8892bf",
  php: "#8892bf",
  tailwind: "#38bdf8",
  "microsoft foundry": "#0078d4",
  "azure ai foundry": "#0078d4",
  openai: "#10a37f",
  gpt: "#10a37f",
  langchain: "#222222",
  langgraph: "#222222",
  "app store": "#111827",
  "apple": "#111827",
  "play store": "#4285f4",
  "android": "#3ddc84",
};

/** Deterministic hue so an unknown tech still gets a consistent brand-ish color. */
function hashHue(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  return h;
}

function lettersFor(name: string) {
  const clean = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (clean.startsWith("next")) return "N";
  if (clean.startsWith("react")) return "R";
  if (clean.startsWith("app")) return ""; // handled specially
  const words = clean.split(/(\d)/);
  const alpha = words.filter((w) => /[a-z]/.test(w)).join("");
  return alpha.slice(0, 2).toUpperCase();
}

function normalize(name: string) {
  return name.toLowerCase().replace(/\.js$/i, "").trim();
}

export function TechIcon({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  const key = normalize(name);
  const cls = size === "sm" ? "h-7 w-7 rounded-lg" : "h-9 w-9 rounded-xl";
  const glyph = GLYPHS[key] ?? GLYPHS[name.toLowerCase()];

  if (glyph) {
    return (
      <span
        className={`flex items-center justify-center bg-white shadow-sm ring-1 ring-black/5 ${cls}`}
        title={name}
      >
        {glyph}
      </span>
    );
  }

  const color = COLORS[key] ?? COLORS[name.toLowerCase()];
  if (color) {
    return (
      <span
        className={`flex items-center justify-center bg-white text-xs font-extrabold shadow-sm ring-1 ring-black/5 ${cls}`}
        style={{ color }}
        title={name}
      >
        {lettersFor(name)}
      </span>
    );
  }

  const hue = hashHue(name);
  return (
    <span
      className={`flex items-center justify-center bg-white text-xs font-extrabold shadow-sm ring-1 ring-black/5 ${cls}`}
      style={{ color: `hsl(${hue} 70% 42%)` }}
      title={name}
    >
      {lettersFor(name) || "•"}
    </span>
  );
}

export default TechIcon;
