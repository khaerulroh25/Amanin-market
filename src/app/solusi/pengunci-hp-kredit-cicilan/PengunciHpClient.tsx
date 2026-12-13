"use client";

import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PricingSection } from "@/components/PricingSection";

export interface FaqItem {
  q: string;
  a: string;
}

interface PengunciHpClientProps {
  faqs: FaqItem[];
}

const REGISTER_URL = "https://system.kitapantau.com/register";

/* ================= INLINE SVG ICONS ================= */

function ArrowRightIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ChevronRightIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function ChevronDownIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function CheckIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function XMarkIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function QrCodeIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3z" />
      <path d="M20 14v3h-3" />
      <path d="M14 20h7" />
      <path d="M20 17v3" />
    </svg>
  );
}

function ShieldCheckIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function LockClosedIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function UnlockIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 9.9-1" />
    </svg>
  );
}

function DocumentCheckIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="m9 15 2 2 4-4" />
    </svg>
  );
}

function TrendingUpIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m22 7-8.5 8.5-5-5L2 17" />
      <path d="M16 7h6v6" />
    </svg>
  );
}

/* ================= PAGE DATA ================= */

const HERO_TRUST_PILLARS = [
  {
    value: "2 Menit",
    label: "Setup cepat via Scan QR",
  },
  {
    value: "Semua Merek",
    label: "Samsung, Xiaomi, OPPO, Vivo & lainnya",
  },
  {
    value: "Mulai Rp10.000",
    label: "Biaya fleksibel per HP / bulan",
  },
  {
    value: "Privasi Aman",
    label: "Tidak mengakses chat & galeri pembeli",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Scan QR Saat Serah Terima",
    desc: "Sebelum HP diserahkan di toko atau cabang, admin cukup scan kode QR dari dashboard KitaPantau selama 2 menit.",
    icon: <QrCodeIcon className="w-5 h-5" />,
  },
  {
    step: "02",
    title: "Blokir Reset & Hapus Aplikasi",
    desc: "Sistem otomatis mengunci menu Reset Pabrik, tombol hard-reset, serta mencegah aplikasi pengaman dihapus pembeli.",
    icon: <ShieldCheckIcon className="w-5 h-5" />,
  },
  {
    step: "03",
    title: "Kunci Layar Saat Telat Bayar",
    desc: "Kunci HP seketika dari dashboard admin saat angsuran jatuh tempo. Layar menampilkan info tagihan dan kontak toko.",
    icon: <LockClosedIcon className="w-5 h-5" />,
  },
  {
    step: "04",
    title: "Lepas Permanen Saat Lunas",
    desc: "Buka kunci langsung setelah pembayaran masuk, lalu lepas proteksi dari jarak jauh saat lunas tanpa perlu ke toko.",
    icon: <UnlockIcon className="w-5 h-5" />,
  },
];

const COMPARISON_ROWS = [
  {
    aspect: "Saat Pembeli Telat Bayar",
    badge: "Kunci 1 Klik",
    manual:
      "Harus menagih manual ke rumah; nomor WhatsApp admin sering diblokir pembeli.",
    kitapantau:
      "Layar HP dikunci jarak jauh dalam 1 klik; pembeli sendiri yang menghubungi admin untuk membayar.",
  },
  {
    aspect: "Risiko Reset & Dijual Lagi",
    badge: "Anti-Reset Permanen",
    manual:
      "Sangat rawan di-reset pabrik lalu digadaikan atau dijual ke pihak lain.",
    kitapantau:
      "Menu Reset Pabrik dan reset paksa terkunci permanen selama cicilan belum lunas.",
  },
  {
    aspect: "Pantau Banyak Cabang",
    badge: "Multi-Cabang Real-Time",
    manual:
      "Rekap manual pakai catatan atau Excel yang rawan selisih data antar cabang.",
    kitapantau:
      "Semua cabang terpantau di 1 panel admin online dengan hak akses terpisah tiap cabang.",
  },
  {
    aspect: "Saat Cicilan Sudah Lunas",
    badge: "Lepas Jarak Jauh",
    manual:
      "Tidak ada kontrol perangkat sejak awal serah terima HP kepada pembeli.",
    kitapantau:
      "Cukup 1 klik lepas proteksi jarak jauh, HP kembali normal tanpa pembeli perlu datang ke toko.",
  },
];

