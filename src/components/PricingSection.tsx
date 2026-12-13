"use client";

import React from "react";

const WHATSAPP_NUMBER = "6285814064274";
const REGISTER_URL = "https://system.kitapantau.com/register";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375a9.923 9.923 0 0 0 4.75 1.219h.004c5.512 0 9.965-4.453 9.965-9.969A9.936 9.936 0 0 0 12.031 2Zm5.805 14.172c-.246.688-1.43 1.313-1.977 1.391-.508.074-1.156.105-1.863-.121-.43-.137-.98-.324-1.688-.629-2.969-1.281-4.91-4.281-5.059-4.48-.148-.199-1.207-1.605-1.207-3.063 0-1.457.762-2.172 1.031-2.469.27-.297.59-.371.785-.371.195 0 .395.004.566.012.18.008.426-.07.668.508.246.594.84 2.051.914 2.199.074.148.125.32.023.516-.098.199-.148.32-.297.496-.148.172-.312.387-.445.52-.148.148-.301.309-.129.605.172.297.766 1.266 1.645 2.047 1.129 1.008 2.082 1.32 2.379 1.469.297.148.469.125.641-.074.172-.199.742-.863.941-1.16.195-.297.395-.246.664-.148.273.098 1.727.816 2.023.965.297.148.492.223.566.344.074.125.074.719-.172 1.406Z" />
    </svg>
  );
}

