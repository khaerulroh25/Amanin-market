"use client";

import { useState } from "react";
import Link from "next/link";
import { AmaninLogo } from "@/components/AmaninLogo";
import { DemoModal } from "@/components/DemoModal";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export interface FaqItem {
  q: string;
  a: string;
}

interface PengunciHpClientProps {
  faqs: FaqItem[];
}

/* ================= INLINE SVG ICONS ================= */

function ArrowRightIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ChevronRightIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function ChevronDownIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function CheckIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function XMarkIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function QrCodeIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function LockClosedIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function UnlockIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 9.9-1" />
    </svg>
  );
}

function DocumentCheckIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="m9 15 2 2 4-4" />
    </svg>
  );
}

function TrendingUpIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m22 7-8.5 8.5-5-5L2 17" />
      <path d="M16 7h6v6" />
    </svg>
  );
}

const WORKFLOW_STEPS = [
  {
    step: "01",
    tag: "Cukup 2 Menit",
    title: "Scan QR Saat Serah Terima",
    desc: "Sebelum HP diserahkan ke pembeli di toko atau cabang, admin cukup scan kode QR dari akun Amanin untuk mengaktifkan pengaman.",
    icon: <QrCodeIcon className="w-5 h-5" />,
  },
  {
    step: "02",
    tag: "Anti Reset Pabrik",
    title: "Blokir Reset & Hapus Aplikasi",
    desc: "Pembeli tidak bisa menghapus aplikasi pengaman, tidak bisa reset pabrik dari Pengaturan, dan tidak bisa reset paksa lewat tombol HP.",
    icon: <ShieldCheckIcon className="w-5 h-5" />,
  },
  {
    step: "03",
    tag: "Kunci 1 Klik",
    title: "Kunci Layar Saat Telat Bayar",
    desc: "Jika cicilan melewati jatuh tempo, kunci HP dari HP/laptop admin. Layar pembeli langsung terkunci dan menampilkan info tagihan serta kontak toko.",
    icon: <LockClosedIcon className="w-5 h-5" />,
  },
  {
    step: "04",
    tag: "Lepas Jarak Jauh",
    title: "Buka Otomatis Saat Lunas",
    desc: "Buka kunci seketika setelah angsuran masuk, dan lepas proteksi secara permanen dari jarak jauh saat cicilan lunas tanpa perlu ke toko.",
    icon: <UnlockIcon className="w-5 h-5" />,
  },
];

const COMPARISON_ROWS = [
  {
    aspect: "Saat Pembeli Telat Bayar Cicilan",
    manual: "Harus menagih manual ke rumah; nomor WhatsApp admin sering diblokir pembeli.",
    amanin: "Layar HP langsung dikunci dari jarak jauh; pembeli sendiri yang menghubungi admin untuk membayar.",
  },
  {
    aspect: "Risiko HP Di-Reset & Dijual Lagi",
    manual: "Sangat rawan di-reset pabrik lalu digadaikan atau dijual ke pihak lain.",
    amanin: "Menu Reset Pabrik & reset paksa terkunci permanen selama cicilan belum lunas.",
  },
  {
    aspect: "Pantau Banyak Cabang Toko",
    manual: "Rekap manual pakai catatan atau Excel yang rawan selisih data antar cabang.",
    amanin: "Semua cabang terpantau di 1 panel admin online dengan hak akses masing-masing cabang.",
  },
  {
    aspect: "Saat Cicilan Sudah Lunas",
    manual: "Tidak ada kontrol perangkat sejak awal serah terima HP.",
    amanin: "Cukup 1 klik lepas proteksi dari jarak jauh, HP kembali normal tanpa pembeli perlu datang ke toko.",
  },
];