const TRUST_LEGAL_ITEMS = [
  {
    title: "Sesuai Kesepakatan Kredit",
    desc: "Pemasangan proteksi dilakukan secara terbuka saat serah terima unit dengan persetujuan tertulis pembeli pada surat perjanjian cicilan.",
    icon: <DocumentCheckIcon className="w-5 h-5" />,
  },
  {
    title: "Privasi Pembeli Tetap Aman",
    desc: "KitaPantau hanya mengatur kunci layar, lokasi keamanan, dan blokir reset pabrik—tidak bisa membuka isi chat WhatsApp, galeri foto, maupun akun pribadi.",
    icon: <ShieldCheckIcon className="w-5 h-5" />,
  },
  {
    title: "Modal & Untung Lebih Terjaga",
    desc: "Menyelamatkan 1 unit smartphone saja dari risiko gagal bayar sudah melindungi modal jutaan rupiah—jauh lebih hemat dibanding biaya sistemnya.",
    icon: <TrendingUpIcon className="w-5 h-5" />,
  },
];

export function PengunciHpClient({ faqs }: PengunciHpClientProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#061527] text-slate-900">
      {/* ================= 1. HERO + NAVBAR + 4-PILLAR TRUST BAR ================= */}
      <div className="bg-hero-gradient text-white relative overflow-hidden">
        <header className="relative z-30 max-w-[1240px] mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-4 border-b border-white/[0.07]">
          <Link href="/" aria-label="KitaPantau Beranda" className="shrink-0">
            <KitaPantauLogo size="md" />
          </Link>

          <nav
            aria-label="Navigasi Halaman"
            className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300"
          >
            <a href="#cara-kerja-lock" className="hover:text-[#22ebcb] transition">
              Cara Kerja
            </a>
            <a href="#perbandingan" className="hover:text-[#22ebcb] transition">
              Perbandingan
            </a>
            <a href="#keamanan-legalitas" className="hover:text-[#22ebcb] transition">
              Privasi &amp; Legalitas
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

          <div className="flex items-center gap-3">
            <a
              id="cta-header-demo"
              href={REGISTER_URL}
              className="group btn-teal text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Coba Gratis</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </header>

        <section className="relative z-20 max-w-[1240px] mx-auto px-5 sm:px-8 pt-7 sm:pt-10 pb-14 lg:pb-16">
          {/* Breadcrumb matching JSON-LD */}
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex items-center gap-2 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
            </Link>
            <ChevronRightIcon className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-slate-200 font-medium">
              Aplikasi Pengunci HP Kredit &amp; Cicilan
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy — Clean & Focused Hierarchy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-[#22ebcb]">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#22ebcb]"
                  aria-hidden="true"
                />
                <span>Solusi Toko HP, Koperasi &amp; Lembaga Pembiayaan</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[46px] font-extrabold tracking-tight leading-[1.13]">
                Aplikasi Pengunci HP Kredit &amp; Cicilan{" "}
                <span className="text-[#22ebcb]">Jarak Jauh</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] text-slate-300/90 leading-relaxed max-w-xl">
                Jalankan pembiayaan smartphone mandiri dengan lebih tenang.{" "}
                <strong className="text-white font-semibold">KitaPantau</strong>{" "}
                mengunci layar HP pembeli secara instan saat angsuran telat dan
                memblokir reset pabrik dari satu dashboard terpusat.
              </p>

              <div className="pt-1 space-y-3">
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    id="cta-hero-demo"
                    href={REGISTER_URL}
                    className="group btn-teal text-white font-semibold text-sm px-6 py-3.5 rounded-xl inline-flex items-center gap-2.5 cursor-pointer"
                  >
                    <span>Coba Gratis 7 Hari</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="#harga"
                    className="btn-secondary-shimmer px-6 py-3.5 rounded-xl border border-white/20 bg-white/[0.04] hover:bg-white/[0.1] text-white font-semibold text-sm transition"
                  >
                    Lihat Harga
                  </a>
                </div>
                <p className="text-xs text-slate-400">
                  Gratis 7 hari • Kuota 2 perangkat • Tanpa kartu kredit
                </p>
              </div>
            </div>

            {/* Right Visual — Mockup + 2 Subtle Glass Status Badges */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
                {/* Ambient Glow */}
                <div
                  className="pointer-events-none absolute -inset-6 rounded-full opacity-75 blur-3xl animate-pulse"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, rgba(0, 191, 165, 0.3), rgba(2, 132, 199, 0.14) 55%, transparent 78%)",
                  }}
                  aria-hidden="true"
                />

                {/* Top-Left Floating Status Badge */}
                <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#071a2f]/85 backdrop-blur-md border border-white/15 shadow-[0_14px_30px_rgba(0,0,0,0.45)] absolute -left-8 top-10 z-20">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                  </span>
                  <span className="text-[11.5px] font-semibold text-slate-100 whitespace-nowrap">
                    Kunci Instan Jarak Jauh
                  </span>
                </div>

                {/* Device Mockup */}
                <div className="relative z-10 animate-[securityShieldFloat_5s_ease-in-out_infinite] transition-transform duration-500 hover:scale-[1.02]">
                  <img
                    src="/images/Locked Device App Screen Mockup.png"
                    alt="Tampilan layar HP cicilan terkunci otomatis oleh aplikasi pengunci HP kredit KitaPantau MDM"
                    width={1024}
                    height={1536}
                    className="w-full h-auto block select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)]"
                  />
                </div>

                {/* Bottom-Right Floating Status Badge */}
                <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#071a2f]/85 backdrop-blur-md border border-[#00bfa5]/35 shadow-[0_14px_30px_rgba(0,0,0,0.45)] absolute -right-5 bottom-12 z-20">
                  <span className="w-5 h-5 rounded-full bg-[#00bfa5] text-[#041527] flex items-center justify-center shrink-0">
                    <CheckIcon className="w-3 h-3" />
                  </span>
                  <span className="text-[11.5px] font-semibold text-[#22ebcb] whitespace-nowrap">
                    GPS &amp; Anti-Reset Aktif
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Pillar Trust Bar */}
          <div className="mt-12 lg:mt-14 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              {HERO_TRUST_PILLARS.map((pillar) => (
                <div
                  key={pillar.value}
                  className="px-5 py-4 sm:px-6 sm:py-5 flex flex-col justify-center"
                >
                  <span className="text-base sm:text-lg font-extrabold text-white tracking-tight">
                    {pillar.value}
                  </span>
                  <span className="text-xs text-slate-300/85 mt-1 leading-snug">
                    {pillar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ================= 2. CARA KERJA — CLEAN EDITORIAL 4-STEP FLOW ================= */}
      <section
        id="cara-kerja-lock"
        className="bg-[#f9fbfd] py-16 sm:py-22 px-5 sm:px-8"
      >
        <div className="max-w-[1240px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              CARA KERJA
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[36px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight leading-tight">
              Bagaimana KitaPantau melindungi unit HP cicilan Anda?
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
              Kendalikan seluruh siklus kredit perangkat mulai dari serah terima
              hingga cicilan lunas dalam empat langkah praktis.
            </p>
          </div>

          <div className="relative">
            {/* Desktop Dashed Connector */}
            <div
              className="hidden lg:block absolute top-12 left-[12%] right-[12%] border-t-2 border-dashed border-[#bce3e0] z-0"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="group bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/85 shadow-[0_6px_24px_rgba(15,23,42,0.03)] hover:border-[#00bfa5]/60 hover:shadow-[0_14px_34px_rgba(0,168,150,0.09)] transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#eaf6f6] border border-[#bce3e0]/80 text-[#00897b] group-hover:bg-[#00a896] group-hover:text-white group-hover:border-[#00a896] transition-colors flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span
                      className="text-3xl font-black tracking-tight text-slate-200 group-hover:text-[#00bfa5]/35 transition-colors select-none leading-none"
                      aria-hidden="true"
                    >
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0c1e35] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] text-slate-600 mt-2.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. PERBANDINGAN — BEFORE VS AFTER SPLIT CARDS ================= */}
      <section
        id="perbandingan"
        className="bg-white py-16 sm:py-22 px-5 sm:px-8 border-t border-slate-200/70"
      >
        <div className="max-w-[1080px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              PERBANDINGAN OPERASIONAL
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
              Kredit HP Cara Manual vs Dengan KitaPantau
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
              Rasakan bedanya mengelola unit cicilan tanpa sistem dibanding
              kendali penuh jarak jauh dalam satu dashboard.
            </p>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Desktop Floating Center VS Badge */}
            <div
              className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-slate-200 shadow-[0_10px_28px_rgba(15,23,42,0.14)] text-xs font-black tracking-wider text-[#0c1e35] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 select-none"
              aria-hidden="true"
            >
              VS
            </div>

            {/* LEFT CARD: Cara Manual (Muted) */}
            <div className="rounded-3xl border border-slate-200/95 bg-slate-50/90 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-rose-600 text-[10.5px] font-bold uppercase tracking-wider">
                    <XMarkIcon className="w-3 h-3" />
                    <span>Tanpa Sistem • Risiko Tinggi</span>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-700 tracking-tight">
                  Cara Manual
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Mengandalkan catatan manual &amp; penagihan konvensional.
                </p>

                <div className="mt-6 divide-y divide-slate-200/80 border-t border-slate-200/80">
                  {COMPARISON_ROWS.map((row) => (
                    <div
                      key={row.aspect}
                      className="py-4.5 flex items-start gap-3.5"
                    >
                      <span className="mt-0.5 shrink-0 w-6 h-6 rounded-full bg-rose-100/90 text-rose-500 flex items-center justify-center">
                        <XMarkIcon className="w-3 h-3" />
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-slate-700">
                          {row.aspect}
                        </h4>
                        <p className="text-xs sm:text-[13px] text-slate-500 mt-1 leading-relaxed">
                          {row.manual}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 text-xs text-slate-500 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0" />
                <span>
                  Risiko kredit macet &amp; unit hilang sulit dikendalikan sejak
                  awal.
                </span>
              </div>
            </div>

            {/* Mobile VS Divider */}
            <div
              className="flex lg:hidden items-center justify-center -my-2"
              aria-hidden="true"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border-2 border-slate-200 shadow-sm text-[11px] font-black tracking-wider text-[#0c1e35]">
                VS
              </span>
            </div>

            {/* RIGHT CARD: Dengan Sistem KitaPantau (Elevated Dark Navy) */}
            <div className="rounded-3xl bg-[#07182d] text-white p-6 sm:p-8 border-2 border-[#00bfa5] shadow-[0_24px_60px_rgba(0,168,150,0.2)] relative overflow-hidden flex flex-col justify-between">
              {/* Ambient Teal Glow */}
              <div
                className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-25 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, #22ebcb 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00bfa5] text-[#041527] text-[10.5px] font-extrabold uppercase tracking-wider">
                    <ShieldCheckIcon className="w-3.5 h-3.5" />
                    <span>Direkomendasikan</span>
                  </span>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[#22ebcb] text-[10.5px] font-semibold">
                    Kontrol Penuh 24/7
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Dengan Sistem KitaPantau
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Kendali perangkat terpusat &amp; proteksi otomatis anti-reset.
                </p>

                <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
                  {COMPARISON_ROWS.map((row) => (
                    <div
                      key={row.aspect}
                      className="py-4.5 flex items-start gap-3.5"
                    >
                      <span className="mt-0.5 shrink-0 w-6 h-6 rounded-full bg-[#00bfa5] text-[#041527] flex items-center justify-center">
                        <CheckIcon className="w-3.5 h-3.5" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-white">
                            {row.aspect}
                          </h4>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#00bfa5]/15 border border-[#00bfa5]/35 text-[#22ebcb] text-[10.5px] font-bold whitespace-nowrap">
                            {row.badge}
                          </span>
                        </div>
                        <p className="text-xs sm:text-[13px] text-slate-300/95 mt-1.5 leading-relaxed">
                          {row.kitapantau}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-7 pt-2 space-y-2.5">
                <a
                  href={REGISTER_URL}
                  className="group w-full btn-teal text-white font-semibold text-sm px-5 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Coba Gratis 7 Hari</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <p className="text-center text-[11.5px] text-slate-400">
                  Kuota 2 perangkat • Tanpa kartu kredit
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. DARK VISUAL ANCHOR: PRIVASI, LEGALITAS & NILAI BISNIS ================= */}
      <section
        id="keamanan-legalitas"
        className="bg-security-gradient text-white py-16 sm:py-22 px-5 sm:px-8 relative overflow-hidden border-t border-white/10"
      >
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start relative z-10">
          {/* Left Sticky Summary + Privacy Assurance Box */}
          <div className="lg:col-span-5 lg:sticky lg:top-8 space-y-5">
            <span className="inline-block px-4 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#22ebcb] text-[11px] font-bold uppercase tracking-wider">
              PRIVASI &amp; LEGALITAS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold tracking-tight leading-tight text-white">
              Aman secara prosedur, menjaga modal usaha Anda
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-300/90 leading-relaxed">
              Dirancang agar toko HP, koperasi, dan lembaga pembiayaan dapat
              melindungi aset cicilan secara transparan tanpa melanggar privasi
              pembeli.
            </p>

            {/* Zero-Access Privacy Assurance Card */}
            <div className="rounded-2xl bg-[#0b2239]/80 border border-[#00bfa5]/30 p-5 space-y-2.5">
              <div className="flex items-center gap-2.5 text-[#22ebcb] text-xs font-bold uppercase tracking-wider">
                <ShieldCheckIcon className="w-4 h-4 shrink-0" />
                <span>Jaminan Zero-Access Data Pribadi</span>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                Admin hanya memiliki kendali perangkat untuk keamanan kredit
                (kunci layar, info tagihan, &amp; anti-reset). Isi WhatsApp,
                foto, kontak, dan sandi pembeli sepenuhnya tetap pribadi.
              </p>
            </div>
          </div>

          {/* Right 3 Dark Glassmorphism Cards */}
          <div className="lg:col-span-7 space-y-4">
            {TRUST_LEGAL_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#0b2239]/90 backdrop-blur-sm border border-[#1c4063] hover:border-[#00bfa5]/50 p-6 transition-all duration-300 flex items-start gap-4 sm:gap-5"
              >
                <div className="w-11 h-11 rounded-xl bg-[#00bfa5]/15 border border-[#00bfa5]/35 text-[#22ebcb] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300/90 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. HARGA & PAKET ================= */}
      <PricingSection />

      {/* ================= 6. FAQ 2-COLUMN LAYOUT ================= */}
      <section
        id="faq"
        className="bg-[#f9fbfd] py-16 sm:py-22 px-5 sm:px-8 border-t border-slate-200/70"
      >
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-8 space-y-4">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              FAQ KREDIT &amp; CICILAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1e35] tracking-tight leading-tight">
              Pertanyaan seputar pengunci HP KitaPantau
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Temukan jawaban cepat seputar proteksi anti-reset, dukungan merek
              HP Android, hingga pelepasan kunci saat cicilan lunas.
            </p>
            <p className="text-xs text-slate-500 pt-1">
              Masih ada pertanyaan lain? Gunakan ikon chat WhatsApp di pojok
              kanan bawah layar Anda.
            </p>
          </div>

          {/* Right Clean Accordion */}
          <div className="lg:col-span-8 space-y-3">
            {faqs.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group bg-white rounded-xl border border-slate-200/90 open:border-[#00bfa5]/60 open:shadow-[0_10px_28px_rgba(0,168,150,0.08)] transition-all"
              >
                <summary className="list-none cursor-pointer p-5 flex items-center justify-between gap-4 text-sm sm:text-[15px] font-bold text-[#0c1e35] select-none">
                  <span>{item.q}</span>
                  <span className="shrink-0 w-7 h-7 rounded-lg bg-slate-100 group-open:bg-[#eaf6f6] text-slate-500 group-open:text-[#00897b] flex items-center justify-center transition">
                    <ChevronDownIcon className="w-4 h-4 transition-transform duration-200 group-open:rotate-180" />
                  </span>
                </summary>
                <div className="px-5 pb-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER CTA ================= */}
      <footer className="bg-cta-gradient text-white py-16 sm:py-20 px-5 sm:px-8 border-t border-white/10">
        <div className="max-w-[920px] mx-auto text-center space-y-5">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#22ebcb] text-[11px] font-bold uppercase tracking-wider">
            GRATIS 7 HARI • TANPA KARTU KREDIT
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-[36px] font-extrabold tracking-tight leading-tight">
            Siap mengamankan bisnis kredit HP &amp; pembiayaan Anda?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Daftar sekarang dan uji langsung fitur kunci layar jarak jauh serta
            anti-reset pabrik di 2 perangkat secara gratis.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3.5">
            <a
              id="cta-footer-demo"
              href={REGISTER_URL}
              className="group btn-teal text-white font-semibold text-sm px-7 py-3.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Coba Gratis 7 Hari</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <Link
              href="/solusi/mdm-android-perusahaan"
              className="hover:text-[#22ebcb] transition"
            >
              Solusi MDM Perusahaan
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              •
            </span>
            <Link
              href="/solusi/kiosk-mode-tablet-kasir-pos"
              className="hover:text-[#22ebcb] transition"
            >
              Kiosk Mode Kasir POS
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              •
            </span>
            <Link href="/panduan" className="hover:text-[#22ebcb] transition">
              Panduan Kredit HP
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              •
            </span>
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Halaman Utama KitaPantau
            </Link>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
