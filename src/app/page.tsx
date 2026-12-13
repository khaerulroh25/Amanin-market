"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { HeroMockup } from "@/components/HeroMockup";
import { DemoModal } from "@/components/DemoModal";
import { IndonesiaMap } from "@/components/IndonesiaMap";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PricingSection } from "@/components/PricingSection";

const WHATSAPP_NUMBER = "6285814064274";
const REGISTER_URL = "https://system.kitapantau.com/register";

const INITIAL_POLICIES = [
  { id: "install", label: "Batasi instalasi aplikasi", enabled: true },
  { id: "reset", label: "Blokir factory reset", enabled: true },
  { id: "mandatory", label: "Wajib gunakan aplikasi", enabled: true },
  { id: "branding", label: "Atur wallpaper & branding", enabled: false },
];

const BRANCH_DATA = [
  { name: "Medan", total: 140, online: 122, offline: 18, highOffline: false },
  { name: "Jakarta", total: 320, online: 298, offline: 22, highOffline: true },
  { name: "Surabaya", total: 180, online: 160, offline: 20, highOffline: true },
  { name: "Balikpapan", total: 155, online: 145, offline: 10, highOffline: false },
  { name: "Makassar", total: 98, online: 89, offline: 9, highOffline: false },
  { name: "Sorong", total: 74, online: 70, offline: 4, highOffline: false },
];

const FAQ_ITEMS = [
  {
    q: "Apa itu KitaPantau MDM?",
    a: "KitaPantau adalah platform Mobile Device Management (MDM) di Indonesia untuk mengelola, memantau, dan mengunci perangkat Android jarak jauh—khususnya untuk pengamanan perangkat cicilan/kredit HP serta inventaris operasional perusahaan dalam satu dashboard.",
  },
  {
    q: "Bagaimana cara kerja pengunci HP kredit / cicilan di KitaPantau?",
    a: "Saat perangkat didaftarkan melalui scan Enrollment QR KitaPantau, sistem memproteksi HP dari factory reset paksa dan memungkinkan admin melakukan kunci layar (lockdown) jarak jauh secara instan apabila pembayaran cicilan menunggak.",
  },
  {
    q: "Jenis perangkat Android apa saja yang didukung?",
    a: "KitaPantau mendukung berbagai merek smartphone dan tablet Android (seperti Samsung, Xiaomi/Redmi, OPPO, Vivo, Realme, Infinix, dan lainnya) mulai dari Android 8.0 ke atas dengan dukungan penuh Android Enterprise.",
  },
  {
    q: "Apakah bisa digunakan untuk operasional banyak cabang?",
    a: "Sangat bisa. KitaPantau dirancang khusus untuk manajemen perangkat multi-cabang di mana Anda dapat mengatur struktur cabang, memantau kuota perangkat tiap lokasi, menerapkan Kiosk Mode, dan membagi hak akses admin per cabang.",
  },
  {
    q: "Bagaimana proses enrollment dan distribusi aplikasi?",
    a: "Proses enrollment sangat cepat hanya dengan memindai (scan) kode Enrollment QR dari dashboard KitaPantau pada perangkat Android. Seluruh kebijakan keamanan dan aplikasi kerja dari Google Play maupun APK akan terpasang secara otomatis.",
  },
  {
    q: "Apakah data perangkat aman dan ada biaya implementasi?",
    a: "Keamanan adalah prioritas utama KitaPantau dengan enkripsi penuh, Role-Based Access Control (RBAC), dan Audit Log real-time. Kami menawarkan skema harga berlangganan yang fleksibel sesuai jumlah perangkat—hubungi Tim Sales kami untuk demo gratis.",
  },
];