function SinglePhoneIllustration() {
  return (
    <div className="relative w-[108px] h-[112px] sm:w-[122px] sm:h-[126px] shrink-0 select-none pointer-events-none">
      {/* Mint Pastel Decorative Circle */}
      <div className="absolute right-0 bottom-1 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#cff7ee] to-[#e6fbf6]" />
      <div className="absolute -left-2 bottom-4 w-5 h-5 rounded-full bg-[#dff8f2]" />
      <span className="absolute left-2 top-3 w-1.5 h-1.5 rounded-full bg-[#5eead4]" />
      <span className="absolute left-0 top-12 w-1 h-1 rounded-full bg-[#34d399]" />

      {/* Single Tilted 3D Dark Android Smartphone */}
      <svg
        viewBox="0 0 110 135"
        className="relative z-10 w-full h-full drop-shadow-[0_12px_18px_rgba(12,30,53,0.22)]"
        aria-hidden="true"
      >
        <g transform="translate(22, 6) rotate(5)">
          {/* Outer Titanium/Slate Bezel */}
          <rect
            x="0"
            y="0"
            width="68"
            height="118"
            rx="12"
            fill="url(#singlePhoneFrame)"
            stroke="#334155"
            strokeWidth="1.5"
          />
          {/* Inner Screen */}
          <rect x="4" y="4" width="60" height="110" rx="9" fill="url(#singlePhoneScreen)" />
          {/* Top Speaker Notch */}
          <rect x="26" y="7" width="16" height="2.4" rx="1.2" fill="#1e293b" />
          {/* Ambient glow inside screen */}
          <circle cx="34" cy="56" r="22" fill="rgba(34, 235, 203, 0.14)" />
          {/* Android Head + Body Icon */}
          <g transform="translate(17, 36) scale(1.4)" fill="#22ebcb">
            <path d="M17.523 15.3414a.64.64 0 0 1-.6406-.6406.64.64 0 0 1 .6406-.6406.64.64 0 0 1 .6406.6406.64.64 0 0 1-.6406.6406m-11.046 0a.64.64 0 0 1-.6406-.6406.64.64 0 0 1 .6406-.6406.64.64 0 0 1 .6406.6406.64.64 0 0 1-.6406.6406m11.4045-3.9532 1.2782-2.2138a.2667.2667 0 0 0-.0977-.3645.2667.2667 0 0 0-.3645.0977l-1.2943 2.2417A7.826 7.826 0 0 0 12 10.2233a7.826 7.826 0 0 0-5.4035.926L5.3022 8.9076a.2667.2667 0 0 0-.3645-.0977.2667.2667 0 0 0-.0977.3645l1.2782 2.2138C3.8355 12.6337 2.3137 14.9467 2.137 17.648h19.726c-.1767-2.7013-1.6985-5.0143-3.9815-6.2598" />
            <rect x="6" y="18.2" width="12" height="5.5" rx="1.5" />
          </g>
        </g>
        <defs>
          <linearGradient id="singlePhoneFrame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="singlePhoneScreen" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#09383f" />
            <stop offset="50%" stopColor="#06212c" />
            <stop offset="100%" stopColor="#04151e" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function BundlingPhonesIllustration() {
  return (
    <div className="relative w-[132px] h-[116px] sm:w-[156px] sm:h-[128px] shrink-0 select-none pointer-events-none">
      <svg
        viewBox="0 0 175 135"
        className="w-full h-full drop-shadow-[0_10px_24px_rgba(0,229,180,0.28)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="neonRing" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00e5b4" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#22ebcb" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#00e5b4" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="bundlePhoneBg" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor="#0b4649" />
            <stop offset="55%" stopColor="#072834" />
            <stop offset="100%" stopColor="#041822" />
          </linearGradient>
          <radialGradient id="pedestalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22ebcb" stopOpacity="0.42" />
            <stop offset="70%" stopColor="#00bfa5" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#00bfa5" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Glowing Cyan Ellipse Pedestal Ring Underneath Stacked Phones */}
        <ellipse cx="90" cy="106" rx="76" ry="20" fill="url(#pedestalGlow)" />
        <ellipse
          cx="90"
          cy="104"
          rx="68"
          ry="15"
          fill="none"
          stroke="url(#neonRing)"
          strokeWidth="2.4"
        />
        <ellipse
          cx="90"
          cy="104"
          rx="54"
          ry="10"
          fill="none"
          stroke="#22ebcb"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Rear Phone 4 (farthest back right) */}
        <g transform="translate(88, 14) skewY(-4) scale(0.88)">
          <rect x="0" y="0" width="58" height="100" rx="10" fill="#0d2336" stroke="#22ebcb" strokeOpacity="0.55" strokeWidth="1.4" />
          <rect x="4" y="4" width="50" height="92" rx="7" fill="#071a2b" />
        </g>

        {/* Rear Phone 3 */}
        <g transform="translate(72, 11) skewY(-3) scale(0.92)">
          <rect x="0" y="0" width="59" height="102" rx="10" fill="#0f2b42" stroke="#22ebcb" strokeOpacity="0.7" strokeWidth="1.4" />
          <rect x="4" y="4" width="51" height="94" rx="7" fill="#081e31" />
        </g>

        {/* Rear Phone 2 */}
        <g transform="translate(55, 8) skewY(-2) scale(0.96)">
          <rect x="0" y="0" width="60" height="104" rx="10" fill="#13334d" stroke="#22ebcb" strokeOpacity="0.82" strokeWidth="1.5" />
          <rect x="4" y="4" width="52" height="96" rx="7" fill="#092338" />
        </g>

        {/* Front Hero Phone 1 */}
        <g transform="translate(30, 6)">
          <rect
            x="0"
            y="0"
            width="64"
            height="108"
            rx="11"
            fill="#0d283e"
            stroke="#5eead4"
            strokeWidth="1.8"
          />
          <rect x="4" y="4" width="56" height="100" rx="8" fill="url(#bundlePhoneBg)" />
          {/* Notch */}
          <rect x="24" y="6.5" width="16" height="2.4" rx="1.2" fill="#0f172a" />
          {/* Screen center glow */}
          <circle cx="32" cy="52" r="21" fill="rgba(34, 235, 203, 0.18)" />
          {/* Android Head + Body Icon */}
          <g transform="translate(15, 32) scale(1.4)" fill="#22ebcb">
            <path d="M17.523 15.3414a.64.64 0 0 1-.6406-.6406.64.64 0 0 1 .6406-.6406.64.64 0 0 1 .6406.6406.64.64 0 0 1-.6406.6406m-11.046 0a.64.64 0 0 1-.6406-.6406.64.64 0 0 1 .6406-.6406.64.64 0 0 1 .6406.6406.64.64 0 0 1-.6406.6406m11.4045-3.9532 1.2782-2.2138a.2667.2667 0 0 0-.0977-.3645.2667.2667 0 0 0-.3645.0977l-1.2943 2.2417A7.826 7.826 0 0 0 12 10.2233a7.826 7.826 0 0 0-5.4035.926L5.3022 8.9076a.2667.2667 0 0 0-.3645-.0977.2667.2667 0 0 0-.0977.3645l1.2782 2.2138C3.8355 12.6337 2.3137 14.9467 2.137 17.648h19.726c-.1767-2.7013-1.6985-5.0143-3.9815-6.2598" />
            <rect x="6" y="18.2" width="12" height="5.5" rx="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

const NON_BUNDLING_FEATURES = [
  {
    text: "Pembayaran berdasarkan jumlah perangkat yang digunakan",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6v2h3v2H7v-2h3v-2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v10h16V6H4Z" />
      </svg>
    ),
  },
  {
    text: "Fleksibel menambah atau mengurangi perangkat kapan saja",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 3 21 3 21 8" />
        <line x1="4" y1="20" x2="21" y2="3" />
        <polyline points="21 16 21 21 16 21" />
        <line x1="15" y1="15" x2="21" y2="21" />
        <line x1="4" y1="4" x2="9" y2="9" />
      </svg>
    ),
  },
  {
    text: "Tidak ada minimum pembelian",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2ZM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 4H5.21l-.94-2H1Zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2Z" />
      </svg>
    ),
  },
  {
    text: "Termasuk Lock/Unlock jarak jauh, GPS, & proteksi Anti-Reset",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2Zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2Zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2Z" />
      </svg>
    ),
  },
  {
    text: "Monitoring & pengelolaan perangkat terpusat dalam 1 dashboard",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 14h3v6H4v-6Zm6-4h3v10h-3V10Zm6-5h3v15h-3V5Z" />
      </svg>
    ),
  },
];

