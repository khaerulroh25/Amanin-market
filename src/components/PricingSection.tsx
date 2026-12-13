"use client";

import React from "react";

const WHATSAPP_NUMBER = "6285814064274";
const REGISTER_URL = "https://system.kitapantau.com/register";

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
        <div className="text-center max-w-2xl mx-auto mb-12">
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
        <div className="max-w-[960px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Card 1: Non-Bundling */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_10px_35px_rgba(15,23,42,0.05)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[10.5px] font-bold uppercase tracking-wider">
                  Fleksibel • Tanpa Minimum
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
                Non-Bundling
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Cocok untuk toko HP, agen, &amp; bisnis yang ingin bayar sesuai pemakaian.
              </p>

              {/* Price */}
              <div className="mt-6 pb-6 border-b border-slate-200/80">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0c1e35]">
                    Rp12.000
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-500">
                    / device / bulan
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Mulai dari 1 perangkat — tanpa minimum pembelian
                </p>
              </div>

              {/* Feature List */}
              <ul className="mt-6 space-y-3.5 text-xs sm:text-sm text-slate-700">
                {[
                  "Pembayaran berdasarkan jumlah perangkat yang digunakan",
                  "Fleksibel menambah atau mengurangi perangkat kapan saja",
                  "Tidak ada minimum pembelian",
                  "Termasuk Lock/Unlock jarak jauh, GPS, & proteksi Anti-Reset",
                  "Monitoring & pengelolaan perangkat terpusat dalam 1 dashboard",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#e0f7f4] text-[#00897b] font-bold flex items-center justify-center shrink-0 text-xs mt-0.5">
                      ✓
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 space-y-2.5">
              <a
                href={REGISTER_URL}
                className="btn-teal w-full text-white font-semibold text-sm px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2"
              >
                <span>Coba Gratis Sekarang</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={nonBundlingWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition"
              >
                <span>Tanya Paket Non-Bundling via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Card 2: Bundling (Highlighted Dark Navy) */}
          <div className="bg-[#07182d] text-white rounded-2xl p-6 sm:p-8 border-2 border-[#00bfa5] shadow-[0_20px_55px_rgba(0,191,165,0.18)] flex flex-col justify-between relative overflow-hidden">
            {/* Ambient glow */}
            <div
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-25 blur-3xl"
              style={{
                background: "radial-gradient(circle, #22ebcb 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
                <span className="inline-block px-3 py-1 rounded-full bg-[#00bfa5] text-[#041527] text-[10.5px] font-extrabold uppercase tracking-wider">
                  Hemat 17% • Paling Populer
                </span>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[#22ebcb] text-[10.5px] font-semibold">
                  Min. 50 Device
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                Bundling
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Lebih hemat untuk koperasi, leasing, distributor, &amp; bisnis multi-cabang.
              </p>

              {/* Price */}
              <div className="mt-6 pb-6 border-b border-white/10">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs sm:text-sm text-slate-400 line-through">
                    Rp12.000
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                    Hemat Rp2.000/device
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#22ebcb]">
                    Rp10.000
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-300">
                    / device / bulan
                  </span>
                </div>
                <p className="text-xs text-slate-300/90 mt-2">
                  Minimal pembelian 50 device (mulai <strong className="text-white">Rp500.000/bulan</strong>)
                </p>
              </div>

              {/* Feature List */}
              <ul className="mt-6 space-y-3.5 text-xs sm:text-sm text-slate-200">
                {[
                  "Minimal pembelian 50 device dengan harga lebih hemat",
                  "Kapasitas perangkat dapat digunakan secara bertahap",
                  "Biaya berlangganan tetap sesuai jumlah device yang dibeli, meskipun belum seluruhnya digunakan",
                  "Termasuk seluruh fitur MDM, Kiosk Mode, & Audit Log",
                  "Prioritas bantuan onboarding & konfigurasi multi-cabang",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#00bfa5] text-[#041527] font-bold flex items-center justify-center shrink-0 text-xs mt-0.5">
                      ✓
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-8 pt-4 space-y-2.5">
              <a
                href={bundlingWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-teal w-full text-white font-semibold text-sm px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2"
              >
                <span>Pilih Paket Bundling via WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={REGISTER_URL}
                className="w-full px-5 py-2.5 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] text-slate-200 font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition"
              >
                <span>Atau Coba Gratis 7 Hari Dulu</span>
              </a>
            </div>
          </div>
        </div>

        {/* Free Trial Strip */}
        <div className="max-w-[960px] mx-auto mt-7 rounded-2xl bg-[#eaf6f6] border border-[#bce3e0] px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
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
