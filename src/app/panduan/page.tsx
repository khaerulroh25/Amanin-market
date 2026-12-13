import type { Metadata } from "next";
import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const REGISTER_URL = "https://system.kitapantau.com/register";

export const metadata: Metadata = {
  title: "Panduan Kredit HP Aman, Anti-Reset & MDM Android | KitaPantau",
  description:
    "Kumpulan panduan praktis untuk pemilik toko HP, koperasi, leasing, dan tim IT tentang cara mengunci HP kredit jarak jauh, mencegah factory reset, serta penerapan Kiosk Mode Android.",
  alternates: {
    canonical: "https://kitapantau.com/panduan",
  },
  openGraph: {
    title: "Pusat Panduan Kredit HP & MDM Android Indonesia | KitaPantau",
    description:
      "Pelajari strategi bisnis kredit HP anti macet, cara kerja proteksi anti factory reset, dan manajemen perangkat Android perusahaan.",
    url: "https://kitapantau.com/panduan",
    siteName: "KitaPantau MDM Indonesia",
    type: "website",
    locale: "id_ID",
  },
};

const GUIDES = [
  {
    href: "/panduan/apakah-hp-kredit-bisa-di-reset-pabrik",
    category: "FAKTA ANTI-RESET",
    readTime: "5 menit baca",
    title:
      "Apakah HP Kredit Bisa di Reset Pabrik? Ini Fakta & Cara Kerja Anti-Reset",
    desc: "Jawaban tuntas apakah HP cicilan bisa di-reset lewat Pengaturan atau Recovery Mode, beda App Lock biasa vs MDM + Google FRP, serta tips untuk toko HP & pembeli.",
  },
  {
    href: "/panduan/alternatif-payjoy-samsung-finance-toko-hp",
    category: "PERBANDINGAN SOLUSI",
    readTime: "5 menit baca",
    title:
      "Alternatif PayJoy & Samsung Finance+ untuk Toko HP Kredit Mandiri",
    desc: "Perbandingan sistem pengunci kredit HP untuk usaha, perorangan, konter, dan koperasi: dukungan semua merek Android, kendali penuh margin, & biaya mulai Rp10.000/HP.",
  },
  {
    href: "/panduan/cara-mengunci-hp-kredit-jarak-jauh",
    category: "TEKNIS & PROTEKSI",
    readTime: "5 menit baca",
    title: "Cara Mengunci HP Kredit Jarak Jauh (Anti Factory Reset) di Android",
    desc: "Mengapa aplikasi pengunci biasa mudah di-uninstall atau di-reset pabrik? Pelajari cara kerja Android Enterprise Device Owner & Enrollment QR agar unit cicilan benar-benar aman.",
  },
  {
    href: "/panduan/cara-buka-usaha-kredit-hp-aman",
    category: "BISNIS TOKO HP & KOPERASI",
    readTime: "6 menit baca",
    title: "Cara Buka Usaha Kredit HP Aman & Anti Macet untuk Toko dan Pemula",
    desc: "Panduan lengkap dari skema DP ideal, verifikasi identitas pembeli, klausul surat perjanjian kredit, hingga hitungan biaya proteksi HP agar modal jutaan rupiah tetap terjaga.",
  },
];

const SOLUTIONS = [
  {
    href: "/solusi/pengunci-hp-kredit-cicilan",
    label: "SOLUSI PEMBIAYAAN",
    title: "Aplikasi Pengunci HP Kredit & Cicilan",
    desc: "Kunci layar jarak jauh saat angsuran telat & blokir reset pabrik untuk toko HP, koperasi, dan leasing.",
  },
  {
    href: "/solusi/mdm-android-perusahaan",
    label: "SOLUSI ENTERPRISE",
    title: "MDM Android Perusahaan Multi-Cabang",
    desc: "Kelola HP kurir, sales lapangan, distribusi APK otomatis, dan kontrol akses per cabang.",
  },
  {
    href: "/solusi/kiosk-mode-tablet-kasir-pos",
    label: "SOLUSI RETAIL & F&B",
    title: "Kiosk Mode Tablet Kasir POS",
    desc: "Kunci tablet outlet khusus ke aplikasi kasir POS agar staf fokus melayani pelanggan tanpa distraksi.",
  },
];

