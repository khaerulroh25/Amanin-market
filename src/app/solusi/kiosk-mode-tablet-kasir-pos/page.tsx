import type { Metadata } from "next";
import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PricingSection } from "@/components/PricingSection";

const REGISTER_URL = "https://system.kitapantau.com/register";

export const metadata: Metadata = {
  title:
    "Kiosk Mode Android untuk Tablet Kasir POS, Cafe & Restoran | KitaPantau",
  description:
    "Kunci tablet Android khusus untuk aplikasi kasir POS (Moka, Majoo, Qasir, Olsera, Pawoon) dengan Kiosk Mode KitaPantau. Blokir YouTube, game, & reset pabrik mulai Rp10.000/tablet/bulan. Coba Gratis 7 Hari!",
  keywords: [
    "kiosk mode android tablet kasir",
    "aplikasi pengunci tablet kasir pos",
    "cara kunci tablet kasir agar tidak buka youtube",
    "kiosk mode android indonesia",
    "mdm tablet restoran dan cafe",
    "kunci 1 aplikasi android tablet kasir",
    "single app kiosk mode android",
    "kunci layar menu digital restoran",
    "KitaPantau MDM",
  ],
  alternates: {
    canonical: "https://kitapantau.com/solusi/kiosk-mode-tablet-kasir-pos",
  },
  openGraph: {
    title: "Kiosk Mode Android untuk Tablet Kasir POS & Outlet F&B | KitaPantau",
    description:
      "Ubah tablet Android outlet menjadi mesin kasir POS khusus yang aman dari penyalahgunaan. Blokir game, media sosial, dan pengaturan sistem jarak jauh.",
    url: "https://kitapantau.com/solusi/kiosk-mode-tablet-kasir-pos",
    siteName: "KitaPantau MDM Indonesia",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "https://kitapantau.com/images/kitapantau-dual-phones.png",
        width: 800,
        height: 945,
        alt: "Kiosk Mode Android untuk Tablet Kasir POS KitaPantau MDM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kiosk Mode Android untuk Tablet Kasir POS | KitaPantau",
    description:
      "Kunci tablet kasir outlet agar hanya bisa membuka aplikasi POS & kerja. Mulai Rp10.000/tablet/bulan, Coba Gratis 7 Hari!",
    images: ["https://kitapantau.com/images/kitapantau-dual-phones.png"],
  },
};

const POS_TRUST_PILLARS = [
  {
    value: "Single / Multi-App",
    label: "Kunci 1 aplikasi POS atau paket aplikasi kasir",
  },
  {
    value: "Auto-Launch",
    label: "Langsung buka aplikasi POS saat tablet menyala",
  },
  {
    value: "Anti-Reset",
    label: "Blokir pengaturan sistem, Wi-Fi & reset pabrik",
  },
  {
    value: "Mulai Rp10.000",
    label: "Per tablet / bulan, tanpa biaya setup",
  },
];

const POS_COMPARISON = [
  {
    aspect: "Penyalahgunaan Saat Jam Kerja",
    badge: "100% Fokus Kasir",
    manual:
      "Kasir sering membuka YouTube, TikTok, atau menginstal game di tablet toko saat outlet sepi.",
    kitapantau:
      "Layar terkunci hanya ke aplikasi Kasir POS & absensi—tombol Home, Play Store, dan browser otomatis diblokir.",
  },
  {
    aspect: "Performa & Kuota Internet Outlet",
    badge: "Hemat Kuota & Stabil",
    manual:
      "Tablet cepat lemot, memori penuh oleh foto/video pribadi, dan kuota Wi-Fi habis dipakai nonton.",
    kitapantau:
      "Tidak ada aplikasi latar belakang yang tidak perlu—tablet kasir tetap ringan, responsif, dan hemat kuota.",
  },
  {
    aspect: "Update Aplikasi di Banyak Outlet",
    badge: "Silent Update Jarak Jauh",
    manual:
      "Harus mengajari staf tiap cabang satu per satu untuk update aplikasi kasir atau instal ulang APK.",
    kitapantau:
      "Push dan update aplikasi POS dari kantor pusat ke puluhan outlet sekaligus secara otomatis.",
  },
  {
    aspect: "Keamanan Aset Tablet Inventaris",
    badge: "Anti-Reset & GPS Aktif",
    manual:
      "Tablet rawan di-reset pabrik, dibawa pulang tanpa izin, atau diubah password Wi-Fi outlet.",
    kitapantau:
      "Reset pabrik & pengaturan sistem terkunci permanen; pemilik bisa mengunci tablet dari jarak jauh kapan saja.",
  },
];