export default function KitaPantauLandingPage() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [demoTopic, setDemoTopic] = useState("Jadwalkan Demo KitaPantau");
  const [policies, setPolicies] = useState(INITIAL_POLICIES);
  const [isPolicyHovered, setIsPolicyHovered] = useState(false);
  const [animatingPolicyId, setAnimatingPolicyId] = useState<string | null>("branding");
  const [branchSearch, setBranchSearch] = useState("");
  const [activeBranch, setActiveBranch] = useState<string | null>("Jakarta");
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  // Automatic interactive toggle animation for "Kebijakan Perangkat" card (pauses on hover)
  useEffect(() => {
    if (isPolicyHovered) return;
    const sequence = ["branding", "mandatory", "branding", "install", "install", "mandatory"];
    let step = 0;
    const interval = setInterval(() => {
      const targetId = sequence[step % sequence.length];
      setAnimatingPolicyId(targetId);
      setPolicies((prev) =>
        prev.map((p) => (p.id === targetId ? { ...p, enabled: !p.enabled } : p))
      );
      step++;
    }, 2200);
    return () => clearInterval(interval);
  }, [isPolicyHovered]);

  const openDemoModal = (topic = "Jadwalkan Demo KitaPantau") => {
    setDemoTopic(topic);
    setIsDemoOpen(true);
  };

  const togglePolicy = (id: string) => {
    setAnimatingPolicyId(id);
    setPolicies((prev) =>
      prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p))
    );
  };

  const filteredBranches = BRANCH_DATA.filter((b) =>
    b.name.toLowerCase().includes(branchSearch.toLowerCase())
  );

  const salesWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo Tim Sales KitaPantau, saya tertarik dengan platform Mobile Device Management (MDM) KitaPantau dan ingin berkonsultasi lebih lanjut untuk bisnis saya."
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#061527] text-slate-900">
      {/* ================= HERO & NAVBAR WRAPPER ================= */}
      <div className="bg-hero-gradient text-white relative overflow-hidden">
        {/* Top Ambient Light */}
        <div
          className="pointer-events-none absolute -top-24 right-1/4 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #00bfa5 0%, transparent 70%)",
          }}
        />

        {/* NAVBAR */}
        <header className="relative z-30 max-w-[1240px] mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between">
          <a href="#" aria-label="KitaPantau Beranda">
            <KitaPantauLogo size="md" />
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-200">
            <a href="#fitur" className="hover:text-[#22ebcb] transition">
              Fitur
            </a>
            <a href="#solusi" className="hover:text-[#22ebcb] transition">
              Solusi Industri
            </a>
            <a href="#cara-kerja" className="hover:text-[#22ebcb] transition">
              Cara Kerja
            </a>
            <a href="#keamanan" className="hover:text-[#22ebcb] transition">
              Keamanan
            </a>
            <a href="#harga" className="hover:text-[#22ebcb] transition">
              Harga
            </a>
            <a href="#faq" className="hover:text-[#22ebcb] transition">
              FAQ
            </a>
            <Link href="/panduan" className="hover:text-[#22ebcb] transition">
              Panduan
            </Link>
          </nav>

          <a
            href={REGISTER_URL}
            className="btn-teal text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Coba Gratis</span>
            <span aria-hidden="true">→</span>
          </a>
        </header>

        {/* HERO MAIN CONTENT */}
        <section className="relative z-20 max-w-[1240px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left Column: Hero Copy (Top-aligned flush with the top edge of the desktop frame) */}
            <div className="lg:col-span-5 space-y-5 text-left">
              <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs font-medium text-slate-200 tracking-wide">
                MDM untuk Perangkat Cicilan
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[44px] font-extrabold tracking-tight leading-[1.16]">
                <span className="block text-white">Mobile Device</span>
                <span className="block text-white">Management untuk</span>
                <span className="block text-[#00bfa5]">Kontrol Perangkat</span>
                <span className="block text-[#00bfa5]">Cicilan</span>
              </h1>

              <p className="text-sm sm:text-[15px] text-slate-300/90 leading-relaxed max-w-[460px]">
                Kelola, pantau, dan amankan perangkat Android dalam satu dashboard. Pantau status perangkat, atur kebijakan penggunaan, dan sederhanakan proses enrollment untuk operasional bisnis.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href={REGISTER_URL}
                  className="btn-teal text-white font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2.5 cursor-pointer"
                >
                  <span>Coba Gratis</span>
                  <span aria-hidden="true">→</span>
                </a>

                <a
                  href="#harga"
                  className="btn-secondary-shimmer px-6 py-3 rounded-lg border border-slate-500/60 bg-white/[0.03] hover:bg-white/[0.08] text-white font-semibold text-sm transition"
                >
                  Lihat Harga
                </a>
              </div>
            </div>

            {/* Right Column: Tablet & Phone Mockup */}
            <div className="lg:col-span-7">
              <HeroMockup onOpenDemo={() => openDemoModal("Unduh & Coba Enrollment QR KitaPantau")} />
            </div>
          </div>
        </section>

        {/* BOTTOM 4-PILLAR HIGHLIGHT BAR */}
        <div className="relative z-10 border-t border-white/10 bg-[#051425]/90 backdrop-blur-xs">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-8 sm:py-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 divide-x-0 lg:divide-x divide-white/10">
              {/* Item 1 */}
              <div className="px-4 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#09243e] border border-[#14456b]/60 flex items-center justify-center text-[#00bfa5] mb-3 shadow-inner">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="7" r="3" />
                    <path d="M9 13h6l1.5 4H7.5L9 13z" />
                    <circle cx="5" cy="19" r="2" />
                    <circle cx="19" cy="19" r="2" />
                    <path d="M7 18.5h10" />
                  </svg>
                </div>
                <h3 className="text-sm sm:text-[15px] font-bold text-white">
                  Monitoring Terpusat
                </h3>
                <p className="text-xs text-slate-300/80 mt-1 max-w-[180px] leading-relaxed">
                  Pantau semua perangkat secara real-time
                </p>
              </div>

              {/* Item 2 */}
              <div className="px-4 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#09243e] border border-[#14456b]/60 flex items-center justify-center text-[#00bfa5] mb-3 shadow-inner">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                </div>
                <h3 className="text-sm sm:text-[15px] font-bold text-white">
                  Kontrol Kebijakan
                </h3>
                <p className="text-xs text-slate-300/80 mt-1 max-w-[180px] leading-relaxed">
                  Terapkan kebijakan keamanan dengan mudah
                </p>
              </div>

              {/* Item 3 */}
              <div className="px-4 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#09243e] border border-[#14456b]/60 flex items-center justify-center text-[#00bfa5] mb-3 shadow-inner">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3" />
                  </svg>
                </div>
                <h3 className="text-sm sm:text-[15px] font-bold text-white">
                  Enrollment QR
                </h3>
                <p className="text-xs text-slate-300/80 mt-1 max-w-[180px] leading-relaxed">
                  Provisioning perangkat lebih cepat
                </p>
              </div>

              {/* Item 4 */}
              <div className="px-4 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#09243e] border border-[#14456b]/60 flex items-center justify-center text-[#00bfa5] mb-3 shadow-inner">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="8" y1="13" x2="16" y2="13" />
                    <line x1="8" y1="17" x2="13" y2="17" />
                  </svg>
                </div>
                <h3 className="text-sm sm:text-[15px] font-bold text-white">
                  Audit Log
                </h3>
                <p className="text-xs text-slate-300/80 mt-1 max-w-[180px] leading-relaxed">
                  Catatan aktivitas lengkap dan transparan
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SECTION 1: FITUR UTAMA ================= */}
      <section id="fitur" className="bg-[#f9fbfd] py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-[1140px] mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              FITUR UTAMA
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
              Semua perangkat dalam satu kendali
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
              KitaPantau membantu bisnis mengelola perangkat Android secara aman, efisien, dan terukur untuk kebutuhan operasional, termasuk perangkat cicilan.
            </p>
          </div>

          {/* 3 Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Manajemen Perangkat */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#00a896] text-white flex items-center justify-center shadow-sm mb-5">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="6" y="2" width="12" height="20" rx="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#0c1e35]">
                  Manajemen Perangkat
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 mt-2 leading-relaxed">
                  Lihat semua perangkat, status online/offline, lokasi, dan informasi penting lainnya dalam satu dashboard.
                </p>
              </div>

              {/* Mini UI Preview */}
              <div className="mt-6 bg-[#f8fafc] rounded-xl border border-slate-200/80 divide-y divide-slate-200/60 px-3.5 py-1 text-xs">
                {[
                  { model: "Samsung A24", online: true },
                  { model: "Redmi 12", online: true },
                  { model: "OPPO A78", online: false },
                  { model: "Vivo Y36", online: true },
                ].map((dev) => (
                  <div
                    key={dev.model}
                    className="py-2.5 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5 font-medium text-slate-700">
                      <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="6" y="2" width="12" height="20" rx="2" />
                      </svg>
                      <span>{dev.model}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {dev.online ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 text-[11px]">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          Online
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-red-500 text-[11px]">
                          <span className="w-2 h-2 rounded-full bg-red-500" />
                          Offline
                        </span>
                      )}
                      <span className="text-slate-400 text-xs">›</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Kebijakan Perangkat */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#00a896] text-white flex items-center justify-center shadow-sm mb-5">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#0c1e35]">
                  Kebijakan Perangkat
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 mt-2 leading-relaxed">
                  Atur pembatasan aplikasi, konfigurasi sistem, akses fitur, hingga mode penggunaan sesuai kebutuhan bisnis.
                </p>
              </div>

              {/* Mini UI Preview with Animated Interactive Toggles */}
              <div
                className="mt-6 bg-[#f8fafc] rounded-xl border border-slate-200/80 divide-y divide-slate-200/60 px-3.5 py-1 text-xs"
                onMouseEnter={() => setIsPolicyHovered(true)}
                onMouseLeave={() => setIsPolicyHovered(false)}
              >
                {policies.map((pol) => {
                  const isJustAnimated = animatingPolicyId === pol.id;
                  return (
                    <div
                      key={pol.id}
                      className={`py-2.5 px-1.5 -mx-1.5 rounded-lg flex items-center justify-between gap-2 transition-colors duration-500 ${
                        isJustAnimated ? "bg-[#00a896]/[0.06]" : ""
                      }`}
                    >
                      <span
                        className={`font-medium transition-colors duration-300 ${
                          pol.enabled ? "text-slate-800" : "text-slate-500"
                        }`}
                      >
                        {pol.label}
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={pol.enabled}
                        onClick={() => togglePolicy(pol.id)}
                        className={`relative w-10 h-5 rounded-full p-0.5 cursor-pointer transition-all duration-500 flex items-center shrink-0 ${
                          pol.enabled
                            ? "bg-gradient-to-r from-[#00bfa5] to-[#009688] shadow-[0_0_12px_rgba(0,191,165,0.45)]"
                            : "bg-slate-300 shadow-inner"
                        }`}
                      >
                        {/* Pulse ring when toggle flips */}
                        {isJustAnimated && pol.enabled && (
                          <span className="pointer-events-none absolute inset-0 rounded-full border border-[#00bfa5] animate-ping opacity-40" />
                        )}
                        <span
                          className={`w-4 h-4 rounded-full bg-white shadow-sm flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                            pol.enabled ? "translate-x-5" : "translate-x-0"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                              pol.enabled ? "bg-[#00a896] scale-100" : "bg-slate-300 scale-75"
                            }`}
                          />
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Card 3: Distribusi Aplikasi */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#00a896] text-white flex items-center justify-center shadow-sm mb-5">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="5 3 19 12 5 21 5 3" />
                    <path d="M5 3l10 9-10 9" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#0c1e35]">
                  Distribusi Aplikasi
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 mt-2 leading-relaxed">
                  Distribusikan aplikasi bisnis melalui Google Play atau file APK secara terpusat ke semua perangkat.
                </p>
              </div>

              {/* Mini UI Preview */}
              <div className="mt-6 bg-[#f8fafc] rounded-xl border border-slate-200/80 divide-y divide-slate-200/60 px-3.5 py-1 text-xs">
                {[
                  { name: "Aplikasi Kasir", ver: "v2.1.0", bg: "bg-emerald-500", icon: "⊞" },
                  { name: "Aplikasi Survey", ver: "v1.3.5", bg: "bg-amber-400", icon: "📋" },
                  { name: "Aplikasi Absensi", ver: "v3.0.1", bg: "bg-teal-500", icon: "🕒" },
                  { name: "Aplikasi Internal", ver: "v1.0.0", bg: "bg-indigo-500", icon: "⚙" },
                ].map((app) => (
                  <div
                    key={app.name}
                    className="py-2.5 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-6 h-6 rounded-md ${app.bg} text-white flex items-center justify-center text-[11px] font-bold shadow-2xs`}
                      >
                        {app.icon}
                      </span>
                      <span className="font-semibold text-slate-700">{app.name}</span>
                    </div>
                    <span className="text-slate-400 font-medium text-[11px]">
                      {app.ver}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 1B: SOLUSI INDUSTRI (SEO & B2B USE CASES) ================= */}
      <section id="solusi" className="bg-white py-16 sm:py-20 px-5 sm:px-8 border-t border-slate-200/70">
        <div className="max-w-[1140px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              SOLUSI BISNIS &amp; INDUSTRI
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
              Dirancang untuk keamanan kredit HP &amp; efisiensi perusahaan
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
              Dari toko ritel smartphone hingga korporasi multi-cabang, KitaPantau MDM menyesuaikan proteksi perangkat Android sesuai model bisnis Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                badge: "Kredit & Cicilan HP",
                title: "Aplikasi Pengunci HP Kredit & Toko Gadget",
                desc: "Kunci layar HP otomatis dari jarak jauh saat cicilan menunggak dan blokir factory reset paksa untuk mencegah kredit macet.",
                href: "/solusi/pengunci-hp-kredit-cicilan",
                cta: "Pelajari Solusi Kredit HP",
              },
              {
                badge: "Lembaga Pembiayaan",
                title: "Sistem Lock HP Koperasi, BPR & Leasing",
                desc: "Amankan pembiayaan elektronik & smartphone anggota tanpa kartu kredit dengan sistem pengingat tagihan dan lockdown instan.",
                href: "/solusi/pengunci-hp-kredit-cicilan",
                cta: "Lihat Cara Kerja Lock HP",
              },
              {
                badge: "Operasional Lapangan",
                title: "Kontrol HP Kurir, Logistik & Tim Sales",
                desc: "Pantau status online & lokasi perangkat kerja, batasi instalasi game/sosmed, dan pastikan kuota dipakai khusus aplikasi kerja.",
                href: "/solusi/mdm-android-perusahaan",
                cta: "Pelajari MDM Operasional",
              },
              {
                badge: "Retail & Multi-Cabang",
                title: "Kiosk Mode Kasir POS, F&B & Inventaris Kantor",
                desc: "Kunci tablet atau smartphone hanya pada satu aplikasi (Single/Multi-App Kiosk) dan update APK serentak di ratusan cabang.",
                href: "/solusi/mdm-android-perusahaan",
                cta: "Pelajari Solusi Kiosk Mode",
              },
            ].map((useCase) => (
              <div
                key={useCase.title}
                className="rounded-2xl p-5 bg-[#f9fbfd] hover:bg-white border border-slate-200/90 hover:border-[#00a896]/60 shadow-2xs hover:shadow-[0_10px_30px_rgba(0,168,150,0.08)] transition flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#e0f7f4] text-[#007f72] mb-3">
                    {useCase.badge}
                  </span>
                  <h3 className="text-base font-bold text-[#0c1e35] leading-snug">
                    <Link href={useCase.href} className="hover:text-[#00a896] transition">
                      {useCase.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {useCase.desc}
                  </p>
                </div>

                <Link
                  href={useCase.href}
                  className="mt-5 pt-3 border-t border-slate-200/80 w-full flex items-center justify-between text-xs font-bold text-[#00a896] hover:text-[#007f72] group"
                >
                  <span>{useCase.cta}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: MULTI-CABANG ================= */}
      <section className="bg-[#eaf4f7] py-16 sm:py-20 px-5 sm:px-8 relative overflow-hidden">
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block px-4 py-1 rounded-full bg-white/80 border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              MULTI-CABANG
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] leading-tight tracking-tight">
              Dibuat untuk operasional multi-cabang
            </h2>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Kelola perangkat di berbagai cabang dari satu platform. Atur pengguna, pembagian perangkat, hingga kebijakan yang berbeda untuk setiap cabang dengan mudah.
            </p>

            <ul className="space-y-3 pt-1">
              {[
                "Master cabang & struktur organisasi",
                "Pengelolaan pengguna dengan role & permission",
                "Lihat ringkasan perangkat per cabang",
                "Skalabel untuk ratusan hingga ribuan perangkat",
              ].map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="w-5 h-5 rounded-full bg-[#00a896] text-white flex items-center justify-center shrink-0 text-xs">
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Dotted Indonesia Map with Interactive Location Pins */}
          <div className="lg:col-span-7 relative">
            <IndonesiaMap
              branches={BRANCH_DATA}
              activeBranch={activeBranch}
              onSelectBranch={setActiveBranch}
            />
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: CARA KERJA ================= */}
      <section id="cara-kerja" className="bg-white py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-[1140px] mx-auto">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              CARA KERJA
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
              Mulai menggunakan KitaPantau dalam 3 langkah
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2.5">
              Proses yang sederhana, cepat, dan siap digunakan untuk operasional bisnis Anda.
            </p>
          </div>

          {/* 3 Steps Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="relative flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#00a896] text-white font-bold text-base flex items-center justify-center shrink-0 shadow-sm">
                1
              </div>
              <div className="space-y-2.5 flex-1">
                <h3 className="text-base sm:text-lg font-bold text-[#0c1e35]">
                  Daftarkan perangkat
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                  Gunakan QR enrollment untuk mendaftarkan perangkat dengan cepat dan aman.
                </p>
                <div className="pt-2">
                  <div className="w-12 h-12 rounded-xl bg-[#eef8f7] border border-[#d5eeec] text-[#00a896] flex items-center justify-center">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3" />
                    </svg>
                  </div>
                </div>
              </div>
              {/* Arrow to Step 2 on desktop */}
              <div className="hidden md:flex items-center justify-center text-slate-400 text-xl self-center pl-2">
                →
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#00a896] text-white font-bold text-base flex items-center justify-center shrink-0 shadow-sm">
                2
              </div>
              <div className="space-y-2.5 flex-1">
                <h3 className="text-base sm:text-lg font-bold text-[#0c1e35]">
                  Terapkan kebijakan
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                  Atur kebijakan keamanan, aplikasi yang diizinkan, dan pembatasan fitur.
                </p>
                <div className="pt-2">
                  <div className="w-12 h-12 rounded-xl bg-[#eef8f7] border border-[#d5eeec] text-[#00a896] flex items-center justify-center">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                  </div>
                </div>
              </div>
              {/* Arrow to Step 3 on desktop */}
              <div className="hidden md:flex items-center justify-center text-slate-400 text-xl self-center pl-2">
                →
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#00a896] text-white font-bold text-base flex items-center justify-center shrink-0 shadow-sm">
                3
              </div>
              <div className="space-y-2.5 flex-1">
                <h3 className="text-base sm:text-lg font-bold text-[#0c1e35]">
                  Pantau dari dashboard
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                  Lihat status perangkat secara real-time dan kelola seluruh operasional dengan mudah.
                </p>
                <div className="pt-2">
                  <div className="w-12 h-12 rounded-xl bg-[#eef8f7] border border-[#d5eeec] text-[#00a896] flex items-center justify-center">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="4" y="14" width="4" height="6" rx="1" />
                      <rect x="10" y="10" width="4" height="10" rx="1" />
                      <rect x="16" y="5" width="4" height="15" rx="1" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: KEAMANAN & AUDIT ================= */}
      <section id="keamanan" className="bg-security-gradient text-white py-16 sm:py-20 px-5 sm:px-8 relative overflow-hidden">
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block px-4 py-1 rounded-full bg-white/[0.06] border border-white/15 text-slate-200 text-[11px] font-bold uppercase tracking-wider">
              KEAMANAN &amp; AUDIT
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-white leading-tight tracking-tight">
              Data dan perangkat tetap aman dan terkontrol
            </h2>

            <p className="text-sm sm:text-[15px] text-slate-300/90 leading-relaxed">
              KitaPantau dirancang dengan standar keamanan tinggi untuk melindungi data bisnis Anda. Setiap aktivitas perangkat tercatat dengan lengkap dan transparan.
            </p>

            <ul className="space-y-3 pt-1">
              {[
                "Audit log lengkap dan real-time",
                "Kontrol akses berbasis peran (Role-Based Access)",
                "Kepatuhan keamanan untuk operasional bisnis",
              ].map((item, idx) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-slate-200">
                  <span className="relative w-5 h-5 rounded-full bg-[#00bfa5] text-[#041527] font-bold flex items-center justify-center shrink-0 text-xs shadow-[0_0_12px_rgba(0,191,165,0.55)]">
                    <span
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#22ebcb] animate-ping opacity-30"
                      style={{ animationDuration: "2.8s", animationDelay: `${idx * 0.5}s` }}
                    />
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Glowing Shield + 4 Audit Stack Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            {/* Glowing Animated Shield & Rounded Radar Graphic */}
            <div className="sm:col-span-5 flex items-center justify-center relative py-6">
              {/* Outer Rounded Container */}
              <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-full flex items-center justify-center relative">
                {/* Expanding Sonar Pulse Rings */}
                <div className="pointer-events-none absolute inset-2 rounded-full border border-[#22ebcb]/40 animate-security-ripple" />
                <div className="pointer-events-none absolute inset-2 rounded-full border border-[#00bfa5]/35 animate-security-ripple-delayed" />

                {/* Outer Rotating Dashed Cyber Ring + Orbiting Nodes */}
                <div className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#00bfa5]/30 animate-orbit-cw">
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#22ebcb] shadow-[0_0_12px_#22ebcb]" />
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]" />
                </div>

                {/* Middle Counter-Rotating Ring */}
                <div className="pointer-events-none absolute inset-5 rounded-full border border-[#00bfa5]/25 animate-orbit-ccw">
                  <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#00bfa5] shadow-[0_0_10px_#00bfa5]" />
                </div>

                {/* Inner Glowing Rounded Core Badge */}
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-[#22ebcb]/45 flex items-center justify-center bg-[#00bfa5]/[0.08] shadow-[0_0_65px_rgba(0,191,165,0.34)] relative overflow-hidden">
                  {/* Vertical Cyber Scan Line Inside Rounded Badge */}
                  <div
                    className="pointer-events-none absolute inset-x-0 h-12 animate-security-scan"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 0%, rgba(34, 235, 203, 0.22) 50%, transparent 100%)",
                    }}
                  />

                  {/* Floating Shield with Lock SVG */}
                  <svg
                    className="w-24 h-24 sm:w-28 sm:h-28 animate-shield-float relative z-10"
                    viewBox="0 0 100 115"
                    fill="none"
                  >
                    <path
                      d="M50 6L12 22V53C12 80.5 28.2 103.5 50 110C71.8 103.5 88 80.5 88 53V22L50 6Z"
                      fill="url(#secShieldFill)"
                      stroke="#22ebcb"
                      strokeWidth="4"
                    />
                    {/* Padlock Body */}
                    <rect x="36" y="52" width="28" height="22" rx="4" fill="#ffffff" />
                    {/* Padlock Shackle */}
                    <path
                      d="M42 52V44C42 39.58 45.58 36 50 36C54.42 36 58 39.58 58 44V52"
                      stroke="#ffffff"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    {/* Keyhole */}
                    <circle cx="50" cy="61" r="2.5" fill="#07223b" />
                    <path d="M50 63V68" stroke="#07223b" strokeWidth="2.5" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="secShieldFill" x1="12" y1="6" x2="88" y2="110" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#00bfa5" stopOpacity="0.52" />
                        <stop offset="100%" stopColor="#07223b" stopOpacity="0.92" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>

            {/* 4 Audit Cards with Animated Rounded Icon Badges */}
            <div className="sm:col-span-7 space-y-3">
              {[
                {
                  title: "Pencatatan aktivitas perangkat secara detail",
                  icon: (
                    <svg className="w-5 h-5 text-[#22ebcb] group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="8" y1="13" x2="16" y2="13" />
                      <line x1="8" y1="17" x2="13" y2="17" />
                    </svg>
                  ),
                },
                {
                  title: "Monitoring perubahan kebijakan",
                  icon: (
                    <svg className="w-5 h-5 text-[#22ebcb] group-hover:rotate-45 transition-transform duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                  ),
                },
                {
                  title: "Riwayat instalasi aplikasi",
                  icon: (
                    <svg className="w-5 h-5 text-[#22ebcb] group-hover:translate-x-0.5 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  ),
                },
                {
                  title: "Log login pengguna",
                  icon: (
                    <svg className="w-5 h-5 text-[#22ebcb] group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  ),
                },
              ].map((card, idx) => (
                <div
                  key={card.title}
                  className="group flex items-center gap-3.5 px-4 py-3.5 rounded-xl bg-[#0b2239]/90 border border-[#1c4063] shadow-sm hover:border-[#00bfa5]/60 hover:translate-x-1 transition-all duration-300"
                >
                  <div
                    className="w-9 h-9 rounded-lg bg-[#00bfa5]/10 border border-[#00bfa5]/25 flex items-center justify-center shrink-0 animate-audit-badge"
                    style={{ animationDelay: `${idx * 0.6}s` }}
                  >
                    {card.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-slate-100">
                    {card.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4B: HARGA & PAKET ================= */}
      <PricingSection />

      {/* ================= SECTION 5: FAQ ================= */}
      <section id="faq" className="bg-[#f9fbfd] pt-16 sm:pt-20 pb-16 sm:pb-24 lg:pb-32 px-5 sm:px-8">
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Header */}
          <div className="lg:col-span-5 space-y-3">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] leading-tight tracking-tight">
              Pertanyaan yang sering diajukan
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600">
              Temukan jawaban untuk pertanyaan umum seputar KitaPantau.
            </p>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 space-y-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white rounded-xl border border-slate-200/90 overflow-hidden shadow-2xs transition"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/60 transition"
                  >
                    <span className="text-xs sm:text-sm font-bold text-[#0c1e35]">
                      {item.q}
                    </span>
                    <span className="text-slate-400 text-xs shrink-0">
                      {isOpen ? "⌃" : "⌄"}
                    </span>
                  </button>
                  <div
                    className={`${
                      isOpen ? "block" : "hidden"
                    } px-5 pb-4 pt-0 text-xs sm:text-[13px] text-slate-600 leading-relaxed border-t border-slate-100/80`}
                  >
                    <p className="pt-2.5">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SECTION 6: FOOTER CTA BANNER ================= */}
      <footer className="bg-cta-gradient text-white relative overflow-visible border-t border-white/10">
        {/* Multi-Layered Animated Wave Gradient Overlay (Clipped inside footer bounds) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Back Wave Layer (Slow Drift + Morphing) */}
          <svg
            viewBox="0 0 1440 320"
            className="absolute -bottom-2 -left-[6%] w-[112%] h-full object-cover opacity-25 animate-wave-slow"
            preserveAspectRatio="none"
          >
            <path
              fill="#00bfa5"
              fillOpacity="0.35"
              d="M0,224L80,213.3C160,203,320,181,480,186.7C640,192,800,224,960,218.7C1120,213,1280,171,1360,149.3L1440,128L1440,320L0,320Z"
            >
              <animate
                attributeName="d"
                dur="8s"
                repeatCount="indefinite"
                values="
                  M0,224L80,213.3C160,203,320,181,480,186.7C640,192,800,224,960,218.7C1120,213,1280,171,1360,149.3L1440,128L1440,320L0,320Z;
                  M0,192L80,202.7C160,213,320,235,480,224C640,213,800,171,960,165.3C1120,160,1280,192,1360,208L1440,224L1440,320L0,320Z;
                  M0,224L80,213.3C160,203,320,181,480,186.7C640,192,800,224,960,218.7C1120,213,1280,171,1360,149.3L1440,128L1440,320L0,320Z
                "
              />
            </path>
          </svg>

          {/* Front Wave Layer (Counter-Drift + Cyan Highlight) */}
          <svg
            viewBox="0 0 1440 320"
            className="absolute -bottom-4 -left-[6%] w-[112%] h-[88%] object-cover opacity-20 animate-wave-reverse"
            preserveAspectRatio="none"
          >
            <path
              fill="#22ebcb"
              fillOpacity="0.32"
              d="M0,256L96,240C192,224,384,192,576,197.3C768,203,960,245,1152,240C1344,235,1392,181,1440,160L1440,320L0,320Z"
            >
              <animate
                attributeName="d"
                dur="6.5s"
                repeatCount="indefinite"
                values="
                  M0,256L96,240C192,224,384,192,576,197.3C768,203,960,245,1152,240C1344,235,1392,181,1440,160L1440,320L0,320Z;
                  M0,218L96,229.3C192,240,384,262,576,245.3C768,229,960,175,1152,176C1344,177,1392,225,1440,245L1440,320L0,320Z;
                  M0,256L96,240C192,224,384,192,576,197.3C768,203,960,245,1152,240C1344,235,1392,181,1440,160L1440,320L0,320Z
                "
              />
            </path>
          </svg>
        </div>

        <div className="relative z-10 max-w-[1140px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left CTA Copy */}
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-white leading-tight tracking-tight max-w-xl">
                Siap mengelola perangkat Anda dengan lebih aman dan efisien?
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-300 max-w-lg leading-relaxed">
                Daftar dan coba gratis sekarang untuk melihat bagaimana KitaPantau mendukung operasional bisnis Anda.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <a
                  href={REGISTER_URL}
                  className="btn-teal text-white font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2.5 cursor-pointer"
                >
                  <span>Coba Gratis</span>
                  <span aria-hidden="true">→</span>
                </a>

                <a
                  href={salesWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-shimmer px-6 py-3 rounded-lg border border-slate-500/70 bg-white/[0.03] hover:bg-white/[0.08] text-white font-semibold text-sm transition"
                >
                  Hubungi Tim Sales
                </a>
              </div>
            </div>

            {/* Right Dual Smartphones From Asset (Un-shrunk, breaking out above the top edge of footer on desktop, stacked cleanly on mobile) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end relative select-none">
              <div className="relative mt-4 sm:mt-6 lg:-mt-36 xl:-mt-40 -mb-6 sm:-mb-10">
                {/* Breathing Ambient Cyan Backlight Behind Dual Phones */}
                <div
                  className="pointer-events-none absolute inset-x-2 bottom-2 top-1/4 rounded-full blur-3xl animate-phone-aura"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(34, 235, 203, 0.5) 0%, rgba(2, 132, 199, 0.18) 60%, transparent 80%)",
                  }}
                />
                <img
                  src="/images/kitapantau-dual-phones.png"
                  alt="Perangkat Smartphone KitaPantau MDM"
                  className="relative z-10 w-[260px] sm:w-[320px] lg:w-[390px] xl:w-[420px] max-w-none h-auto object-contain animate-footer-phone"
                  draggable={false}
                />
              </div>
            </div>
          </div>

          {/* Clean SEO Footer Links */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                href="/solusi/pengunci-hp-kredit-cicilan"
                className="hover:text-[#22ebcb] transition"
              >
                Pengunci HP Kredit &amp; Cicilan
              </Link>
              <Link
                href="/solusi/mdm-android-perusahaan"
                className="hover:text-[#22ebcb] transition"
              >
                MDM Android Perusahaan
              </Link>
              <Link
                href="/solusi/kiosk-mode-tablet-kasir-pos"
                className="hover:text-[#22ebcb] transition"
              >
                Kiosk Mode Kasir POS
              </Link>
              <Link href="/panduan" className="hover:text-[#22ebcb] transition">
                Panduan &amp; Artikel
              </Link>
            </div>
            <span className="text-slate-500">
              © {new Date().getFullYear()} KitaPantau MDM Indonesia
            </span>
          </div>
        </div>
      </footer>

      {/* ================= DEMO BOOKING MODAL ================= */}
      <DemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        defaultTopic={demoTopic}
      />

      {/* ================= FLOATING WHATSAPP QUICK CTA ================= */}
      <FloatingWhatsApp />
    </div>
  );
}