export default function PanduanHubPage() {
  const jsonLd = {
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
        name: "Pusat Panduan",
        item: "https://kitapantau.com/panduan",
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#061527] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header & Hero */}
      <div className="bg-hero-gradient text-white">
        <header className="relative z-30 max-w-[1240px] mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-4 border-b border-white/[0.07]">
          <Link href="/" aria-label="KitaPantau Beranda">
            <KitaPantauLogo size="md" />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
            </Link>
            <Link
              href="/solusi/pengunci-hp-kredit-cicilan"
              className="hover:text-[#22ebcb] transition"
            >
              Pengunci HP Kredit
            </Link>
            <Link
              href="/solusi/mdm-android-perusahaan"
              className="hover:text-[#22ebcb] transition"
            >
              MDM Perusahaan
            </Link>
            <Link
              href="/solusi/kiosk-mode-tablet-kasir-pos"
              className="hover:text-[#22ebcb] transition"
            >
              Kiosk Mode POS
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

        <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-7 sm:pt-10 pb-14 lg:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
            </Link>
            <span aria-hidden="true">›</span>
            <span className="text-slate-200 font-medium">Pusat Panduan</span>
          </nav>

          <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#22ebcb] text-[11px] font-bold uppercase tracking-wider">
            EDUKASI &amp; PRAKTIK TERBAIK
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 max-w-2xl leading-tight">
            Panduan Kredit HP Aman &amp; Manajemen Perangkat Android
          </h1>
          <p className="text-sm sm:text-base text-slate-300/90 mt-3 max-w-2xl leading-relaxed">
            Artikel praktis untuk membantu toko HP, koperasi, leasing, dan tim
            operasional melindungi aset perangkat Android secara legal, aman,
            dan efisien.
          </p>
        </section>
      </div>

      {/* Guides List */}
      <main className="flex-1 bg-[#f9fbfd] py-14 sm:py-18 px-5 sm:px-8">
        <div className="max-w-[1240px] mx-auto space-y-14">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35] mb-6">
              Panduan Terbaru
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {GUIDES.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 hover:border-[#00bfa5] shadow-[0_6px_24px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_34px_rgba(0,168,150,0.1)] transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#eaf6f6] text-[#0f535c] font-bold uppercase tracking-wider">
                        {guide.category}
                      </span>
                      <span className="text-slate-400 font-medium">
                        {guide.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0c1e35] group-hover:text-[#00897b] transition mt-4 leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {guide.desc}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#00897b]">
                    <span>Baca Panduan Lengkap</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Solution Directory */}
          <div className="pt-4 border-t border-slate-200/80">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35] mb-6">
              Jelajahi Solusi KitaPantau
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SOLUTIONS.map((sol) => (
                <Link
                  key={sol.href}
                  href={sol.href}
                  className="bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-[#00bfa5] transition flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#00897b]">
                      {sol.label}
                    </span>
                    <h3 className="text-base font-bold text-[#0c1e35] mt-2">
                      {sol.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 mt-2 leading-relaxed">
                      {sol.desc}
                    </p>
                  </div>
                  <span className="mt-5 text-xs font-bold text-[#0c1e35]">
                    Lihat Halaman Solusi →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-cta-gradient text-white py-12 px-5 sm:px-8 border-t border-white/10 text-center">
        <div className="max-w-[780px] mx-auto space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold">
            Ingin langsung praktik di perangkat Android Anda?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Coba gratis KitaPantau selama 7 hari (kuota 2 perangkat, tanpa kartu
            kredit).
          </p>
          <div className="pt-1">
            <a
              href={REGISTER_URL}
              className="btn-teal text-white font-semibold text-sm px-6 py-3 rounded-xl inline-flex items-center gap-2"
            >
              <span>Coba Gratis 7 Hari</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
