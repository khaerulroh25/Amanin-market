import type { Metadata } from "next";
import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PricingSection } from "@/components/PricingSection";

const REGISTER_URL = "https://system.kitapantau.com/register";

export const metadata: Metadata = {
  title:
    "MDM Android Perusahaan & Kiosk Mode Multi-Cabang (Mulai Rp10.000) | KitaPantau",
  description:
    "Platform MDM Android Indonesia untuk perusahaan multi-cabang mulai Rp10.000/HP/bulan. Kunci tablet kasir POS (Kiosk Mode), kurir, sales & silent install APK. Coba Gratis 7 Hari!",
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
    "KitaPantau MDM",
  ],
  alternates: {
    canonical: "https://kitapantau.com/solusi/mdm-android-perusahaan",
  },
  openGraph: {
    title: "MDM Android Perusahaan & Kiosk Mode Multi-Cabang | KitaPantau",
    description:
      "Kelola ratusan hingga ribuan smartphone & tablet operasional kantor di seluruh cabang. Terapkan Kiosk Mode, silent install APK, dan pantau real-time mulai Rp10.000/device/bulan.",
    url: "https://kitapantau.com/solusi/mdm-android-perusahaan",
    siteName: "KitaPantau MDM Indonesia",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "https://kitapantau.com/images/kitapantau-dual-phones.png",
        width: 800,
        height: 945,
        alt: "KitaPantau MDM Android untuk Perusahaan Multi-Cabang",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MDM Android Perusahaan & Kiosk Mode Multi-Cabang | KitaPantau",
    description:
      "Kiosk Mode kasir POS, kontrol HP kurir & sales lapangan, serta distribusi APK otomatis di seluruh cabang. Coba Gratis 7 Hari!",
    images: ["https://kitapantau.com/images/kitapantau-dual-phones.png"],
  },
};

const TRUST_PILLARS = [
  {
    value: "Kiosk Mode",
    label: "Kunci 1 atau beberapa aplikasi kerja",
  },
  {
    value: "Silent Install",
    label: "Distribusi APK & Google Play otomatis",
  },
  {
    value: "Multi-Cabang",
    label: "Hak akses terpisah untuk tiap cabang",
  },
  {
    value: "Mulai Rp10.000",
    label: "Biaya transparan per perangkat / bulan",
  },
];

const INDUSTRY_CASES = [
  {
    badge: "RETAIL & F&B",
    title: "Tablet Kasir POS & Layar Menu Digital",
    desc: "Ubah tablet Android menjadi mesin kasir khusus dengan Single-App Kiosk Mode. Staf tidak bisa keluar dari aplikasi kasir, membuka YouTube/game, atau mengubah pengaturan Wi-Fi.",
    href: "/solusi/kiosk-mode-tablet-kasir-pos",
    linkLabel: "Pelajari Kiosk Mode Kasir POS →",
  },
  {
    badge: "LOGISTIK & EKSPEDISI",
    title: "HP Kurir, Driver & Tim Lapangan",
    desc: "Pantau lokasi GPS & status online perangkat tim lapangan secara real-time, hemat kuota internet dengan memblokir media sosial & streaming, serta pastikan aplikasi pengiriman selalu versi terbaru.",
    href: "#harga",
    linkLabel: "Lihat Paket Bundling Perusahaan →",
  },
  {
    badge: "DISTRIBUSI & SALES",
    title: "Sales Force, Surveyor & Kolektor",
    desc: "Pasang aplikasi katalog, formulir survei, atau aplikasi sales (SFA) ke ratusan perangkat cabang dalam hitungan menit lewat Enrollment QR. Kunci perangkat seketika jika hilang atau karyawan sudah tidak bertugas.",
    href: REGISTER_URL,
    linkLabel: "Coba Gratis di 2 Perangkat →",
    external: true,
  },
];

