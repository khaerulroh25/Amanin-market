import React from "react";
import type { BlogPlaceholderVariant } from "@/data/blogPosts";

export function BlogHeroPlaceholder() {
  return (
    <div className="relative w-full max-w-[430px] mx-auto lg:ml-auto lg:mr-0 select-none pointer-events-none">
      {/* Subtle Ambient Glow */}
      <div
        className="absolute -inset-3 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(34, 235, 203, 0.3), rgba(0, 168, 150, 0.12) 60%, transparent 80%)",
        }}
      />

      <svg
        viewBox="0 0 460 250"
        className="relative z-10 w-full h-auto drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="blogHeroScreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f3d4c" />
            <stop offset="100%" stopColor="#071f2e" />
          </linearGradient>
          <linearGradient id="blogHeroPodium" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00bfa5" />
            <stop offset="50%" stopColor="#4df0d4" />
            <stop offset="100%" stopColor="#009688" />
          </linearGradient>
          <linearGradient id="blogHeroShield" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#4df0d4" />
            <stop offset="100%" stopColor="#00a896" />
          </linearGradient>
        </defs>

        {/* Decorative Dots */}
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <circle
              key={`${r}-${c}`}
              cx={54 + c * 14}
              cy={58 + r * 14}
              r="2.2"
              fill="#22ebcb"
              fillOpacity="0.22"
            />
          ))
        )}

        {/* Right Laptop Dashboard Mockup */}
        <g transform="translate(210, 56)">
          <rect
            x="0"
            y="0"
            width="208"
            height="132"
            rx="10"
            fill="#0d2538"
            stroke="#38bdf8"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
          <rect x="8" y="8" width="192" height="114" rx="6" fill="url(#blogHeroScreen)" />
          {/* Bar Chart Placeholder */}
          <rect x="24" y="80" width="16" height="28" rx="3" fill="#00bfa5" fillOpacity="0.55" />
          <rect x="48" y="64" width="16" height="44" rx="3" fill="#22ebcb" fillOpacity="0.72" />
          <rect x="72" y="50" width="16" height="58" rx="3" fill="#4df0d4" />
          <rect x="96" y="34" width="16" height="74" rx="3" fill="#22ebcb" />
          {/* Check Cards Placeholder */}
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(128, ${28 + i * 28})`}>
              <rect x="0" y="0" width="58" height="20" rx="5" fill="#0b3644" stroke="#22ebcb" strokeOpacity="0.25" />
              <circle cx="11" cy="10" r="5" fill="#22ebcb" />
              <path d="M8.8 10.2 L10.4 11.7 L13.4 8.6" stroke="#042422" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <rect x="21" y="7" width="28" height="2.6" rx="1.3" fill="#94a3b8" fillOpacity="0.6" />
              <rect x="21" y="12" width="18" height="2.2" rx="1.1" fill="#64748b" fillOpacity="0.5" />
            </g>
          ))}
          {/* Laptop Base */}
          <path d="M-16 132 H224 L214 142 H-6 Z" fill="#64748b" />
          <rect x="80" y="132" width="48" height="3" rx="1.5" fill="#cbd5e1" fillOpacity="0.6" />
        </g>

        {/* Left Pedestal */}
        <ellipse cx="145" cy="204" rx="82" ry="20" fill="#041824" fillOpacity="0.7" />
        <path d="M72 190 V202 A73 16 0 0 0 218 202 V190 Z" fill="#00897b" />
        <ellipse cx="145" cy="190" rx="73" ry="16" fill="url(#blogHeroPodium)" />

        {/* Tilted Foreground Smartphone with Shield */}
        <g transform="translate(94, 14) rotate(-3)">
          <rect
            x="0"
            y="0"
            width="102"
            height="176"
            rx="16"
            fill="#0b1d2e"
            stroke="#5eead4"
            strokeOpacity="0.55"
            strokeWidth="2.5"
          />
          <rect x="6" y="6" width="90" height="164" rx="12" fill="url(#blogHeroScreen)" />
          <rect x="36" y="10" width="30" height="3.5" rx="1.75" fill="#081523" />
          {/* Ambient Screen Aura */}
          <circle cx="51" cy="88" r="34" fill="#22ebcb" fillOpacity="0.16" />
          {/* Shield Icon */}
          <path
            d="M51 54 L76 64 V84 C76 101 65 115 51 121 C37 115 26 101 26 84 V64 L51 54 Z"
            fill="url(#blogHeroShield)"
            stroke="#ffffff"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <path
            d="M42 87 L48.5 93.5 L61 80"
            stroke="#042422"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>

        {/* Placeholder Hint Tag */}
        <g transform="translate(292, 18)">
          <rect x="0" y="0" width="136" height="22" rx="11" fill="#08283a" fillOpacity="0.85" stroke="#22ebcb" strokeOpacity="0.35" />
          <text x="68" y="14.5" textAnchor="middle" fill="#7eeedd" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
            HERO ILLUSTRATION READY
          </text>
        </g>
      </svg>
    </div>
  );
}

export function BlogArticleThumbPlaceholder({
  variant,
  compact = false,
}: {
  variant: BlogPlaceholderVariant;
  compact?: boolean;
}) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#073a42] via-[#072635] to-[#051829] overflow-hidden flex items-center justify-center select-none">
      {/* Subtle Teal Wave Background */}
      <svg
        viewBox="0 0 320 180"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`glow-${variant}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#22ebcb" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#051829" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="320" height="180" fill="none" />
        <circle cx="160" cy="86" r="88" fill={`url(#glow-${variant})`} />
        <path
          d="M0 138 Q85 102 168 134 T320 120 L320 180 L0 180 Z"
          fill="#00bfa5"
          fillOpacity="0.14"
        />
        <path
          d="M0 156 Q105 124 205 148 T320 142 L320 180 L0 180 Z"
          fill="#22ebcb"
          fillOpacity="0.1"
        />

        {variant === "anti-reset" && (
          <g>
            {/* Phone + Padlock + Reset Block */}
            <g transform="translate(105, 18) rotate(-5)">
              <rect x="0" y="0" width="84" height="146" rx="13" fill="#0c2033" stroke="#5eead4" strokeOpacity="0.55" strokeWidth="2" />
              <rect x="5" y="5" width="74" height="136" rx="10" fill="#07313b" />
              <path d="M42 42 L61 50 V66 C61 80 53 91 42 96 C31 91 23 80 23 66 V50 L42 42 Z" fill="#22ebcb" fillOpacity="0.22" stroke="#4df0d4" strokeWidth="2" />
              <rect x="33" y="64" width="18" height="15" rx="3" fill="#ffffff" />
              <path d="M37 64 V59 A5 5 0 0 1 47 59 V64" fill="none" stroke="#ffffff" strokeWidth="2.5" />
            </g>
            <g transform="translate(192, 92)">
              <circle cx="24" cy="24" r="24" fill="#ef4444" fillOpacity="0.9" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="2" />
              <path d="M31 19 A9 9 0 1 0 32 27" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M27 19 H32 V14" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        )}

        {variant === "comparison" && (
          <g transform="translate(52, 30)">
            {/* Laptop Analytics + Branch Icons */}
            <rect x="0" y="16" width="136" height="88" rx="8" fill="#0c2033" stroke="#5eead4" strokeOpacity="0.5" strokeWidth="2" />
            <rect x="6" y="22" width="124" height="74" rx="5" fill="#07313b" />
            <rect x="18" y="64" width="12" height="22" rx="2.5" fill="#00bfa5" fillOpacity="0.6" />
            <rect x="36" y="52" width="12" height="34" rx="2.5" fill="#22ebcb" fillOpacity="0.8" />
            <rect x="54" y="38" width="12" height="48" rx="2.5" fill="#4df0d4" />
            <rect x="78" y="42" width="38" height="8" rx="4" fill="#22ebcb" fillOpacity="0.25" />
            <rect x="78" y="58" width="38" height="8" rx="4" fill="#22ebcb" fillOpacity="0.25" />
            <rect x="78" y="74" width="28" height="8" rx="4" fill="#22ebcb" fillOpacity="0.25" />
            <path d="M-8 104 H144 L138 112 H-2 Z" fill="#64748b" />
            {/* Connected Store Cards */}
            <path d="M136 58 H164 M164 30 V88 M164 30 H182 M164 88 H182" stroke="#4df0d4" strokeWidth="2" fill="none" />
            <rect x="182" y="14" width="40" height="32" rx="7" fill="#0c2d3e" stroke="#4df0d4" strokeOpacity="0.6" />
            <rect x="182" y="72" width="40" height="32" rx="7" fill="#0c2d3e" stroke="#4df0d4" strokeOpacity="0.6" />
            <path d="M196 30 L200 34 L208 25" stroke="#4df0d4" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <path d="M196 88 L200 92 L208 83" stroke="#4df0d4" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </g>
        )}

        {variant === "remote-lock" && (
          <g transform="translate(115, 22) rotate(-4)">
            <rect x="0" y="0" width="84" height="140" rx="13" fill="#0c2033" stroke="#5eead4" strokeOpacity="0.55" strokeWidth="2" />
            <rect x="5" y="5" width="74" height="130" rx="10" fill="#07313b" />
            <path d="M42 36 L65 46 V68 C65 86 55 100 42 106 C29 100 19 86 19 68 V46 L42 36 Z" fill="#10b981" stroke="#a7f3d0" strokeWidth="1.5" />
            <path d="M33 70 L39.5 76.5 L52 63" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        )}

        {variant === "business-credit" && (
          <g transform="translate(86, 26)">
            {/* Storefront / POS Tablet Illustration */}
            <rect x="16" y="18" width="112" height="82" rx="10" fill="#0c2033" stroke="#5eead4" strokeOpacity="0.55" strokeWidth="2" />
            <rect x="22" y="24" width="100" height="70" rx="6" fill="#07313b" />
            {/* Awning */}
            <path d="M8 22 H136 L142 38 H2 Z" fill="#14b8a6" />
            <path d="M26 22 L22 38 M52 22 L50 38 M78 22 L78 38 M104 22 L106 38 M126 22 L130 38" stroke="#042f2e" strokeWidth="2" strokeOpacity="0.35" />
            <circle cx="72" cy="64" r="16" fill="#22ebcb" />
            <path d="M65 64 L70 69 L80 58" stroke="#042422" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="52" y="100" width="40" height="10" rx="3" fill="#475569" />
            {/* Receipt Card */}
            <rect x="134" y="68" width="34" height="44" rx="5" fill="#e2e8f0" />
            <rect x="140" y="77" width="22" height="3" rx="1.5" fill="#0f766e" />
            <rect x="140" y="84" width="16" height="2.5" rx="1.2" fill="#64748b" />
            <rect x="140" y="90" width="19" height="2.5" rx="1.2" fill="#64748b" />
          </g>
        )}
      </svg>

      {!compact && (
        <span className="pointer-events-none absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/35 border border-white/10 text-[9px] font-semibold uppercase tracking-wider text-teal-100/80">
          Placeholder
        </span>
      )}
    </div>
  );
}

export function BlogBannerMiniPlaceholder() {
  return (
    <svg
      viewBox="0 0 110 72"
      className="w-20 sm:w-24 h-auto shrink-0 select-none pointer-events-none"
      aria-hidden="true"
    >
      <rect x="6" y="10" width="66" height="44" rx="5" fill="#0d2c3f" stroke="#5eead4" strokeOpacity="0.55" strokeWidth="1.8" />
      <rect x="10" y="14" width="58" height="36" rx="3" fill="#093b47" />
      <rect x="18" y="24" width="22" height="4" rx="2" fill="#4df0d4" />
      <rect x="18" y="32" width="38" height="3" rx="1.5" fill="#94a3b8" fillOpacity="0.6" />
      <path d="M0 54 H78 L73 60 H5 Z" fill="#64748b" />

      <rect x="66" y="16" width="34" height="50" rx="6" fill="#0b1f31" stroke="#4df0d4" strokeWidth="1.8" />
      <rect x="69" y="19" width="28" height="44" rx="4" fill="#07313b" />
      <circle cx="83" cy="40" r="9" fill="#22ebcb" />
      <path d="M79 40 L82 43 L88 37" stroke="#042422" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
