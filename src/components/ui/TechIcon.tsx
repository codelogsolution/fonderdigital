"use client";

import type { ReactNode } from "react";

const GLYPHS: Record<string, ReactNode> = {
  react: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <circle cx="12" cy="12" r="2.1" fill="#149eca" />
      <g fill="none" stroke="#149eca" strokeWidth="1.1">
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
        />
      </g>
    </svg>
  ),
  "react-native": (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <circle cx="12" cy="12" r="2.1" fill="#149eca" />
      <g fill="none" stroke="#149eca" strokeWidth="1.05">
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
        />
      </g>
      <rect
        x="9"
        y="9"
        width="6"
        height="6"
        rx="1.4"
        fill="#fff"
        opacity="0.55"
      />
    </svg>
  ),
  "next.js": (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#111827" />
      <path
        d="M15.5 6.5 L15.5 17.5 M8.5 17.5 L8.5 8.5 L13 17.5 L13 14.2"
        stroke="#fff"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#3178c1" />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="8.5"
        fontWeight="800"
        fill="#fff"
      >
        TS
      </text>
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#f7df1e" />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="8.5"
        fontWeight="800"
        fill="#111"
      >
        JS
      </text>
    </svg>
  ),
  "node.js": (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M12 2.5 L20 7 V17 L12 21.5 L4 17 V7 Z" fill="#3c873a" />
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="7"
        fontWeight="800"
        fill="#fff"
      >
        JS
      </text>
    </svg>
  ),
  angular: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path
        d="M12 2 L21 5 V13 C21 17.5 17 21 12 22 C7 21 3 17.5 3 13 V5 Z"
        fill="#dd0031"
      />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="9"
        fontWeight="800"
        fill="#fff"
      >
        A
      </text>
    </svg>
  ),
  flutter: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path
        d="M14.5 3 L21 9.5 L14.5 9.5 L14.5 15 L11 11.5 L14.5 8 L10 8 Z"
        fill="#47c5fb"
      />
      <path d="M8.5 10.5 L11 13 L8.5 15.5 L5 12 Z" fill="#00569d" />
      <path d="M9 16.5 L12 13.5 L15 16.5 L9 22.5 Z" fill="#47c5fb" />
    </svg>
  ),
  aws: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <text
        x="12"
        y="13"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="7.5"
        fontWeight="800"
        fill="#ff9900"
      >
        aws
      </text>
      <path
        d="M4 16.5 C8 19 16 19 20 16.5"
        stroke="#ff9900"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M17 15 L19.5 17 L16.5 18 Z" fill="#ff9900" />
    </svg>
  ),
  azure: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M3.5 14 L8 5 L11 5 L8 10 Z" fill="#0078d4" />
      <path d="M8 14 L11 8.5 L19.5 8.5 L13.5 14 Z" fill="#289ce2" />
      <path d="M5 14 L8 9 L10.5 14 Z" fill="#0078d4" opacity="0.7" />
    </svg>
  ),
  vercel: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <polygon points="12,3.5 21,20 3,20" fill="#111827" />
    </svg>
  ),
  docker: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <g fill="#2496ed">
        <rect x="4" y="9" width="3" height="3" />
        <rect x="8" y="9" width="3" height="3" />
        <rect x="4" y="13" width="3" height="3" />
        <rect x="8" y="13" width="3" height="3" />
        <rect x="12" y="13" width="3" height="3" />
      </g>
      <path
        d="M3 17 C6 18.5 12 18.5 14 15.5 C14 12.5 15.5 11.5 18 10.5 C18.7 12 21 12 22.5 11 V12.5 C21 15.5 15 18 8 17.5 Z"
        fill="#2496ed"
      />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <g fill="none" stroke="#111827" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="6" cy="6.5" r="2.2" />
        <circle cx="6" cy="17.5" r="2.2" />
        <circle cx="18" cy="9" r="2.2" />
        <path d="M6 8.7 V15.3 M18 11.2 C18 14.5 12 13 8 16" />
      </g>
    </svg>
  ),
  figma: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M8 2 H12 A4 4 0 0 1 12 10 H8 Z" fill="#f24e1e" />
      <path d="M12 10 H16 A4 4 0 0 1 16 18 H12 Z" fill="#1abc9c" />
      <path d="M8 10 H12 V18 H8 A4 4 0 0 1 8 10 Z" fill="#ff7262" />
      <circle cx="8" cy="14" r="4" fill="#a259ff" />
      <path d="M12 2 H16 A4 4 0 0 1 16 10 H12 Z" fill="#f24e1e" />
    </svg>
  ),
  stripe: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="13"
        fontWeight="800"
        fill="#635bff"
      >
        S
      </text>
    </svg>
  ),
  swift: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path
        d="M2 11 C6 8 12 8 15 9 C14 12 12 12 10 12 C13 13 17 13 21 11 C19 15 12 16 8 15 C4 14 2 12 2 11 Z"
        fill="#f05138"
      />
    </svg>
  ),
  html5: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M5 3.5 L19 3.5 L18.3 18.5 L12 20.5 L5.7 18.5 Z" fill="#e34f26" />
      <text
        x="12"
        y="14.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="8.5"
        fontWeight="800"
        fill="#fff"
      >
        5
      </text>
    </svg>
  ),
  css3: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M5 3.5 L19 3.5 L18.3 18.5 L12 20.5 L5.7 18.5 Z" fill="#1572b6" />
      <text
        x="12"
        y="14.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="8.5"
        fontWeight="800"
        fill="#fff"
      >
        3
      </text>
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <g fill="none" stroke="#38bdf8" strokeWidth="1.7" strokeLinecap="round">
        <path d="M3.5 9.5 C6 9.5 7.5 6.5 12 6.5 C16.5 6.5 18 9.5 20.5 9.5" />
        <path d="M3.5 14.5 C6 14.5 7.5 17.5 12 17.5 C16.5 17.5 18 14.5 20.5 14.5" />
      </g>
    </svg>
  ),
  redux: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <g fill="none" stroke="#764abc" strokeWidth="1.7">
        <circle cx="12" cy="10.4" r="4.6" />
        <circle cx="9.2" cy="14.4" r="4.6" />
        <circle cx="14.8" cy="14.4" r="4.6" />
      </g>
    </svg>
  ),
  framer: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#0055ff" />
      <text
        x="12"
        y="16.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="11"
        fontWeight="800"
        fill="#fff"
      >
        F
      </text>
    </svg>
  ),
  "nest.js": (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <circle cx="12" cy="12" r="9" fill="#e52d27" />
      <text
        x="12"
        y="16.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="11"
        fontWeight="800"
        fill="#fff"
      >
        N
      </text>
    </svg>
  ),
  express: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#24292e" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="9.5"
        fontWeight="800"
        fill="#4ade80"
      >
        ex
      </text>
    </svg>
  ),
  graphql: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path
        d="M12 3 L19.8 7.4 V16.6 L12 21 L4.2 16.6 V7.4 Z"
        fill="none"
        stroke="#e10098"
        strokeWidth="1.4"
      />
      <path
        d="M12 3 L18 16.5 L6 16.5 Z"
        fill="none"
        stroke="#e10098"
        strokeWidth="0.9"
        opacity="0.55"
      />
      <circle cx="12" cy="3" r="1.4" fill="#e10098" />
      <circle cx="18" cy="16.5" r="1.4" fill="#e10098" />
      <circle cx="6" cy="16.5" r="1.4" fill="#e10098" />
    </svg>
  ),
  php: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#8892bf" />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="7.5"
        fontWeight="800"
        fill="#fff"
      >
        php
      </text>
    </svg>
  ),
  laravel: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M4.5 4.5 L12.5 8 L4.5 11.5 Z" fill="#ff2d20" opacity="0.85" />
      <path
        d="M12.5 8 L19.5 11.3 V17 L21.5 17 V5.5 L15.5 8.5 Z"
        fill="#ff2d20"
        opacity="0.55"
      />
      <path d="M4.5 11.5 L12.5 15 L12.5 21 H4.5 Z" fill="#ff2d20" />
    </svg>
  ),
  django: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="#44b78b" />
      <path
        d="M8.5 7 H12.5 C15 7 16.5 9 16.5 12 C16.5 15 15 17 12.5 17 H8.5 Z M10.8 9.5 H12 C13.4 9.5 14.2 10.6 14.2 12 C14.2 13.4 13.4 14.5 12 14.5 H10.8 Z"
        fill="#092e20"
        fillRule="evenodd"
      />
    </svg>
  ),
  redis: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <g fill="#a41e11">
        <rect x="4" y="14.5" width="16" height="4.5" rx="1.8" />
        <rect x="4" y="9.75" width="16" height="4.5" rx="1.8" opacity="0.8" />
        <rect x="5.5" y="5" width="13" height="4.5" rx="1.8" opacity="0.6" />
      </g>
    </svg>
  ),
  kotlin: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M4.5 4.5 L19.5 12 L4.5 19.5 Z" fill="#7f52ff" />
      <path d="M4.5 4.5 L4.5 19.5 L12 12 Z" fill="#e23184" opacity="0.55" />
    </svg>
  ),
  "jetpack-compose": (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <g>
        <path d="M12 3.5 C15.5 3.5 17.5 5.5 17.5 9 L12 9 Z" fill="#4c8bf7" />
        <path
          d="M20.5 12 C20.5 15.5 18.5 17.5 15 17.5 L15 12 Z"
          fill="#a56bd6"
        />
        <path d="M12 20.5 C8.5 20.5 6.5 18.5 6.5 15 L12 15 Z" fill="#f44336" />
        <path d="M3.5 12 C3.5 8.5 5.5 6.5 9 6.5 L9 12 Z" fill="#f9a825" />
      </g>
    </svg>
  ),
  java: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#f8981d" />
      <text
        x="12"
        y="17"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="11"
        fontWeight="800"
        fill="#fff"
      >
        J
      </text>
      <path
        d="M8.5 6.5 C8 7.5 9 8 8.5 9 M12 6.5 C11.5 7.5 12.5 8 12 9"
        stroke="#fff"
        strokeWidth="1.1"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  ),
  expo: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#111827" />
      <text
        x="12"
        y="16.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="11"
        fontWeight="800"
        fill="#fff"
      >
        e
      </text>
    </svg>
  ),
  android: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M5.5 13.5 A6.5 6.5 0 0 1 18.5 13.5 Z" fill="#3ddc84" />
      <rect x="4" y="13.5" width="16" height="4.5" rx="2" fill="#3ddc84" />
      <path
        d="M7 4.5 L8.8 7.4 M17 4.5 L15.2 7.4"
        stroke="#3ddc84"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="9.5" cy="11.2" r="0.9" fill="#fff" />
      <circle cx="14.5" cy="11.2" r="0.9" fill="#fff" />
    </svg>
  ),
  "android-studio": (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M5.5 13.5 A6.5 6.5 0 0 1 18.5 13.5 Z" fill="#3ddc84" />
      <rect x="4" y="13.5" width="16" height="4.5" rx="2" fill="#3ddc84" />
      <path
        d="M7 4.5 L8.8 7.4 M17 4.5 L15.2 7.4"
        stroke="#3ddc84"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="9.5" cy="11.2" r="0.9" fill="#fff" />
      <circle cx="14.5" cy="11.2" r="0.9" fill="#fff" />
      <path
        d="M17 18.5 L20 21.5 L17.5 21.5 L15 21.5"
        fill="none"
        stroke="#3ddc84"
        strokeWidth="1.1"
      />
    </svg>
  ),
  xcode: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#31b4dc" />
      <path
        d="M7.5 7.5 L16.5 16.5 M16.5 7.5 L7.5 16.5"
        stroke="#fff"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  ),
  mongodb: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path
        d="M12 2.5 C13.2 7 16.5 8.6 16.5 12.5 C16.5 17.5 14.5 20.5 12 21.5 C9.5 20.5 7.5 17.5 7.5 12.5 C7.5 8.6 10.8 7 12 2.5 Z"
        fill="#47a14c"
      />
      <path d="M12 5.5 V19.5" stroke="#1f3f2b" strokeWidth="0.9" />
    </svg>
  ),
  mysql: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#00758a" />
      <text
        x="12"
        y="15.8"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="8.5"
        fontWeight="800"
        fill="#fff"
      >
        My
      </text>
    </svg>
  ),
  postgresql: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#336791" />
      <text
        x="12"
        y="15.8"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="8.5"
        fontWeight="800"
        fill="#fff"
      >
        PG
      </text>
    </svg>
  ),
  elasticsearch: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect
        x="5.5"
        y="5.5"
        width="13"
        height="13"
        rx="2"
        transform="rotate(45 12 12)"
        fill="#002d5d"
      />
      <text
        x="12"
        y="15.3"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="7.5"
        fontWeight="800"
        fill="#f9b122"
      >
        es
      </text>
    </svg>
  ),
  supabase: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path
        d="M6.5 4.5 H17.5 L13.5 11 L17.5 19.5 H6.5 L10.5 11 Z"
        fill="#3ecf8e"
      />
    </svg>
  ),
  firebase: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path
        d="M12 2.5 C13.2 5.5 16.8 7.3 16.8 11.5 C16.8 15.8 14.4 18.8 12 21.5 C9.6 18.8 7.2 15.8 7.2 11.5 C7.2 7.3 10.8 5.5 12 2.5 Z"
        fill="#fca231"
      />
      <path
        d="M12 7 C12.8 8.8 14.5 9.8 14.5 12.3 C14.5 14.5 13.4 15.8 12 17 C10.6 15.8 9.5 14.5 9.5 12.3 C9.5 9.8 11.2 8.8 12 7 Z"
        fill="#ff6d04"
      />
    </svg>
  ),
  sqlite: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <circle cx="12" cy="12" r="9" fill="#003b57" />
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="6.5"
        fontWeight="800"
        fill="#7fb3e6"
      >
        SQL
      </text>
    </svg>
  ),
  room: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <circle cx="12" cy="12" r="9" fill="#3f51b5" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="10"
        fontWeight="800"
        fill="#fff"
      >
        R
      </text>
    </svg>
  ),
  wordpress: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="none"
        stroke="#21759b"
        strokeWidth="1.6"
      />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="8"
        fontWeight="800"
        fill="#21759b"
      >
        W
      </text>
    </svg>
  ),
  woocommerce: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M6 8.5 H18 L16.8 20 H7.2 Z" fill="#7f52ff" />
      <path
        d="M9.5 8.5 V7 C9.5 4.8 14.5 4.8 14.5 7 V8.5"
        fill="none"
        stroke="#7f52ff"
        strokeWidth="1.4"
      />
    </svg>
  ),
  sanity: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#ff2e00" />
      <text
        x="12"
        y="16.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="11"
        fontWeight="800"
        fill="#fff"
      >
        S
      </text>
    </svg>
  ),
  digitalocean: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M8 3.5 H16 L20.5 9 L16 14.5 H8 L3.5 9 Z" fill="#ea354a" />
      <path
        d="M10.5 6.5 H13.5 L15.5 9 L13.5 11.5 H10.5 L8.5 9 Z"
        fill="#f4d039"
      />
    </svg>
  ),
  kubernetes: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <circle
        cx="12"
        cy="12"
        r="8.5"
        fill="none"
        stroke="#326ce5"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="3" fill="#326ce5" />
      <g stroke="#326ce5" strokeWidth="1.3" strokeLinecap="round">
        <path d="M12 3.5 V9" />
        <path d="M19.4 7.8 L15 10.4" />
        <path d="M19.4 16.2 L15 13.6" />
        <path d="M12 20.5 V15" />
        <path d="M4.6 16.2 L9 13.6" />
        <path d="M4.6 7.8 L9 10.4" />
      </g>
    </svg>
  ),
  forge: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#32383f" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="9.5"
        fontWeight="800"
        fill="#f5a623"
      >
        F
      </text>
    </svg>
  ),
  "github-actions": (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <g fill="none" stroke="#111827" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="6" cy="6.5" r="2.2" />
        <circle cx="6" cy="17.5" r="2.2" />
        <circle cx="18" cy="9" r="2.2" />
        <path d="M6 8.7 V15.3 M18 11.2 C18 14.5 12 13 8 16" />
      </g>
      <path
        d="M16 15 L14 19 H17 L15 22.5"
        fill="none"
        stroke="#f5a623"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  cloudformation: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#5a31f4" />
      <text
        x="12"
        y="15.8"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="8"
        fontWeight="800"
        fill="#fff"
      >
        CF
      </text>
    </svg>
  ),
  terraform: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <path d="M12 3.5 L19 7.5 L12 11.5 L5 7.5 Z" fill="#7b42bc" />
      <path d="M5 7.5 L12 11.5 L12 20.5 L5 16.5 Z" fill="#5a2ea6" />
      <path d="M19 7.5 L12 11.5 L12 20.5 L19 16.5 Z" fill="#9e6fd8" />
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#3776ab" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="8.5"
        fontWeight="800"
        fill="#ffd343"
      >
        Py
      </text>
    </svg>
  ),
  fastapi: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#0096e2" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="8.5"
        fontWeight="800"
        fill="#fff"
      >
        Fa
      </text>
    </svg>
  ),
  openai: (
    <svg viewBox="0 0 24 24" className="h-6 w-6">
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="none"
        stroke="#10a37f"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="12"
        r="4.5"
        fill="none"
        stroke="#10a37f"
        strokeWidth="1.4"
      />
      <circle cx="12" cy="12" r="1.6" fill="#10a37f" />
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
  apple: "#111827",
  "play store": "#4285f4",
  android: "#3ddc84",
};

