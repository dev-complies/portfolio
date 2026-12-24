"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolioData, TechIconItem } from "@/data/portfolio";

function Tech3DIcon({ iconKey }: { iconKey: TechIconItem["iconKey"] }) {
  switch (iconKey) {
    case "html":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="html-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF6B3D" />
              <stop offset="100%" stopColor="#D93814" />
            </linearGradient>
          </defs>
          <path d="M22 22H98L90 96L60 106L30 96L22 22Z" fill="#9A250A" />
          <path d="M22 16H98L90 90L60 100L30 90L22 16Z" fill="url(#html-g)" stroke="white" strokeOpacity="0.3" strokeWidth="2" />
          <text x="60" y="66" textAnchor="middle" fill="white" fontSize="28" fontWeight="800" fontFamily="system-ui, sans-serif">5</text>
        </svg>
      );

    case "css":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="css-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <path d="M22 22H98L90 96L60 106L30 96L22 22Z" fill="#1E3A8A" />
          <path d="M22 16H98L90 90L60 100L30 90L22 16Z" fill="url(#css-g)" stroke="white" strokeOpacity="0.3" strokeWidth="2" />
          <text x="60" y="66" textAnchor="middle" fill="white" fontSize="28" fontWeight="800" fontFamily="system-ui, sans-serif">3</text>
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="ts-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5299E5" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          {/* 3D extruded base */}
          <rect x="18" y="24" width="84" height="84" rx="18" fill="#174287" />
          <rect x="18" y="16" width="84" height="84" rx="18" fill="url(#ts-top)" />
          <rect
            x="20"
            y="18"
            width="80"
            height="80"
            rx="16"
            fill="none"
            stroke="white"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
          <text
            x="60"
            y="74"
            textAnchor="middle"
            fill="white"
            fontSize="36"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="py-blue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5A9FD4" />
              <stop offset="100%" stopColor="#306998" />
            </linearGradient>
            <linearGradient id="py-yellow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE873" />
              <stop offset="100%" stopColor="#FFD43B" />
            </linearGradient>
          </defs>
          {/* 3D shadow */}
          <g transform="translate(0, 6)" opacity="0.25">
            <rect x="20" y="20" width="80" height="80" rx="22" fill="#1E3A5F" />
          </g>
          {/* Blue top snake */}
          <path
            d="M59 18C41 18 42 26 42 26V36H60V40H34C34 40 20 38 20 56C20 74 32 73 32 73H39V63C39 63 38 51 50 51H70C70 51 80 51 80 41V27C80 27 81 18 59 18ZM48 25C50.5 25 52.5 27 52.5 29.5C52.5 32 50.5 34 48 34C45.5 34 43.5 32 43.5 29.5C43.5 27 45.5 25 48 25Z"
            fill="url(#py-blue)"
          />
          {/* Yellow bottom snake */}
          <path
            d="M61 102C79 102 78 94 78 94V84H60V80H86C86 80 100 82 100 64C100 46 88 47 88 47H81V57C81 57 82 69 70 69H50C50 69 40 69 40 79V93C40 93 39 102 61 102ZM72 95C69.5 95 67.5 93 67.5 90.5C67.5 88 69.5 86 72 86C74.5 86 76.5 88 76.5 90.5C76.5 93 74.5 95 72 95Z"
            fill="url(#py-yellow)"
          />
        </svg>
      );

    case "streamlit":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="st-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF6B6B" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>
          {/* 3D extruded tile */}
          <rect x="18" y="24" width="84" height="84" rx="22" fill="#881337" />
          <rect
            x="18"
            y="16"
            width="84"
            height="84"
            rx="22"
            fill="url(#st-bg)"
            stroke="white"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
          {/* Streamlit crown mark */}
          <path d="M60 36L74 60H46L60 36Z" fill="white" />
          <path d="M32 46L49 60L38 74L32 46Z" fill="#FFE4E6" />
          <path d="M88 46L71 60L82 74L88 46Z" fill="#FFE4E6" />
          <path d="M38 74L46 60H74L82 74H38Z" fill="white" fillOpacity="0.92" />
        </svg>
      );

    case "numpy":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="np-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6CE5E8" />
              <stop offset="100%" stopColor="#4DABCF" />
            </linearGradient>
            <linearGradient id="np-right" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4D77CF" />
              <stop offset="100%" stopColor="#2B4C9B" />
            </linearGradient>
          </defs>
          {/* 3D shadow */}
          <polygon points="60,22 96,42 96,82 60,102 24,82 24,42" fill="#0F172A" opacity="0.25" />
          {/* Top face */}
          <polygon points="60,16 96,36 60,56 24,36" fill="url(#np-top)" />
          {/* Left face */}
          <polygon points="24,36 60,56 60,96 24,76" fill="#4DABCF" />
          {/* Right face */}
          <polygon points="96,36 60,56 60,96 96,76" fill="url(#np-right)" />
          {/* Subtle grid lines on top face */}
          <line x1="42" y1="26" x2="78" y2="46" stroke="white" strokeOpacity="0.4" strokeWidth="2" />
          <line x1="78" y1="26" x2="42" y2="46" stroke="white" strokeOpacity="0.4" strokeWidth="2" />
          {/* Stylized N on left face */}
          <path
            d="M34 68V52L50 72V56"
            fill="none"
            stroke="white"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle cube bevel on right face */}
          <line x1="78" y1="46" x2="78" y2="86" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="react-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          {/* 3D shadow layer */}
          <g transform="translate(0, 6)" opacity="0.28">
            <circle cx="60" cy="60" r="10" fill="#0369A1" />
            <ellipse cx="60" cy="60" rx="44" ry="17" fill="none" stroke="#0369A1" strokeWidth="6" />
            <ellipse cx="60" cy="60" rx="44" ry="17" transform="rotate(60 60 60)" fill="none" stroke="#0369A1" strokeWidth="6" />
            <ellipse cx="60" cy="60" rx="44" ry="17" transform="rotate(120 60 60)" fill="none" stroke="#0369A1" strokeWidth="6" />
          </g>
          <circle cx="60" cy="56" r="10" fill="url(#react-g)" />
          <ellipse cx="60" cy="56" rx="44" ry="17" fill="none" stroke="url(#react-g)" strokeWidth="6" />
          <ellipse cx="60" cy="56" rx="44" ry="17" transform="rotate(60 60 56)" fill="none" stroke="url(#react-g)" strokeWidth="6" />
          <ellipse cx="60" cy="56" rx="44" ry="17" transform="rotate(120 60 56)" fill="none" stroke="url(#react-g)" strokeWidth="6" />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="next-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3F3F46" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="64" r="44" fill="#000000" opacity="0.65" />
          <circle cx="60" cy="56" r="44" fill="url(#next-g)" stroke="white" strokeOpacity="0.3" strokeWidth="2.5" />
          <path
            d="M44 76V38L80 84"
            fill="none"
            stroke="white"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="76" y1="38" x2="76" y2="62" stroke="white" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="node-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <polygon points="60,18 98,39 98,83 60,104 22,83 22,39" fill="#14532D" />
          <polygon points="60,12 98,33 98,77 60,98 22,77 22,33" fill="url(#node-g)" stroke="white" strokeOpacity="0.35" strokeWidth="2" />
          <text
            x="60"
            y="64"
            textAnchor="middle"
            fill="white"
            fontSize="24"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="tw-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <g transform="translate(0, 6)" opacity="0.3">
            <path d="M60 32C44 32 34 40 30 56C36 48 43 45 51 47C56 48 59 52 63 56C69 62 76 68 90 68C106 68 116 60 120 44C114 52 107 55 99 53C94 52 91 48 87 44C81 38 74 32 60 32Z" transform="translate(-15,0) scale(0.95)" fill="#0369A1" />
          </g>
          <path
            d="M36 48C40 34 49 28 62 28C75 28 80 37 86 42C90 45 94 46 100 42C96 56 87 62 74 62C61 62 56 53 50 48C46 45 42 44 36 48ZM20 72C24 58 33 52 46 52C59 52 64 61 70 66C74 69 78 70 84 66C80 80 71 86 58 86C45 86 40 77 34 72C30 69 26 68 20 72Z"
            fill="url(#tw-g)"
          />
        </svg>
      );

    case "figma":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          {/* 3D offset backing */}
          <g transform="translate(0, 6)" opacity="0.22">
            <rect x="34" y="16" width="52" height="88" rx="22" fill="#1c1d20" />
          </g>
          <path d="M46 16H60V44H46C38.3 44 32 37.7 32 30C32 22.3 38.3 16 46 16Z" fill="#F24E1E" />
          <path d="M60 16H74C81.7 16 88 22.3 88 30C88 37.7 81.7 44 74 44H60V16Z" fill="#FF7262" />
          <path d="M46 44H60V72H46C38.3 72 32 65.7 32 58C32 50.3 38.3 44 46 44Z" fill="#A259FF" />
          <circle cx="74" cy="58" r="14" fill="#1ABCFE" />
          <path d="M46 72H60V86C60 93.7 53.7 100 46 100C38.3 100 32 93.7 32 86C32 78.3 38.3 72 46 72Z" fill="#0ACF83" />
        </svg>
      );

    case "gsap":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="gsap-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A3E635" />
              <stop offset="100%" stopColor="#4D7C0F" />
            </linearGradient>
          </defs>
          <rect x="18" y="24" width="84" height="84" rx="22" fill="#365314" />
          <rect x="18" y="16" width="84" height="84" rx="22" fill="url(#gsap-g)" stroke="white" strokeOpacity="0.35" strokeWidth="2" />
          <text
            x="60"
            y="67"
            textAnchor="middle"
            fill="#142304"
            fontSize="24"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            GSAP
          </text>
        </svg>
      );

    case "photoshop":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="ps-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#002B4D" />
              <stop offset="100%" stopColor="#001224" />
            </linearGradient>
          </defs>
          <rect x="18" y="24" width="84" height="84" rx="20" fill="#000B16" />
          <rect x="18" y="16" width="84" height="84" rx="20" fill="url(#ps-g)" stroke="#31A8FF" strokeWidth="2.5" />
          <text x="60" y="72" textAnchor="middle" fill="#31A8FF" fontSize="36" fontWeight="700" fontFamily="system-ui, sans-serif">Ps</text>
        </svg>
      );

    case "firefly":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="ff-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF4D00" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect x="18" y="24" width="84" height="84" rx="22" fill="#3B0764" />
          <rect x="18" y="16" width="84" height="84" rx="22" fill="url(#ff-g)" stroke="white" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M60 34L65 51L82 56L65 61L60 78L55 61L38 56L55 51L60 34Z" fill="white" />
          <circle cx="79" cy="39" r="4" fill="white" opacity="0.9" />
        </svg>
      );

    case "leetcode":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="lc-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2D2D2D" />
              <stop offset="100%" stopColor="#141414" />
            </linearGradient>
          </defs>
          <rect x="18" y="24" width="84" height="84" rx="22" fill="#0A0A0A" />
          <rect x="18" y="16" width="84" height="84" rx="22" fill="url(#lc-g)" stroke="#FFA116" strokeOpacity="0.45" strokeWidth="2" />
          <path d="M68 35L45 58L68 81" fill="none" stroke="#FFA116" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="56" y1="64" x2="80" y2="64" stroke="#B3B3B3" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case "antigravity":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="ag-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#455CE9" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <rect x="18" y="24" width="84" height="84" rx="22" fill="#1E1B4B" />
          <rect x="18" y="16" width="84" height="84" rx="22" fill="url(#ag-g)" stroke="white" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M60 32L84 78H70L60 58L50 78H36L60 32Z" fill="white" />
          <circle cx="60" cy="76" r="5" fill="#93C5FD" />
        </svg>
      );

    case "claude":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="cl-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F29B7B" />
              <stop offset="100%" stopColor="#C96442" />
            </linearGradient>
          </defs>
          <rect x="18" y="24" width="84" height="84" rx="22" fill="#7C2D12" />
          <rect x="18" y="16" width="84" height="84" rx="22" fill="url(#cl-g)" stroke="white" strokeOpacity="0.35" strokeWidth="2" />
          <g stroke="white" strokeWidth="5.5" strokeLinecap="round">
            <line x1="60" y1="32" x2="60" y2="84" />
            <line x1="34" y1="58" x2="86" y2="58" />
            <line x1="42" y1="40" x2="78" y2="76" />
            <line x1="78" y1="40" x2="42" y2="76" />
          </g>
        </svg>
      );

    case "codex":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="cx-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          <rect x="18" y="24" width="84" height="84" rx="22" fill="#064E3B" />
          <rect x="18" y="16" width="84" height="84" rx="22" fill="url(#cx-g)" stroke="white" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M48 44L34 58L48 72" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M72 44L86 58L72 72" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="64" y1="40" x2="56" y2="76" stroke="white" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );

    case "docker":
      return (
        <svg viewBox="0 0 120 120" className="h-14 w-14 sm:h-[74px] sm:w-[74px]">
          <defs>
            <linearGradient id="doc-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          {/* 3D container blocks */}
          <g fill="#1E40AF" transform="translate(0,5)">
            <rect x="30" y="48" width="12" height="12" rx="2" />
            <rect x="45" y="48" width="12" height="12" rx="2" />
            <rect x="60" y="48" width="12" height="12" rx="2" />
            <rect x="45" y="33" width="12" height="12" rx="2" />
            <rect x="60" y="33" width="12" height="12" rx="2" />
          </g>
          <g fill="url(#doc-g)">
            <rect x="30" y="44" width="12" height="12" rx="2" />
            <rect x="45" y="44" width="12" height="12" rx="2" />
            <rect x="60" y="44" width="12" height="12" rx="2" />
            <rect x="45" y="29" width="12" height="12" rx="2" />
            <rect x="60" y="29" width="12" height="12" rx="2" />
            <path d="M20 62H98C96 80 80 94 56 94C34 94 22 80 20 62Z" />
          </g>
        </svg>
      );
  }
}

