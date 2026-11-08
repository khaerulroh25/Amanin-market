import type { Metadata } from "next";
import Link from "next/link";
import { AmaninLogo } from "@/components/AmaninLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const WHATSAPP_NUMBER = "6285814064274";

export const metadata: Metadata = {
  title: "MDM Android Perusahaan, Kiosk Mode & Operasional Multi-Cabang — Amanin",
  description:
    "Platform Mobile Device Management (MDM) Android di Indonesia untuk perusahaan multi-cabang. Kunci perangkat ke Kiosk Mode (kasir POS, kurir, sales), distribusikan APK internal, dan pantau ribuan perangkat dari satu dashboard.",
  keywords: [
    "mdm android indonesia",
    "aplikasi mdm android perusahaan",
    "kiosk mode android perusahaan",
    "aplikasi kontrol hp operasional kantor",
    "manajemen perangkat android multi cabang",
    "distribusi apk internal perusahaan",
    "aplikasi pengunci tablet kasir pos",
    "kontrol hp kurir dan sales lapangan",
    "enterprise mobility management indonesia",
    "Amanin MDM",
  ],
  alternates: {
    canonical: "https://amanin.cloud/solusi/mdm-android-perusahaan",
  },
  openGraph: {
    title: "MDM Android Perusahaan & Kiosk Mode Multi-Cabang — Amanin",
    description:
      "Kelola ratusan hingga ribuan smartphone & tablet operasional kantor di seluruh cabang. Terapkan Kiosk Mode, batasi aplikasi hiburan, dan pantau status perangkat real-time.",
    url: "https://amanin.cloud/solusi/mdm-android-perusahaan",
    siteName: "Amanin MDM Indonesia",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "https://amanin.cloud/images/amanin-dual-phones.png",
        width: 800,
        height: 945,
        alt: "Amanin MDM Android untuk Perusahaan Multi-Cabang",
      },
    ],
  },
};

const ENTERPRISE_FAQS = [
  {
    q: "Apa itu fitur Kiosk Mode pada Amanin MDM?",
    a: "Kiosk Mode memungkinkan perusahaan mengunci smartphone atau tablet Android agar hanya dapat membuka satu aplikasi tertentu (Single-App Kiosk, misalnya aplikasi Kasir POS atau Absensi) atau beberapa aplikasi kerja pilihan (Multi-App Kiosk). Karyawan tidak dapat membuka pengaturan sistem, browser bebas, media sosial, atau menginstal game.",
  },
  {
    q: "Bagaimana cara update aplikasi internal (APK) ke ratusan perangkat di berbagai cabang?",
    a: "Admin IT cukup mengunggah file APK perusahaan atau memilih aplikasi dari Managed Google Play di dashboard Amanin. Aplikasi akan terinstal dan ter-update secara otomatis (silent install) di seluruh perangkat cabang yang dituju tanpa intervensi manual staf di lapangan.",
  },
  {
    q: "Apakah setiap cabang bisa memiliki admin dan kebijakan perangkat yang berbeda?",
    a: "Ya. Amanin memiliki fitur Master Cabang & Role-Based Access Control (RBAC). Admin pusat dapat memantau seluruh nasional, sementara admin cabang hanya dapat melihat dan mengelola perangkat di cabangnya masing-masing.",
  },
  {
    q: "Apakah Amanin dapat mencegah perangkat kantor dibawa pulang atau disalahgunakan?",
    a: "Sangat bisa. Seluruh perangkat operasional diproteksi dari factory reset tanpa izin, dilengkapi pelacakan status online/offline, riwayat aktivitas (Audit Log), serta fitur penguncian layar jarak jauh apabila perangkat hilang atau disalahgunakan.",
  },
];