const POS_FAQS = [
  {
    q: "Aplikasi kasir POS apa saja yang kompatibel dengan Kiosk Mode KitaPantau?",
    a: "KitaPantau kompatibel dengan hampir semua aplikasi kasir POS Android dari Google Play Store maupun file APK internal, termasuk Moka POS, Majoo, Qasir, Olsera, Pawoon, Kasir Pintar, ESB POS, iSeller, hingga aplikasi POS buatan internal perusahaan.",
  },
  {
    q: "Apakah tablet masih bisa mencetak struk lewat printer Bluetooth atau Wi-Fi saat Kiosk Mode aktif?",
    a: "Ya, tetap bisa. Anda dapat mengizinkan akses koneksi Bluetooth/Wi-Fi untuk printer thermal dan scanner barcode sambil tetap memblokir menu Pengaturan sistem agar kasir tidak mengubah konfigurasi sembarangan.",
  },
  {
    q: "Bagaimana jika kasir butuh membuka lebih dari 1 aplikasi (misal POS + GrabFood/GoBiz + Absensi)?",
    a: "Gunakan Multi-App Kiosk Mode. Admin cukup memilih daftar aplikasi yang diizinkan (whitelist), misalnya aplikasi POS, GoBiz/GrabMerchant, dan Absensi. Semua aplikasi lain termasuk WhatsApp pribadi, YouTube, dan game tetap tersembunyi.",
  },
  {
    q: "Bagaimana jika tablet ingin dipindahkan atau dilepas dari Kiosk Mode suatu saat nanti?",
    a: "Pemilik atau Admin IT cukup mengganti policy atau melepas perangkat dari dashboard web KitaPantau secara jarak jauh. Tablet akan langsung kembali ke mode Android normal dalam hitungan detik.",
  },
];