const BUNDLING_FEATURES = [
  {
    text: "Minimal pembelian 50 device dengan harga lebih hemat",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="m12 2 9 4.5-9 4.5-9-4.5L12 2Zm0 10.5 7.42-3.71L21 9.5l-9 4.5-9-4.5 1.58-.71L12 12.5Zm0 4 7.42-3.71L21 13.5l-9 4.5-9-4.5 1.58-.71L12 16.5Z" />
      </svg>
    ),
  },
  {
    text: "Kapasitas perangkat dapat digunakan secara bertahap",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    text: "Biaya berlangganan tetap sesuai jumlah device yang dibeli, meskipun belum seluruhnya digunakan",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
        <path d="M16 16h5v5" />
      </svg>
    ),
  },
  {
    text: "Termasuk seluruh fitur MDM, Kiosk Mode, & Audit Log",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    text: "Prioritas bantuan onboarding & konfigurasi multi-cabang",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
];

export function PricingSection() {
  const nonBundlingWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo Tim KitaPantau, saya tertarik dengan Paket Non-Bundling (Rp12.000/device/bulan) dan ingin berkonsultasi lebih lanjut."
  )}`;

  const bundlingWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo Tim KitaPantau, saya tertarik dengan Paket Bundling KitaPantau MDM (Rp10.000/device/bulan, minimal 50 device). Mohon info lanjut untuk aktivasi."
  )}`;

  return (
    <section
      id="harga"
      className="bg-white py-16 sm:py-20 px-5 sm:px-8 border-t border-slate-200/70"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
            HARGA &amp; PAKET
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
            Pilihan paket fleksibel sesuai skala bisnis Anda
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
            Dengan KitaPantau, perusahaan dapat melakukan monitoring dan pengelolaan perangkat secara terpusat melalui satu dashboard dengan biaya yang transparan.
          </p>
        </div>

        {/* 2 Main Pricing Cards */}
        <div className="max-w-[1040px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8 items-stretch">
          {/* Card 1: Non-Bundling */}
          <div className="bg-white rounded-[22px] p-6 sm:p-8 border border-slate-200/90 shadow-[0_14px_45px_rgba(15,23,42,0.06)] flex flex-col justify-between relative">
            <div>
              {/* Top Row: Copy/Price on Left + Tilted Phone Mockup on Right */}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d8f3ec] text-[#0b5e54] text-[10.5px] font-extrabold uppercase tracking-wider">
                    <svg className="w-3.5 h-3.5 text-[#059669] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
                    </svg>
                    <span>Fleksibel • Tanpa Minimum</span>
                  </span>

                  <h3 className="text-2xl sm:text-[26px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
                    Non-Bundling
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-500 mt-1.5 leading-relaxed">
                    Cocok untuk toko HP, agen, &amp; bisnis yang ingin bayar sesuai pemakaian.
                  </p>
                </div>

                <SinglePhoneIllustration />
              </div>

              {/* Price */}
              <div className="mt-5 pb-5 border-b border-slate-200/80">
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-[#0c1e35]">
                    Rp12.000
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-500">
                    / device / bulan
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-500 mt-1.5">
                  Mulai dari 1 perangkat — tanpa minimum pembelian
                </p>
              </div>

              {/* Feature List with Checkmark + Feature Icon Box */}
              <ul className="mt-6 space-y-3.5 text-xs sm:text-[13.5px] text-slate-700">
                {NON_BUNDLING_FEATURES.map((item) => (
                  <li key={item.text} className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#dff5f0] text-[#059669] font-bold flex items-center justify-center shrink-0 text-[11px]">
                      ✓
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-[#eaf9f5] text-[#0f766e] flex items-center justify-center shrink-0">
                      {item.icon}
                    </span>
                    <span className="leading-snug font-medium text-slate-700">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 space-y-2.5">
              <a
                href={REGISTER_URL}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#059669] via-[#10b981] to-[#00bfa5] hover:brightness-105 text-white font-bold text-sm shadow-[0_8px_22px_rgba(16,185,129,0.28)] inline-flex items-center justify-center gap-2 transition"
              >
                <span>Coba Gratis Sekarang</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={nonBundlingWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm shadow-2xs inline-flex items-center justify-center gap-2 transition"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#16a34a] shrink-0" />
                <span>Tanya Paket Non-Bundling via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Card 2: Bundling (Highlighted Dark Navy + Floating Popular Badge) */}
          <div className="bg-gradient-to-br from-[#062433] via-[#041b27] to-[#03131d] text-white rounded-[22px] p-6 sm:p-8 border-[1.5px] border-[#00bfa5] shadow-[0_22px_55px_rgba(0,191,165,0.22)] flex flex-col justify-between relative">
            {/* Floating "Paling Populer" Crown Badge on Top Border */}
            <div className="absolute -top-4 right-5 z-20 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#059669] to-[#10b981] border border-[#6ee7b7]/60 shadow-[0_8px_22px_rgba(16,185,129,0.45)] text-white text-xs font-extrabold tracking-wide">
              <svg className="w-4 h-4 text-[#fde047] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M5 16 3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5Zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1Z" />
              </svg>
              <span>Paling Populer</span>
            </div>

            {/* Ambient glow clipped cleanly inside rounded card */}
            <div className="pointer-events-none absolute inset-0 rounded-[22px] overflow-hidden">
              <div
                className="absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-25 blur-3xl"
                style={{
                  background: "radial-gradient(circle, #22ebcb 0%, transparent 70%)",
                }}
              />
            </div>

            <div className="relative z-10">
              {/* Top Row: Badges/Copy on Left + Stacked Phones Illustration on Right */}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#10b981] text-[#022c22] text-[10.5px] font-extrabold uppercase tracking-wider">
                      <svg className="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M21.41 11.58 12.41 2.58A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 .59 1.42l9 9a2 2 0 0 0 2.82 0l7-7a2 2 0 0 0 0-2.84ZM6.5 8A1.5 1.5 0 1 1 8 6.5 1.5 1.5 0 0 1 6.5 8Z" />
                      </svg>
                      <span>Hemat 17%</span>
                    </span>
                    <span className="inline-block px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/20 text-slate-200 text-[10.5px] font-semibold">
                      Min. 50 Device
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-[26px] font-extrabold text-white mt-3.5 tracking-tight">
                    Bundling
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-300 mt-1.5 leading-relaxed">
                    Lebih hemat untuk koperasi, leasing, distributor, &amp; bisnis multi-cabang.
                  </p>
                </div>

                <BundlingPhonesIllustration />
              </div>

              {/* Price */}
              <div className="mt-4 pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="text-xs sm:text-sm text-slate-400 line-through">
                    Rp12.000
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#10b981] text-[#022c22] text-[11px] font-extrabold">
                    Hemat Rp2.000/device
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-[#10f0b4]">
                    Rp10.000
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-300">
                    / device / bulan
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-300/90 mt-1.5">
                  Minimal pembelian 50 device (mulai <strong className="text-white">Rp500.000/bulan</strong>)
                </p>
              </div>

              {/* Feature List with Solid Emerald Checkmark + Dark Teal Icon Box */}
              <ul className="mt-6 space-y-3.5 text-xs sm:text-[13.5px] text-slate-200">
                {BUNDLING_FEATURES.map((item) => (
                  <li key={item.text} className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#10b981] text-[#022c22] font-bold flex items-center justify-center shrink-0 text-[11px]">
                      ✓
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-[#0a3340] border border-[#165363] text-[#22ebcb] flex items-center justify-center shrink-0">
                      {item.icon}
                    </span>
                    <span className="leading-snug text-slate-100">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-8 pt-4 space-y-2.5">
              <a
                href={bundlingWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#0ea885] via-[#10b981] to-[#22c55e] hover:brightness-110 text-white font-bold text-sm shadow-[0_8px_24px_rgba(16,185,129,0.35)] inline-flex items-center justify-center gap-2 transition"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>Pilih Paket Bundling via WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={REGISTER_URL}
                className="w-full py-3 px-5 rounded-xl border border-white/25 bg-white/[0.04] hover:bg-white/[0.1] text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition"
              >
                <svg className="w-4 h-4 text-slate-300 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>Atau Coba Gratis 7 Hari Dulu</span>
              </a>
            </div>
          </div>
        </div>

        {/* Free Trial Strip */}
        <div className="max-w-[1040px] mx-auto mt-7 rounded-2xl bg-[#eaf6f6] border border-[#bce3e0] px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-[#0f535c]">
            <strong className="text-[#0c1e35]">Belum yakin memilih paket?</strong>{" "}
            Coba langsung seluruh fitur KitaPantau gratis selama{" "}
            <strong>7 hari (kuota 2 perangkat)</strong> tanpa kartu kredit.
          </div>
          <a
            href={REGISTER_URL}
            className="px-4 py-2 rounded-lg bg-[#0c1e35] hover:bg-[#163252] text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 shrink-0 transition"
          >
            <span>Mulai Coba Gratis</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