export function PengunciHpClient({ faqs }: PengunciHpClientProps) {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [demoTopic, setDemoTopic] = useState("Simulasi Lock HP Kredit & Cicilan");

  const openDemoModal = (topic = "Simulasi Lock HP Kredit & Cicilan") => {
    setDemoTopic(topic);
    setIsDemoOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#061527] text-slate-900">
      {/* ================= HERO & NAVBAR ================= */}
      <div className="bg-hero-gradient text-white relative overflow-hidden">
        <header className="relative z-30 max-w-[1240px] mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-4 border-b border-white/[0.06]">
          <Link href="/" aria-label="Amanin Beranda" className="shrink-0">
            <AmaninLogo size="md" />
          </Link>

          <nav aria-label="Navigasi Halaman" className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300">
            <a href="#cara-kerja-lock" className="hover:text-[#22ebcb] transition">
              Cara Kerja
            </a>
            <a href="#perbandingan" className="hover:text-[#22ebcb] transition">
              Perbandingan
            </a>
            <a href="#keamanan-legalitas" className="hover:text-[#22ebcb] transition">
              Privasi &amp; Legalitas
            </a>
            <a href="#faq" className="hover:text-[#22ebcb] transition">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              id="cta-header-demo"
              type="button"
              onClick={() => openDemoModal("Simulasi Lock HP Kredit & Cicilan")}
              className="group btn-teal text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Coba Simulasi Lock HP</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </header>

        <section className="relative z-20 max-w-[1240px] mx-auto px-5 sm:px-8 pt-7 sm:pt-10 pb-16 lg:pb-20">
          {/* Visible Breadcrumb matching JSON-LD */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
            </Link>
            <ChevronRightIcon className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-slate-200 font-medium">
              Aplikasi Pengunci HP Kredit &amp; Cicilan
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-[#22ebcb]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22ebcb]" aria-hidden="true" />
                <span>Solusi Toko HP, Koperasi &amp; Lembaga Pembiayaan</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[42px] font-extrabold tracking-tight leading-[1.16]">
                Aplikasi Pengunci HP Kredit &amp; Cicilan{" "}
                <span className="text-[#00bfa5]">
                  Jarak Jauh (Anti Reset Pabrik)
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-2xl">
                Jalankan layanan cicilan smartphone mandiri dengan tenang.{" "}
                <strong className="text-white font-semibold">Amanin</strong>{" "}
                membantu toko HP, distributor gadget, koperasi simpan pinjam, dan lembaga pembiayaan mengunci layar HP pembeli secara otomatis saat angsuran telat serta mencegah HP di-reset paksa atau dijual ulang.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs sm:text-sm text-slate-200">
                {[
                  "Kunci layar instan dari HP atau laptop admin",
                  "Blokir Reset Pabrik & hapus aplikasi paksa",
                  "Support Samsung, Xiaomi, OPPO, Vivo, Infinix",
                  "Pasang cepat 2 menit cukup Scan QR",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#00bfa5]/15 border border-[#00bfa5]/40 text-[#22ebcb] flex items-center justify-center shrink-0">
                      <CheckIcon className="w-3 h-3" />
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 space-y-2.5">
                <div className="flex flex-wrap items-center gap-3.5">
                  <button
                    id="cta-hero-demo"
                    type="button"
                    onClick={() => openDemoModal("Minta Demo & Daftar Harga Pengunci HP Kredit")}
                    className="group btn-teal text-white font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2.5 cursor-pointer"
                  >
                    <span>Minta Demo &amp; Daftar Harga</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <a
                    href="#cara-kerja-lock"
                    className="btn-secondary-shimmer px-6 py-3 rounded-lg border border-slate-500/60 bg-white/[0.03] hover:bg-white/[0.08] text-white font-semibold text-sm transition"
                  >
                    Lihat Cara Kerja
                  </a>
                </div>
                <p className="text-xs text-slate-400">
                  Jadwalkan sesi demo singkat • Terhubung langsung ke WhatsApp Tim Sales
                </p>
              </div>
            </div>

            {/* Right Visual: Locked Device App Screen Mockup */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
                {/* Soft ambient teal glow behind transparent mockup */}
                <div
                  className="pointer-events-none absolute -inset-6 rounded-full opacity-75 blur-3xl animate-pulse"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, rgba(0, 191, 165, 0.32), rgba(2, 132, 199, 0.14) 55%, transparent 78%)",
                  }}
                  aria-hidden="true"
                />
                <div className="relative animate-[securityShieldFloat_5s_ease-in-out_infinite] transition-transform duration-500 hover:scale-[1.02]">
                  <img
                    src="/images/Locked Device App Screen Mockup.png"
                    alt="Tampilan layar HP cicilan terkunci otomatis oleh aplikasi pengunci HP kredit Amanin MDM"
                    width={1024}
                    height={1536}
                    className="w-full h-auto block select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ================= CARA KERJA AMANIN MDM ================= */}
      <section id="cara-kerja-lock" className="bg-[#f9fbfd] py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-[1240px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-xs font-semibold tracking-wide">
              Proteksi Kredit Macet
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
              Bagaimana Amanin melindungi unit HP cicilan Anda?
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
              Jangan biarkan unit smartphone cicilan dibawa kabur atau di-reset ulang. Kendalikan seluruh siklus pembiayaan perangkat dari satu dashboard.
            </p>
          </div>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-slate-200 z-0"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:border-[#00a896]/50 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#071a2f] text-[#22ebcb] flex items-center justify-center shadow-xs">
                        {item.icon}
                      </div>
                      <span className="text-xs font-bold text-slate-400 tracking-wider">
                        LANGKAH {item.step}
                      </span>
                    </div>
                    <span className="inline-block text-[11px] font-semibold text-[#0f535c] bg-[#eaf6f6] px-2.5 py-0.5 rounded-md mb-2.5">
                      {item.tag}
                    </span>
                    <h3 className="text-base font-bold text-[#0c1e35]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= PERBANDINGAN CARA MANUAL VS AMANIN ================= */}
      <section id="perbandingan" className="bg-white py-16 sm:py-20 px-5 sm:px-8 border-t border-slate-200/70">
        <div className="max-w-[1140px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold tracking-wide">
              Perbandingan Operasional
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1e35] mt-3 tracking-tight">
              Kredit HP Cara Manual vs Dengan Amanin
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-2.5">
              Lihat perbedaan nyata pengelolaan kredit HP sebelum dan sesudah memakai sistem pengunci Amanin.
            </p>
          </div>

          {/* Desktop Modern Comparison Matrix */}
          <div className="hidden md:grid md:grid-cols-12 gap-5 items-stretch">
            {/* Left & Middle Columns (Aspek + Cara Manual) */}
            <div className="md:col-span-7 rounded-2xl border border-slate-200 bg-[#f9fbfd] overflow-hidden flex flex-col">
              <div className="grid grid-cols-12 bg-slate-100/90 border-b border-slate-200 px-6 py-5 items-center">
                <div className="col-span-5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Situasi di Lapangan
                </div>
                <div className="col-span-7 flex items-center gap-2 text-sm font-bold text-rose-700">
                  <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                    <XMarkIcon className="w-3 h-3" />
                  </span>
                  <span>Cara Manual (Tanpa Sistem)</span>
                </div>
              </div>

              <div className="divide-y divide-slate-200/80 flex-1 flex flex-col justify-between">
                {COMPARISON_ROWS.map((row) => (
                  <div key={row.aspect} className="grid grid-cols-12 px-6 py-5 gap-4 items-start flex-1">
                    <div className="col-span-5 text-sm font-bold text-[#0c1e35] leading-snug">
                      {row.aspect}
                    </div>
                    <div className="col-span-7 text-xs sm:text-[13px] text-slate-600 leading-relaxed flex items-start gap-2.5">
                      <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-rose-100/80 text-rose-500 flex items-center justify-center">
                        <XMarkIcon className="w-2.5 h-2.5" />
                      </span>
                      <span>{row.manual}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Highlighted Amanin Card */}
            <div className="md:col-span-5 rounded-2xl border-2 border-[#00bfa5] bg-white shadow-[0_20px_50px_rgba(0,191,165,0.14)] overflow-hidden flex flex-col relative">
              <div className="bg-[#071a2f] text-white px-6 py-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#00bfa5]/20 border border-[#00bfa5]/40 text-[#22ebcb] flex items-center justify-center">
                    <ShieldCheckIcon className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-extrabold tracking-tight">
                    Dengan Sistem Amanin
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#00bfa5] text-[#041527] text-[10px] font-extrabold uppercase tracking-wider">
                  Lebih Aman
                </span>
              </div>

              <div className="divide-y divide-slate-100 flex-1 flex flex-col justify-between">
                {COMPARISON_ROWS.map((row) => (
                  <div key={row.aspect} className="px-6 py-5 bg-emerald-50/30 hover:bg-emerald-50/60 transition flex items-start gap-3 flex-1">
                    <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-[#00bfa5]/15 border border-[#00bfa5]/30 text-[#0f535c] flex items-center justify-center">
                      <CheckIcon className="w-3 h-3" />
                    </span>
                    <span className="text-xs sm:text-[13.5px] font-medium text-slate-800 leading-relaxed">
                      {row.amanin}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-5 bg-[#f4fbfa] border-t border-[#bce3e0]/60">
                <button
                  type="button"
                  onClick={() => openDemoModal("Simulasi Perbandingan Sistem Amanin")}
                  className="group w-full btn-teal text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Coba Simulasi Sekarang</span>
                  <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Stacked Comparison Cards */}
          <div className="md:hidden space-y-4">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.aspect} className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
                <div className="bg-[#071a2f] text-white px-4 py-3 text-sm font-bold">
                  {row.aspect}
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex items-start gap-2.5 text-xs text-slate-600 bg-rose-50/50 p-3 rounded-xl border border-rose-100">
                    <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                      <XMarkIcon className="w-3 h-3" />
                    </span>
                    <div>
                      <span className="block font-bold text-rose-700 mb-0.5">Cara Manual</span>
                      <span>{row.manual}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-800 bg-emerald-50/60 p-3 rounded-xl border border-emerald-200/70">
                    <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <CheckIcon className="w-3 h-3" />
                    </span>
                    <div>
                      <span className="block font-bold text-[#0f535c] mb-0.5">Dengan Amanin</span>
                      <span className="font-medium">{row.amanin}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= KEPERCAYAAN, LEGALITAS & NILAI BISNIS ================= */}
      <section id="keamanan-legalitas" className="bg-[#f9fbfd] py-16 sm:py-20 px-5 sm:px-8 border-t border-slate-200/70">
        <div className="max-w-[1240px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-xs font-semibold tracking-wide">
              Keamanan &amp; Nilai Bisnis
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1e35] mt-3 tracking-tight">
              Aman secara prosedur, menjaga modal usaha Anda
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#eaf6f6] text-[#0f535c] flex items-center justify-center">
                <DocumentCheckIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0c1e35]">
                Sesuai Kesepakatan Kredit
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                Pemasangan sistem pengaman dilakukan secara terbuka saat serah terima HP dengan persetujuan tertulis pembeli di surat perjanjian cicilan.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#eaf6f6] text-[#0f535c] flex items-center justify-center">
                <ShieldCheckIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0c1e35]">
                Privasi Pembeli Tetap Aman
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                Amanin hanya mengatur kunci layar dan blokir reset pabrik—tidak bisa membuka isi chat WhatsApp, galeri foto, maupun data pribadi pembeli.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#eaf6f6] text-[#0f535c] flex items-center justify-center">
                <TrendingUpIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0c1e35]">
                Modal &amp; Untung Lebih Terjaga
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                Menyelamatkan 1 unit HP saja dari risiko gagal bayar atau dijual paksa sudah melindungi modal jutaan rupiah—jauh lebih hemat dibanding biaya sistemnya.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ KHUSUS PENGUNCI HP KREDIT ================= */}
      <section id="faq" className="bg-white py-16 sm:py-20 px-5 sm:px-8 border-t border-slate-200/70">
        <div className="max-w-[900px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-xs font-semibold tracking-wide">
              FAQ Kredit &amp; Cicilan HP
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1e35] mt-3 tracking-tight">
              Pertanyaan Seputar Aplikasi Pengunci HP Kredit Amanin
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group bg-[#f9fbfd] rounded-xl border border-slate-200/90 open:bg-white open:border-[#00a896]/40 open:shadow-xs transition"
              >
                <summary className="list-none cursor-pointer p-5 flex items-center justify-between gap-4 text-sm sm:text-base font-bold text-[#0c1e35] select-none">
                  <span>{item.q}</span>
                  <span className="shrink-0 w-7 h-7 rounded-lg bg-slate-200/70 group-open:bg-[#eaf6f6] text-slate-600 group-open:text-[#0f535c] flex items-center justify-center transition">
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
      <footer className="bg-cta-gradient text-white py-14 px-5 sm:px-8 border-t border-white/10">
        <div className="max-w-[980px] mx-auto text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Siap mengamankan bisnis kredit HP &amp; pembiayaan perangkat Anda?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Jadwalkan sesi demo singkat untuk melihat langsung cara kerja penguncian layar HP cicilan secara real-time bersama tim kami.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              id="cta-footer-demo"
              type="button"
              onClick={() => openDemoModal("Jadwalkan Demo Pengunci HP Kredit")}
              className="group btn-teal text-white font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Jadwalkan Demo &amp; Konsultasi</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <Link
              href="/solusi/mdm-android-perusahaan"
              className="px-5 py-3 rounded-lg border border-slate-500/70 bg-white/[0.03] hover:bg-white/[0.08] text-white font-semibold text-sm transition"
            >
              Lihat Solusi MDM Perusahaan
            </Link>
            <Link
              href="/"
              className="px-5 py-3 rounded-lg text-slate-300 hover:text-[#22ebcb] font-medium text-sm transition"
            >
              Halaman Utama
            </Link>
          </div>
        </div>
      </footer>

      <DemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        defaultTopic={demoTopic}
      />

      <FloatingWhatsApp />
    </div>
  );
}