/** Multi-token / compound names map onto a single glyph. */
const ALIASES: Record<string, string> = {
  "firebase / supabase": "supabase",
  "supabase / firebase": "supabase",
  "firebase / stripe": "stripe",
  "stripe / razorpay": "stripe",
  "express / fastify": "express",
  "react + next.js": "next.js",
  "next.js + tailwind": "next.js",
  "node.js backend": "node.js",
  "flutter or native": "flutter",
  "ios + android": "android",
  "github ci/cd": "github",
  "github cicd": "github",
  "github actions / forge": "github-actions",
  "postgreSQL + pgvector": "postgresql",
  "postgresql (pgvector)": "postgresql",
  "langchain + langgraph": "langchain",
  "azure openai": "openai",
  "aws / azure": "aws",
  "aws or azure": "aws",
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

export function TechIcon({
  name,
  size = "md",
}: {
  name: string;
  size?: "sm" | "md" | "lg";
}) {
  const key = normalize(name);
  const cls =
    size === "sm"
      ? "h-7 w-7 rounded-lg"
      : size === "lg"
        ? "h-11 w-11 rounded-2xl text-sm"
        : "h-9 w-9 rounded-xl";

  // 1) exact normalized hit, 2) raw lowercase, 3) alias, 4) first token
  const raw = name.toLowerCase().trim();
  const aliasKey = key.replace(/\s+/g, " ").trim();
  const resolved =
    key in GLYPHS
      ? key
      : raw in GLYPHS
        ? raw
        : (ALIASES[aliasKey] ?? firstTokenKey(name));

  const glyph = resolved ? GLYPHS[resolved] : undefined;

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

  const color =
    COLORS[key] ??
    COLORS[resolved ?? ""] ??
    COLORS[raw] ??
    COLORS[firstTokenKey(name) ?? ""];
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

/**
 * For compound names ("React + Next.js"), pick the most iconic token so the
 * chip still shows a real brand glyph instead of a fallback initial.
 */
function firstTokenKey(name: string): string | undefined {
  const tokens = name
    .toLowerCase()
    .split(/\s*[\\+/&(]\s*|\s+/)
    .filter(Boolean);
  for (const t of tokens) {
    const n = normalize(t);
    if (n in GLYPHS) return n;
    if (t in GLYPHS) return t;
    if (ALIASES[n]) return ALIASES[n];
  }
  // last resort: whole-string lowercase match
  const raw = name.toLowerCase();
  return raw in GLYPHS ? raw : undefined;
}

export default TechIcon;
