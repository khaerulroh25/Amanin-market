"use client";

import React, { useState } from "react";

const WHATSAPP_NUMBER = "6285814064274";

const QUICK_TOPICS = [
  {
    label: "Simulasi Pengunci HP Cicilan / Kredit",
    badge: "Populer",
    text: "Halo Tim Sales Amanin, saya tertarik melihat simulasi sistem Pengunci HP Kredit / Cicilan (Anti Factory Reset & Lock Jarak Jauh). Boleh minta info lengkapnya?",
  },
  {
    label: "MDM Operasional Kantor & Multi-Cabang",
    badge: "Enterprise",
    text: "Halo Tim Sales Amanin, saya ingin berkonsultasi mengenai manajemen perangkat Android perusahaan (Kiosk Mode / Multi-Cabang) dengan Amanin MDM.",
  },
  {
    label: "Tanya Harga & Kuota Perangkat",
    badge: "Harga",
    text: "Halo Tim Sales Amanin, boleh minta informasi paket harga berlangganan Amanin MDM beserta rincian fitur untuk bisnis saya?",
  },
];

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  const openWa = (message: string) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end select-none">
      {/* Quick Topic Popup Card */}
      {isOpen && (
        <div className="mb-3 w-[310px] sm:w-[340px] rounded-2xl bg-[#071a2f] border border-[#1a3e63] shadow-[0_20px_50px_rgba(0,0,0,0.45)] overflow-hidden text-white animate-fadeIn">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#00a896] to-[#0284c7] px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <img
                  src="/favicon.png"
                  alt="Amanin Support"
                  className="w-8 h-8 rounded-lg bg-[#061527]/40 p-1 object-contain"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#071a2f]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold leading-tight">
                  Konsultasi Spesialis Amanin
                </p>
                <p className="text-[11px] text-emerald-100/90">
                  Online • Balasan cepat via WhatsApp
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs text-white cursor-pointer"
              aria-label="Tutup menu WhatsApp"
            >
              ✕
            </button>
          </div>

          {/* Body: 1-Click Topics */}
          <div className="p-3.5 space-y-2">
            <p className="text-[11px] text-slate-300 px-1 mb-1">
              Pilih topik untuk langsung terhubung tanpa isi form:
            </p>
            {QUICK_TOPICS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => openWa(item.text)}
                className="w-full text-left p-2.5 rounded-xl bg-[#0b233e] hover:bg-[#103052] border border-[#1c4063] hover:border-[#00bfa5] transition flex items-center justify-between gap-2 group cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="inline-block text-[9.5px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#00bfa5]/15 text-[#22ebcb] mb-1">
                    {item.badge}
                  </span>
                  <p className="text-xs font-semibold text-slate-100 group-hover:text-white leading-snug">
                    {item.label}
                  </p>
                </div>
                <span className="text-[#22ebcb] group-hover:translate-x-0.5 transition-transform shrink-0 text-sm">
                  →
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Floating Main Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Chat WhatsApp Tim Sales Amanin"
        className="group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#00bfa5] to-[#009688] hover:from-[#1ad1b8] hover:to-[#00a896] text-white font-bold text-xs sm:text-sm px-4 sm:px-5 py-3 shadow-[0_8px_28px_rgba(0,191,165,0.45)] border border-[#22ebcb]/40 transition-all duration-300 hover:scale-[1.03] cursor-pointer"
      >
        {/* Ping Aura */}
        <span className="pointer-events-none absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-[#061527]" />
        </span>

        {/* WhatsApp SVG Icon */}
        <svg
          className="w-5 h-5 fill-current shrink-0"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.506 0-9.989 4.478-9.99 9.984a9.964 9.964 0 0 0 1.333 4.993L2 22l5.233-1.237a9.994 9.994 0 0 0 4.779 1.217h.004c5.505 0 9.988-4.478 9.989-9.984 0-2.669-1.037-5.176-2.922-7.062A9.935 9.935 0 0 0 12.031 2zm5.829 14.129c-.245.688-1.425 1.318-1.976 1.403-.507.078-1.148.111-1.856-.114-.429-.136-.98-.318-1.685-.622-2.967-1.281-4.904-4.267-5.052-4.464-.148-.197-1.206-1.605-1.206-3.061 0-1.456.763-2.172 1.034-2.468.271-.296.591-.37.788-.37.197 0 .394.002.566.01.182.009.426-.069.665.508.246.592.837 2.047.911 2.195.074.148.123.321.025.518-.098.197-.148.321-.296.494-.148.173-.311.386-.443.518-.148.148-.302.309-.13.605.172.296.766 1.264 1.645 2.047 1.13 1.007 2.083 1.319 2.378 1.467.296.148.468.123.64-.074.172-.197.739-.863.936-1.159.197-.296.394-.247.665-.148.271.098 1.724.813 2.019.961.296.148.493.222.567.345.074.124.074.716-.171 1.404z" />
        </svg>
        <span>Tanya / Coba Demo</span>
      </button>
    </div>
  );
}