function TechTile({ item }: { item: TechIconItem }) {
  return (
    <div className="group relative flex shrink-0 flex-col items-center justify-center px-1 py-2 [perspective:900px]">
      <div className="transition-all duration-500 ease-out drop-shadow-[0_12px_12px_rgba(0,0,0,0.14)] group-hover:scale-110 group-hover:[transform:rotateX(12deg)_rotateY(-12deg)_translateY(-6px)] group-hover:drop-shadow-[0_18px_16px_rgba(0,0,0,0.2)]">
        <Tech3DIcon iconKey={item.iconKey} />
      </div>
      <p className="mt-1.5 text-[11px] font-medium tracking-tight text-[#1c1d20] opacity-75 transition-opacity duration-300 group-hover:opacity-100 sm:text-xs">
        {item.name}
      </p>
    </div>
  );
}

export default function SlidingImages() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const circleHeight = useTransform(scrollYProgress, [0, 0.9], [50, 0]);
  const allTech = [...portfolioData.techRow1, ...portfolioData.techRow2];

  return (
    <section
      ref={containerRef}
      className="relative z-10 flex flex-col overflow-hidden bg-white pt-12 pb-20 sm:pt-16 sm:pb-24"
    >
      {/* Continuous Infinite Left-Flowing Marquee */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max flex-nowrap items-center"
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 flex-nowrap items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
            >
              {allTech.map((item) => (
                <TechTile key={`${copy}-${item.name}`} item={item} />
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Signature Curved Transition Dome into Footer */}
      <motion.div
        style={{ height: circleHeight }}
        className="relative mt-10 w-full"
      >
        <div className="absolute -left-[10%] z-10 h-[1550%] w-[120%] rounded-b-[50%] bg-white shadow-[0px_60px_50px_rgba(0,0,0,0.748)]" />
      </motion.div>
    </section>
  );
}