export default function KioskModePosPage() {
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
          name: "Solusi MDM Perusahaan",
          item: "https://kitapantau.com/solusi/mdm-android-perusahaan",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Kiosk Mode Tablet Kasir POS",
          item: "https://kitapantau.com/solusi/kiosk-mode-tablet-kasir-pos",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "KitaPantau Kiosk Mode — Pengunci Tablet Kasir POS Android",
      url: "https://kitapantau.com/solusi/kiosk-mode-tablet-kasir-pos",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, Web",
      description:
        "Solusi Kiosk Mode Android untuk mengunci tablet kasir POS, self-order kiosk, dan layar menu digital di cafe, restoran, dan outlet retail multi-cabang.",
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "10000",
        highPrice: "12000",
        priceCurrency: "IDR",
        offerCount: "2",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: POS_FAQS.map((item) => ({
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
        <header className="relative z-30 max-w-[1240px] mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-4 border-b border-white/[0.07]">
          <Link href="/" aria-label="KitaPantau Beranda" className="shrink-0">
            <KitaPantauLogo size="md" />
          </Link>

          <nav
            aria-label="Navigasi Halaman"
            className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300"
          >
            <a href="#perbandingan" className="hover:text-[#22ebcb] transition">
              Perbandingan
            </a>
            <a href="#skenario" className="hover:text-[#22ebcb] transition">
              Skenario Outlet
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
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-2 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
            </Link>
            <span aria-hidden="true">›</span>
            <Link
              href="/solusi/mdm-android-perusahaan"
              className="hover:text-[#22ebcb] transition"
            >
              MDM Perusahaan
            </Link>
            <span aria-hidden="true">›</span>
            <span className="text-slate-200 font-medium">
              Kiosk Mode Tablet Kasir POS
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-[#22ebcb]">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#22ebcb]"
                  aria-hidden="true"
                />
                <span>Solusi Cafe, Restoran, Retail &amp; Franchise</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[44px] font-extrabold tracking-tight leading-[1.14]">
                Kiosk Mode Android untuk{" "}
                <span className="text-[#22ebcb]">Tablet Kasir POS</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] text-slate-300/90 leading-relaxed max-w-xl">
                Ubah tablet Android biasa menjadi mesin kasir khusus yang bebas
                distraksi. Kunci layar hanya ke aplikasi POS pilihan Anda,
                blokir YouTube &amp; game, dan kelola puluhan outlet dari satu
                dashboard.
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
                  Gratis 7 hari • Kuota 2 tablet • Tanpa kartu kredit
                </p>
              </div>
            </div>

            {/* Right Visual: Simulated Tablet POS Kiosk */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[390px] rounded-[26px] p-3 bg-gradient-to-b from-slate-700 to-slate-900 border border-slate-600 shadow-[0_24px_60px_rgba(0,191,165,0.24)]">
                <div className="rounded-[18px] bg-[#081b31] border border-[#00bfa5]/40 p-5 space-y-4">
                  <div className="flex items-center justify-between text-[10.5px] border-b border-white/10 pb-2.5">
                    <span className="font-bold text-[#22ebcb]">
                      ● SINGLE-APP KIOSK POS
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                      OUTLET KEMANG
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#0d2746] border border-white/10 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-white">
                          Kasir POS Aktif
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Auto-launch • Printer Thermal Terhubung
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#00bfa5] text-[#041527] text-[10px] font-extrabold">
                        TERKUNCI
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1 text-center text-[10.5px]">
                      <div className="rounded-lg bg-white/[0.05] p-2.5">
                        <span className="block text-slate-400">Transaksi</span>
                        <span className="font-extrabold text-white text-sm">
                          148
                        </span>
                      </div>
                      <div className="rounded-lg bg-white/[0.05] p-2.5">
                        <span className="block text-slate-400">Baterai</span>
                        <span className="font-extrabold text-emerald-300 text-sm">
                          94%
                        </span>
                      </div>
                      <div className="rounded-lg bg-white/[0.05] p-2.5">
                        <span className="block text-slate-400">Status</span>
                        <span className="font-extrabold text-[#22ebcb] text-sm">
                          Online
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#0c223b] border border-white/10 p-3 text-[11px] space-y-1.5">
                    <div className="flex justify-between text-slate-300">
                      <span>YouTube, TikTok, Game &amp; Browser:</span>
                      <span className="text-rose-400 font-bold">Diblokir</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Tombol Keluar &amp; Reset Pabrik:</span>
                      <span className="text-rose-400 font-bold">Nonaktif</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Pillar Trust Bar */}
          <div className="mt-12 lg:mt-14 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              {POS_TRUST_PILLARS.map((pillar) => (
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

      {/* ================= BEFORE VS AFTER SPLIT CARDS ================= */}
      <section
        id="perbandingan"
        className="bg-white py-16 sm:py-22 px-5 sm:px-8"
      >
        <div className="max-w-[1080px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              PERBANDINGAN OUTLET
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
              Tablet Kasir Biasa vs Kiosk Mode KitaPantau
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
              Hentikan kebocoran produktivitas dan gangguan operasional di meja
              kasir outlet Anda.
            </p>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <div
              className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-slate-200 shadow-[0_10px_28px_rgba(15,23,42,0.14)] text-xs font-black tracking-wider text-[#0c1e35] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 select-none"
              aria-hidden="true"
            >
              VS
            </div>

            {/* Left Card: Tablet Biasa */}
            <div className="rounded-3xl border border-slate-200/95 bg-slate-50/90 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-rose-600 text-[10.5px] font-bold uppercase tracking-wider mb-4">
                  ✕ Tablet Tanpa Kiosk Mode
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-700">
                  Tablet Android Biasa
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Bebas dipakai membuka aplikasi pribadi saat pemilik tidak di
                  tempat.
                </p>

                <div className="mt-6 divide-y divide-slate-200/80 border-t border-slate-200/80">
                  {POS_COMPARISON.map((row) => (
                    <div key={row.aspect} className="py-4">
                      <h4 className="text-sm font-bold text-slate-700">
                        {row.aspect}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-slate-500 mt-1 leading-relaxed">
                        {row.manual}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Card: Kiosk Mode KitaPantau */}
            <div className="rounded-3xl bg-[#07182d] text-white p-6 sm:p-8 border-2 border-[#00bfa5] shadow-[0_24px_60px_rgba(0,168,150,0.2)] relative overflow-hidden flex flex-col justify-between">
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 rounded-full bg-[#00bfa5] text-[#041527] text-[10.5px] font-extrabold uppercase tracking-wider mb-4">
                  ✓ Direkomendasikan
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  Kiosk Mode KitaPantau
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Tablet khusus operasional outlet yang stabil dan mudah
                  dikontrol.
                </p>

                <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
                  {POS_COMPARISON.map((row) => (
                    <div key={row.aspect} className="py-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-white">
                          {row.aspect}
                        </h4>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#00bfa5]/15 border border-[#00bfa5]/35 text-[#22ebcb] text-[10.5px] font-bold">
                          {row.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-300/95 mt-1.5 leading-relaxed">
                        {row.kitapantau}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-6">
                <a
                  href={REGISTER_URL}
                  className="btn-teal w-full text-white font-semibold text-sm px-5 py-3.5 rounded-xl inline-flex items-center justify-center gap-2"
                >
                  <span>Coba Gratis 7 Hari</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SKENARIO PENGGUNAAN ================= */}
      <section
        id="skenario"
        className="bg-security-gradient text-white py-16 sm:py-20 px-5 sm:px-8 border-t border-white/10"
      >
        <div className="max-w-[1140px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#22ebcb] text-[11px] font-bold uppercase tracking-wider">
              COCOK UNTUK BERBAGAI KEBUTUHAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-3.5 tracking-tight">
              Satu sistem untuk seluruh layar operasional toko Anda
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Mesin Kasir POS Cafe & Restoran",
                desc: "Kunci tablet kasir ke aplikasi POS (Moka, Majoo, Qasir, Olsera, ESB) + aplikasi ojek online agar pelayanan antrean tetap cepat tanpa distraksi.",
              },
              {
                title: "Self-Order Kiosk & Menu Digital",
                desc: "Tampilkan buku menu digital atau halaman pemesanan mandiri layar penuh tanpa tombol navigasi keluar dan tetap menyala selama jam operasional.",
              },
              {
                title: "Tablet Absensi & Antrean Klinik",
                desc: "Jadikan tablet di pintu masuk kantor atau klinik khusus untuk scan absensi karyawan, form tamu digital, atau mesin nomor antrean.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#0b2239]/90 border border-[#1c4063] p-6 space-y-2.5"
              >
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HARGA & PAKET ================= */}
      <PricingSection />

      {/* ================= FAQ ================= */}
      <section
        id="faq"
        className="bg-[#f9fbfd] py-16 sm:py-20 px-5 sm:px-8 border-t border-slate-200/70"
      >
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-8 space-y-4">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              FAQ KIOSK MODE POS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1e35] tracking-tight leading-tight">
              Pertanyaan seputar Kiosk Mode tablet kasir
            </h2>
            <p className="text-xs text-slate-500">
              Butuh panduan setup untuk tablet outlet Anda? Gunakan ikon chat
              WhatsApp di pojok kanan bawah layar.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {POS_FAQS.map((item, idx) => (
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
      <footer className="bg-cta-gradient text-white py-16 px-5 sm:px-8 border-t border-white/10">
        <div className="max-w-[920px] mx-auto text-center space-y-5">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#22ebcb] text-[11px] font-bold uppercase tracking-wider">
            GRATIS 7 HARI • TANPA KARTU KREDIT
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Amankan seluruh tablet kasir outlet Anda hari ini
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Pasang Kiosk Mode dalam 2 menit via Scan QR dan coba gratis di 2
            tablet selama 7 hari.
          </p>
          <div className="pt-2">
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
              href="/solusi/mdm-android-perusahaan"
              className="hover:text-[#22ebcb] transition"
            >
              MDM Android Perusahaan
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              •
            </span>
            <Link
              href="/solusi/pengunci-hp-kredit-cicilan"
              className="hover:text-[#22ebcb] transition"
            >
              Pengunci HP Kredit &amp; Cicilan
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