export default function MdmPerusahaanPage() {
  const waEnterpriseUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo Tim Sales Amanin, saya membaca halaman MDM Android Perusahaan & Kiosk Mode di amanin.cloud dan ingin menjadwalkan sesi demo untuk operasional perusahaan kami."
  )}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Beranda",
          item: "https://amanin.cloud",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "MDM Android Perusahaan & Kiosk Mode",
          item: "https://amanin.cloud/solusi/mdm-android-perusahaan",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Amanin Enterprise MDM — Kiosk Mode & Manajemen Perangkat Multi-Cabang",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, Web",
      description:
        "Platform Enterprise Mobile Device Management (MDM) di Indonesia untuk manajemen smartphone dan tablet operasional perusahaan, Kiosk Mode kasir POS, kurir logistik, dan tim sales multi-cabang.",
      offers: {
        "@type": "Offer",
        priceCurrency: "IDR",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ENTERPRISE_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#061527] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ================= HERO & NAVBAR ================= */}
      <div className="bg-hero-gradient text-white relative overflow-hidden">
        <header className="relative z-30 max-w-[1140px] mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between">
          <Link href="/" aria-label="Amanin Beranda">
            <AmaninLogo size="md" />
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="hidden sm:inline-flex text-xs sm:text-sm font-medium text-slate-300 hover:text-[#22ebcb] transition"
            >
              ← Kembali ke Beranda
            </Link>
            <a
              href={waEnterpriseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-teal text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg inline-flex items-center gap-2"
            >
              <span>Jadwalkan Demo Enterprise</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </header>

        <section className="relative z-20 max-w-[1140px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs font-medium text-[#22ebcb]">
                <span>SOLUSI ENTERPRISE, LOGISTIK &amp; RETAIL MULTI-CABANG</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[42px] font-extrabold tracking-tight leading-[1.18]">
                MDM Android Perusahaan,{" "}
                <span className="text-[#00bfa5]">
                  Kiosk Mode &amp; Kontrol Operasional Multi-Cabang
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-2xl">
                Pastikan seluruh smartphone dan tablet inventaris kantor digunakan 100% untuk produktivitas kerja.{" "}
                <strong className="text-white font-semibold">Amanin MDM</strong>{" "}
                memudahkan tim IT mengelola kebijakan keamanan, mengunci tampilan Kiosk Mode, dan mendistribusikan aplikasi kerja ke ribuan perangkat di seluruh cabang Indonesia.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs sm:text-sm text-slate-200">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#00bfa5] text-[#041527] font-bold flex items-center justify-center shrink-0 text-xs">
                    ✓
                  </span>
                  <span>Single &amp; Multi-App Kiosk Mode</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#00bfa5] text-[#041527] font-bold flex items-center justify-center shrink-0 text-xs">
                    ✓
                  </span>
                  <span>Silent Install APK &amp; Managed Google Play</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#00bfa5] text-[#041527] font-bold flex items-center justify-center shrink-0 text-xs">
                    ✓
                  </span>
                  <span>Manajemen Struktur Multi-Cabang &amp; RBAC</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#00bfa5] text-[#041527] font-bold flex items-center justify-center shrink-0 text-xs">
                    ✓
                  </span>
                  <span>Blokir Game, Sosmed &amp; Factory Reset</span>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <a
                  href={waEnterpriseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-teal text-white font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2.5"
                >
                  <span>Konsultasi Kebutuhan IT Anda</span>
                  <span aria-hidden="true">→</span>
                </a>
                <Link
                  href="/solusi/pengunci-hp-kredit-cicilan"
                  className="btn-secondary-shimmer px-5 py-3 rounded-lg border border-slate-500/60 bg-white/[0.03] hover:bg-white/[0.08] text-white font-semibold text-sm transition"
                >
                  Lihat Solusi Kredit HP →
                </Link>
              </div>
            </div>

            {/* Right Visual: Simulated Kiosk Mode Screen */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[340px] rounded-[32px] p-3 bg-gradient-to-b from-slate-700 to-slate-900 border border-slate-600 shadow-[0_20px_60px_rgba(0,191,165,0.28)]">
                <div className="rounded-[24px] bg-[#081b31] border border-[#00bfa5]/40 p-5 space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between text-[10px] text-slate-300 border-b border-white/10 pb-2.5">
                    <span className="font-semibold text-[#22ebcb]">KIOSK MODE AKTIF</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                      CABANG JAKARTA
                    </span>
                  </div>

                  <div className="text-center py-1">
                    <p className="text-xs font-bold text-white">
                      Perangkat Operasional Perusahaan
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Hanya aplikasi kerja yang diizinkan oleh Admin IT
                    </p>
                  </div>

                  {/* Allowed Enterprise Apps Grid */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { name: "Aplikasi Kasir POS", status: "Aktif", color: "bg-emerald-500" },
                      { name: "Kurir & Pengiriman", status: "Aktif", color: "bg-sky-500" },
                      { name: "Absensi Karyawan", status: "Aktif", color: "bg-teal-500" },
                      { name: "Katalog & Stok", status: "Aktif", color: "bg-indigo-500" },
                    ].map((app) => (
                      <div
                        key={app.name}
                        className="rounded-xl bg-[#0d2746] border border-white/10 p-3 flex flex-col items-center text-center gap-1.5"
                      >
                        <div className={`w-9 h-9 rounded-xl ${app.color} text-white font-bold flex items-center justify-center text-sm shadow-xs`}>
                          ✓
                        </div>
                        <span className="text-[11px] font-semibold text-white leading-tight">
                          {app.name}
                        </span>
                        <span className="text-[9.5px] text-emerald-300">{app.status}</span>
                      </div>
                    ))}
                  </div>

                  {/* Blocked Policies Indicator */}
                  <div className="rounded-xl bg-[#0c223b] border border-white/10 p-3 text-[11px] space-y-1.5">
                    <div className="flex justify-between text-slate-300">
                      <span>Instalasi Aplikasi Luar / Game:</span>
                      <span className="text-red-400 font-bold">Diblokir</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Pengaturan Sistem &amp; Reset:</span>
                      <span className="text-red-400 font-bold">Terkunci</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ================= USE CASES PERUSAHAAN ================= */}
      <section className="bg-[#f9fbfd] py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-[1140px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              IMPLEMENTASI INDUSTRI
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
              Solusi tepat untuk berbagai divisi operasional
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Retail, F&B & Tablet Kasir (POS)",
                desc: "Ubah tablet Android menjadi mesin kasir atau layar menu digital dengan Single-App Kiosk Mode. Staf tidak dapat keluar dari aplikasi kasir atau mengubah konfigurasi Wi-Fi sembarangan.",
              },
              {
                title: "Logistik, Kurir & Armada Lapangan",
                desc: "Pantau status online perangkat kurir, hemat kuota data internet dengan memblokir aplikasi streaming/game, dan pastikan aplikasi pengiriman selalu dalam versi terbaru.",
              },
              {
                title: "Sales Force, Surveyor & Kolektor",
                desc: "Distribusikan aplikasi katalog, form survey, atau penagihan lapangan dari kantor pusat ke ratusan smartphone cabang hanya dalam hitungan menit melalui Enrollment QR.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs"
              >
                <h3 className="text-lg font-bold text-[#0c1e35]">{card.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ENTERPRISE ================= */}
      <section className="bg-white py-16 sm:py-20 px-5 sm:px-8 border-t border-slate-200/70">
        <div className="max-w-[980px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              FAQ ENTERPRISE MDM
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1e35] mt-3 tracking-tight">
              Pertanyaan Seputar MDM Android Perusahaan
            </h2>
          </div>

          <div className="space-y-3">
            {ENTERPRISE_FAQS.map((item) => (
              <div
                key={item.q}
                className="bg-[#f9fbfd] rounded-xl p-5 border border-slate-200/90"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#0c1e35]">
                  {item.q}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER CTA ================= */}
      <footer className="bg-cta-gradient text-white py-14 px-5 sm:px-8 border-t border-white/10">
        <div className="max-w-[980px] mx-auto text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Kelola ratusan perangkat cabang tanpa repot mulai hari ini
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Diskusikan kebutuhan jumlah perangkat dan skenario Kiosk Mode perusahaan Anda bersama tim teknis Amanin.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={waEnterpriseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-teal text-white font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2"
            >
              <span>Jadwalkan Demo dengan Tim Teknis</span>
              <span>→</span>
            </a>
            <Link
              href="/"
              className="px-6 py-3 rounded-lg border border-slate-500/70 bg-white/[0.03] hover:bg-white/[0.08] text-white font-semibold text-sm transition"
            >
              Kembali ke Halaman Utama
            </Link>
          </div>
          <p className="pt-6 text-xs text-slate-400">
            © {new Date().getFullYear()} Amanin MDM Indonesia (amanin.cloud) — Enterprise Mobile Device Management Platform.
          </p>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