const GOVERNANCE_ITEMS = [
  {
    title: "Role-Based Access Control (RBAC) Multi-Cabang",
    desc: "Admin pusat dapat memantau seluruh perangkat di semua cabang, sementara admin cabang atau kepala toko hanya memiliki akses ke unit di lokasi masing-masing.",
  },
  {
    title: "Proteksi Aset & Anti Factory Reset",
    desc: "Perangkat inventaris kantor terlindungi dari reset paksa, instalasi APK tidak resmi, dan pengalihan atau penyalahgunaan perangkat—lengkap dengan pelacakan lokasi aktif.",
  },
  {
    title: "Audit Log Aktivitas & Kebijakan Real-Time",
    desc: "Setiap perubahan kebijakan (policy), pengiriman perintah kunci/buka layar, hingga distribusi aplikasi tercatat rapi untuk kebutuhan kepatuhan dan audit IT internal.",
  },
];

const ENTERPRISE_FAQS = [
  {
    q: "Apa itu fitur Kiosk Mode pada KitaPantau MDM?",
    a: "Kiosk Mode memungkinkan perusahaan mengunci smartphone atau tablet Android agar hanya dapat membuka satu aplikasi tertentu (Single-App Kiosk, misalnya aplikasi Kasir POS atau Absensi) atau beberapa aplikasi kerja pilihan (Multi-App Kiosk). Karyawan tidak dapat membuka pengaturan sistem, browser umum, media sosial, atau menginstal game.",
  },
  {
    q: "Bagaimana cara update aplikasi internal (APK) ke ratusan perangkat di berbagai cabang?",
    a: "Admin IT cukup mengunggah file APK perusahaan atau memilih aplikasi dari Managed Google Play di dashboard KitaPantau. Aplikasi akan terpasang dan diperbarui otomatis (silent install) di seluruh perangkat cabang yang dituju tanpa perlu menarik perangkat dari staf lapangan.",
  },
  {
    q: "Apakah setiap cabang bisa memiliki admin dan kebijakan perangkat yang berbeda?",
    a: "Ya. KitaPantau memiliki fitur Master Cabang & Role-Based Access Control (RBAC). Admin pusat dapat memantau seluruh cabang, sementara admin cabang hanya dapat melihat dan mengelola perangkat di cabangnya masing-masing.",
  },
  {
    q: "Apakah KitaPantau dapat mencegah perangkat kantor dibawa pulang atau disalahgunakan?",
    a: "Sangat bisa. Seluruh perangkat operasional diproteksi dari factory reset tanpa izin, dilengkapi pelacakan lokasi GPS & status online/offline, riwayat aktivitas (Audit Log), serta fitur penguncian layar jarak jauh apabila perangkat hilang atau disalahgunakan.",
  },
  {
    q: "Apakah perusahaan bisa mencoba dulu sebelum berlangganan banyak perangkat?",
    a: "Bisa. Anda dapat langsung mendaftar program Coba Gratis 7 Hari (kuota 2 perangkat, tanpa kartu kredit) untuk menguji Kiosk Mode, distribusi aplikasi, dan panel multi-cabang pada perangkat Android Anda sendiri.",
  },
];

