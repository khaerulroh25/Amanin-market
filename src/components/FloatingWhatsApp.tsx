"use client";

import React, { useState } from "react";

const WHATSAPP_NUMBER = "6285814064274";

const QUICK_TOPICS = [
  {
    label: "Simulasi Pengunci HP Cicilan / Kredit",
    badge: "Populer",
    text: "Halo Tim Sales KitaPantau, saya tertarik melihat simulasi sistem Pengunci HP Kredit / Cicilan (Anti Factory Reset & Lock Jarak Jauh). Boleh minta info lengkapnya?",
  },
  {
    label: "MDM Operasional Kantor & Multi-Cabang",
    badge: "Enterprise",
    text: "Halo Tim Sales KitaPantau, saya ingin berkonsultasi mengenai manajemen perangkat Android perusahaan (Kiosk Mode / Multi-Cabang) dengan KitaPantau MDM.",
  },
  {
    label: "Tanya Harga & Kuota Perangkat",
    badge: "Harga",
    text: "Halo Tim Sales KitaPantau, boleh minta informasi paket harga berlangganan KitaPantau MDM beserta rincian fitur untuk bisnis saya?",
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
                  alt="KitaPantau Support"
                  className="w-8 h-8 rounded-lg bg-[#061527]/40 p-1 object-contain"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#071a2f]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold leading-tight">
                  Konsultasi Spesialis KitaPantau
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

      {/* Floating Main Button using WhatsApp-Floating.png */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Hubungi Kami - Chat via WhatsApp"
        className="group relative transition-transform duration-300 hover:scale-105 focus:outline-none cursor-pointer"
      >
        <img
          src="/images/WhatsApp-Floating.png"
          alt="Hubungi Kami - Chat via WhatsApp"
          className="w-[185px] sm:w-[220px] h-auto object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
          draggable={false}
        />
      </button>
    </div>
  );
}