export default function MdmPerusahaanPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Beranda",
          item: "https://kitapantau.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "MDM Android Perusahaan & Kiosk Mode",
          item: "https://kitapantau.com/solusi/mdm-android-perusahaan",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "KitaPantau Enterprise MDM — Kiosk Mode & Manajemen Perangkat Multi-Cabang",
      url: "https://kitapantau.com/solusi/mdm-android-perusahaan",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, Web",
      description:
        "Platform Enterprise Mobile Device Management (MDM) di Indonesia untuk manajemen smartphone dan tablet operasional perusahaan, Kiosk Mode kasir POS, kurir logistik, dan tim sales multi-cabang.",
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "10000",
        highPrice: "12000",
        priceCurrency: "IDR",
        offerCount: "2",
        availability: "https://schema.org/InStock",
        description:
          "Non-Bundling Rp12.000/device/bulan (tanpa minimum) dan Bundling Rp10.000/device/bulan (min. 50 device). Tersedia Coba Gratis 7 Hari.",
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

      {/* ================= 1. HERO + NAVBAR + TRUST BAR ================= */}
      <div className="bg-hero-gradient text-white relative overflow-hidden">
        <header className="relative z-30 max-w-[1240px] mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-4 border-b border-white/[0.07]">
          <Link href="/" aria-label="KitaPantau Beranda" className="shrink-0">
            <KitaPantauLogo size="md" />
          </Link>

          <nav
            aria-label="Navigasi Halaman"
            className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300"
          >
            <a href="#industri" className="hover:text-[#22ebcb] transition">
              Industri
            </a>
            <a href="#tata-kelola" className="hover:text-[#22ebcb] transition">
              Keamanan IT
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
            className="btn-teal text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg inline-flex items-center gap-2"
          >
            <span>Coba Gratis</span>
            <span aria-hidden="true">→</span>
          </a>
        </header>

        <section className="relative z-20 max-w-[1240px] mx-auto px-5 sm:px-8 pt-7 sm:pt-10 pb-14 lg:pb-16">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex items-center gap-2 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
            </Link>
            <span aria-hidden="true">›</span>
            <span className="text-slate-200 font-medium">
              MDM Android Perusahaan &amp; Kiosk Mode
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-[#22ebcb]">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#22ebcb]"
                  aria-hidden="true"
                />
                <span>Solusi Enterprise, Retail, Logistik &amp; Multi-Cabang</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[42px] font-extrabold tracking-tight leading-[1.14]">
                MDM Android Perusahaan &amp;{" "}
                <span className="text-[#22ebcb]">
                  Kiosk Mode Multi-Cabang
                </span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] text-slate-300/90 leading-relaxed max-w-xl">
                Pastikan seluruh smartphone dan tablet inventaris kantor
                digunakan 100% untuk kerja. Kunci tampilan Kiosk Mode,
                distribusikan APK otomatis, dan pantau ratusan perangkat cabang
                dari satu dashboard.
              </p>

              <div className="pt-1 space-y-3">
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={REGISTER_URL}
                    className="btn-teal text-white font-semibold text-sm px-6 py-3.5 rounded-xl inline-flex items-center gap-2.5"
                  >
                    <span>Coba Gratis 7 Hari</span>
                    <span aria-hidden="true">→</span>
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

            {/* Right Visual: KitaPantau Enterprise Dashboard & Device Mockup */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[620px] select-none">
                <div
                  className="pointer-events-none absolute -inset-4 rounded-full opacity-55 blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle at 55% 52%, rgba(0, 191, 165, 0.34), rgba(2, 132, 199, 0.14) 60%, transparent 82%)",
                  }}
                />
                <img
                  src="/images/kitapantau-enterprise-hero.png"
                  alt="Dashboard MDM Android Perusahaan KitaPantau Multi-Cabang di Laptop dan Smartphone"
                  className="relative z-10 w-full h-auto block drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
                  draggable={false}
                />

                {/* Animated Floating Security Lock Badge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[43%] right-[1.5%] sm:right-[2%] z-20 flex items-center justify-center"
                >
                  <span className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-emerald-400/50 bg-emerald-400/15 animate-security-ripple" />
                  <span className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#22ebcb]/45 bg-[#22ebcb]/10 animate-security-ripple-delayed" />
                  <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#22c55e] via-[#10b981] to-[#059669] border-2 border-white/90 shadow-[0_0_26px_rgba(16,185,129,0.75)] flex items-center justify-center animate-shield-float">
                    <svg
                      className="w-6 h-6 sm:w-7 sm:h-7 text-white drop-shadow-xs"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Zm3 8.73V17a1 1 0 1 1-2 0v-1.27a2 2 0 1 1 2 0Z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Pillar Trust Bar */}
          <div className="mt-12 lg:mt-14 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              {TRUST_PILLARS.map((pillar) => (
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

      {/* ================= 2. USE CASES INDUSTRI ================= */}
      <section id="industri" className="bg-[#f9fbfd] py-16 sm:py-22 px-5 sm:px-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              IMPLEMENTASI INDUSTRI
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
              Solusi tepat untuk setiap divisi operasional Anda
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
              Dari meja kasir outlet F&amp;B hingga ratusan kurir lapangan,
              seluruh perangkat Android perusahaan terkendali dari satu panel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INDUSTRY_CASES.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/85 shadow-[0_6px_24px_rgba(15,23,42,0.03)] hover:border-[#00bfa5]/60 transition flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#eaf6f6] text-[#0f535c] text-[10.5px] font-bold uppercase tracking-wider">
                    {card.badge}
                  </span>
                  <h3 className="text-lg font-bold text-[#0c1e35] mt-3.5 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 mt-2.5 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  {card.external ? (
                    <a
                      href={card.href}
                      className="text-xs sm:text-sm font-bold text-[#00897b] hover:text-[#0f535c] transition"
                    >
                      {card.linkLabel}
                    </a>
                  ) : (
                    <Link
                      href={card.href}
                      className="text-xs sm:text-sm font-bold text-[#00897b] hover:text-[#0f535c] transition"
                    >
                      {card.linkLabel}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3. DARK VISUAL ANCHOR: TATA KELOLA & KEAMANAN IT ================= */}
      <section
        id="tata-kelola"
        className="bg-security-gradient text-white py-16 sm:py-22 px-5 sm:px-8 border-t border-white/10"
      >
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-8 space-y-4">
            <span className="inline-block px-4 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#22ebcb] text-[11px] font-bold uppercase tracking-wider">
              TATA KELOLA IT ENTERPRISE
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold tracking-tight leading-tight">
              Kelola 5 hingga ribuan perangkat tanpa menambah beban tim IT
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-300/90 leading-relaxed">
              Pemasangan perangkat baru hanya membutuhkan 2 menit via Enrollment
              QR. Begitu tersambung ke internet, kebijakan keamanan dan aplikasi
              kerja langsung terpasang otomatis.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {GOVERNANCE_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#0b2239]/90 border border-[#1c4063] hover:border-[#00bfa5]/50 p-6 transition flex items-start gap-4"
              >
                <span className="w-10 h-10 rounded-xl bg-[#00bfa5]/15 border border-[#00bfa5]/35 text-[#22ebcb] font-extrabold text-sm flex items-center justify-center shrink-0">
                  0{idx + 1}
                </span>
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

      {/* ================= 4. HARGA & PAKET ================= */}
      <PricingSection />

      {/* ================= 5. FAQ 2-KOLOM ================= */}
      <section
        id="faq"
        className="bg-[#f9fbfd] py-16 sm:py-22 px-5 sm:px-8 border-t border-slate-200/70"
      >
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-8 space-y-4">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              FAQ ENTERPRISE MDM
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1e35] tracking-tight leading-tight">
              Pertanyaan seputar MDM Android Perusahaan
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pelajari cara kerja Kiosk Mode, distribusi APK, dan pengelolaan
              hak akses multi-cabang di KitaPantau.
            </p>
            <p className="text-xs text-slate-500 pt-1">
              Ingin konsultasi penerapan untuk perusahaan Anda? Gunakan tombol
              chat WhatsApp di pojok kanan bawah layar Anda.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {ENTERPRISE_FAQS.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group bg-white rounded-xl border border-slate-200/90 open:border-[#00bfa5]/60 open:shadow-[0_10px_28px_rgba(0,168,150,0.08)] transition-all"
              >
                <summary className="list-none cursor-pointer p-5 flex items-center justify-between gap-4 text-sm sm:text-[15px] font-bold text-[#0c1e35] select-none">
                  <span>{item.q}</span>
                  <span className="shrink-0 w-7 h-7 rounded-lg bg-slate-100 group-open:bg-[#eaf6f6] text-slate-500 group-open:text-[#00897b] flex items-center justify-center transition text-xs">
                    ▼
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
            Kelola ratusan perangkat cabang lebih aman mulai hari ini
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Daftar sekarang dan uji langsung Kiosk Mode serta distribusi
            aplikasi di 2 perangkat Android kantor Anda secara gratis.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <a
              href={REGISTER_URL}
              className="btn-teal text-white font-semibold text-sm px-7 py-3.5 rounded-xl inline-flex items-center gap-2"
            >
              <span>Coba Gratis 7 Hari</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <Link
              href="/solusi/pengunci-hp-kredit-cicilan"
              className="hover:text-[#22ebcb] transition"
            >
              Pengunci HP Kredit &amp; Cicilan
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              •
            </span>
            <Link
              href="/solusi/kiosk-mode-tablet-kasir-pos"
              className="hover:text-[#22ebcb] transition"
            >
              Kiosk Mode Tablet Kasir POS
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              •
            </span>
            <Link href="/panduan" className="hover:text-[#22ebcb] transition">
              Pusat Panduan
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              •
            </span>
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
            </Link>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
