import type { Metadata } from "next";
import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const REGISTER_URL = "https://system.kitapantau.com/register";

export const metadata: Metadata = {
  title:
    "Cara Mengunci HP Kredit Jarak Jauh (Anti Factory Reset) di Android | KitaPantau",
  description:
    "Panduan lengkap cara mengunci HP kredit & cicilan jarak jauh yang tidak bisa di-reset pabrik. Pelajari cara kerja Android Enterprise Device Owner, setup QR 2 menit, & pelepasan saat lunas.",
  keywords: [
    "cara mengunci hp kredit jarak jauh",
    "cara kunci hp cicilan yang telat bayar",
    "cara blokir factory reset hp kredit",
    "aplikasi pengunci hp kredit anti reset",
    "cara kerja android enterprise device owner",
    "kunci layar hp cicilan jarak jauh",
    "KitaPantau MDM",
  ],
  alternates: {
    canonical: "https://kitapantau.com/panduan/cara-mengunci-hp-kredit-jarak-jauh",
  },
  openGraph: {
    title: "Cara Mengunci HP Kredit Jarak Jauh (Anti Factory Reset) | KitaPantau",
    description:
      "Kenapa aplikasi lock biasa gagal saat di-reset pabrik? Simak langkah praktis mengaktifkan proteksi anti-reset berbasis Android Enterprise untuk toko HP & koperasi.",
    url: "https://kitapantau.com/panduan/cara-mengunci-hp-kredit-jarak-jauh",
    siteName: "KitaPantau MDM Indonesia",
    type: "article",
    locale: "id_ID",
  },
};

const ARTICLE_FAQS = [
  {
    q: "Apakah HP yang sedang offline bisa langsung terkunci?",
    a: "Perintah kunci dikirim dari server KitaPantau dan tersimpan dalam antrean. Begitu HP pembeli menyalakan data seluler atau tersambung ke Wi-Fi, layar HP akan langsung terkunci otomatis dalam hitungan detik.",
  },
  {
    q: "Apakah pembeli bisa mematikan mode pesawat atau mencabut SIM agar tidak terlacak?",
    a: "Pada kebijakan keamanan KitaPantau, pengaturan jaringan dan reset pabrik dikunci di level sistem Android sehingga pembeli tidak dapat mengakali sistem lewat menu Pengaturan atau tombol reset paksa.",
  },
  {
    q: "Apakah cara ini legal dan tidak melanggar privasi pembeli?",
    a: "Legal selama dicantumkan secara terbuka di surat perjanjian cicilan yang disetujui pembeli saat serah terima unit. Sistem MDM KitaPantau tidak dapat melihat isi chat WhatsApp, galeri foto, maupun kontak pribadi pembeli.",
  },
];

export default function CaraMengunciHpKreditPage() {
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
          name: "Panduan",
          item: "https://kitapantau.com/panduan",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Cara Mengunci HP Kredit Jarak Jauh",
          item: "https://kitapantau.com/panduan/cara-mengunci-hp-kredit-jarak-jauh",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Cara Mengunci HP Kredit Jarak Jauh (Anti Factory Reset) di Android",
      description:
        "Panduan teknis dan praktis cara mengunci HP kredit jarak jauh menggunakan Android Enterprise Device Owner agar tidak bisa di-reset pabrik oleh pembeli.",
      author: {
        "@type": "Organization",
        name: "Tim KitaPantau MDM Indonesia",
        url: "https://kitapantau.com",
      },
      publisher: {
        "@type": "Organization",
        name: "KitaPantau",
        logo: {
          "@type": "ImageObject",
          url: "https://kitapantau.com/favicon.png",
        },
      },
      datePublished: "2026-12-05",
      dateModified: "2026-12-05",
      mainEntityOfPage:
        "https://kitapantau.com/panduan/cara-mengunci-hp-kredit-jarak-jauh",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ARTICLE_FAQS.map((item) => ({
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

      {/* Header */}
      <div className="bg-hero-gradient text-white">
        <header className="relative z-30 max-w-[1240px] mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-4 border-b border-white/[0.07]">
          <Link href="/" aria-label="KitaPantau Beranda">
            <KitaPantauLogo size="md" />
          </Link>
          <div className="flex items-center gap-5">
            <Link
              href="/panduan"
              className="hidden sm:inline-block text-xs font-medium text-slate-300 hover:text-[#22ebcb] transition"
            >
              ← Semua Panduan
            </Link>
            <a
              href={REGISTER_URL}
              className="btn-teal text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg inline-flex items-center gap-2"
            >
              <span>Coba Gratis</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </header>

        <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-7 sm:pt-10 pb-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
            </Link>
            <span aria-hidden="true">›</span>
            <Link href="/panduan" className="hover:text-[#22ebcb] transition">
              Panduan
            </Link>
            <span aria-hidden="true">›</span>
            <span className="text-slate-200 font-medium">
              Cara Mengunci HP Kredit Jarak Jauh
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mb-4">
            <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#22ebcb] font-bold uppercase tracking-wider text-[10.5px]">
              TEKNIS &amp; PROTEKSI
            </span>
            <span>Diperbarui 5 Desember 2026 • 5 menit baca</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight max-w-3xl">
            Cara Mengunci HP Kredit Jarak Jauh (Anti Factory Reset) di Android
          </h1>
          <p className="text-sm sm:text-base text-slate-300/90 mt-4 leading-relaxed max-w-3xl">
            Banyak pemilik toko HP dan koperasi kecewa saat memakai aplikasi
            pengunci biasa dari Play Store karena mudah dihapus atau di-reset
            pabrik oleh pembeli. Berikut penjelasan teknis sekaligus langkah
            resmi mengunci HP cicilan yang benar-benar tahan reset.
          </p>
        </section>
      </div>

      {/* Article Body */}
      <main className="flex-1 bg-white py-12 sm:py-16 px-5 sm:px-8">
        <article className="max-w-[820px] mx-auto space-y-10 text-slate-700 leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-3.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
              1. Mengapa Aplikasi Pengunci Biasa Gagal Mencegah Kredit Macet?
            </h2>
            <p className="text-sm sm:text-[15px]">
              Aplikasi pengunci layar biasa (App Lock) hanya berjalan sebagai
              aplikasi pengguna standar di Android. Pembeli yang berniat buruk
              bisa meloloskan diri dengan sangat mudah melalui tiga celah:
            </p>
            <ul className="space-y-2.5 text-sm sm:text-[15px] pl-5 list-disc">
              <li>
                <strong>Uninstall langsung atau Force Stop</strong> dari menu
                Pengaturan → Aplikasi.
              </li>
              <li>
                <strong>Factory Reset (Reset Pabrik)</strong> dari menu
                Pengaturan atau tombol kombinasi <em>Recovery Mode</em>, yang
                langsung menghapus semua aplikasi biasa.
              </li>
              <li>
                <strong>Safe Mode Android</strong>, yang menonaktifkan seluruh
                aplikasi pihak ketiga sementara hingga berhasil dihapus.
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
              2. Solusi Resmi: Android Enterprise Device Owner (MDM)
            </h2>
            <p className="text-sm sm:text-[15px]">
              Agar kunci tidak bisa dibobol maupun di-reset pabrik, proteksi
              harus dipasang di level sistem operasi menggunakan{" "}
              <strong>Android Enterprise (Google AMAPI)</strong> dalam mode{" "}
              <em>Device Owner</em>—teknologi yang sama dengan yang dipakai
              perusahaan pembiayaan besar dan korporasi global.
            </p>
            <div className="rounded-2xl bg-[#f0fdfa] border border-[#bce3e0] p-5 text-xs sm:text-sm text-[#0f535c] space-y-2">
              <p className="font-bold text-[#0c1e35]">
                Apa yang dikunci di level sistem saat pakai MDM KitaPantau?
              </p>
              <p>
                Menu Reset Pabrik dinonaktifkan permanen, USB Debugging /
                ADB diblokir, penambahan akun pengguna baru dibatasi, dan layar
                bisa masuk ke mode kunci penuh (<em>Kiosk Lockdown</em>) kapan
                saja dari dashboard web admin.
              </p>
            </div>
          </section>

          {/* Section 3: 4 Steps */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
              3. Langkah-Langkah Mengunci HP Kredit Jarak Jauh dengan KitaPantau
            </h2>
            <div className="space-y-4">
              {[
                {
                  num: "01",
                  title: "Siapkan HP Android dalam Kondisi Baru / Fresh Reset",
                  text: "Pastikan HP yang akan diserahkan ke pembeli berada di layar selamat datang awal (sebelum masuk ke Homescreen). Mode Device Owner hanya bisa diaktifkan saat setup awal agar proteksinya tertanam di sistem.",
                },
                {
                  num: "02",
                  title: "Ketuk Layar 6x & Scan QR Enrollment (Cukup 2 Menit)",
                  text: "Ketuk area kosong layar selamat datang 6 kali berturut-turut hingga pemindai QR muncul, sambungkan ke Wi-Fi toko, lalu scan QR Code dari dashboard KitaPantau Anda. Proteksi anti-reset langsung aktif otomatis.",
                },
                {
                  num: "03",
                  title: "Kunci Layar 1 Klik Saat Angsuran Melewati Jatuh Tempo",
                  text: "Jika pembeli menunggak, buka dashboard KitaPantau dari HP atau laptop admin lalu ubah kebijakan unit ke mode Gagal Bayar / Kunci. Layar HP pembeli otomatis terkunci penuh dan menampilkan info tagihan serta kontak admin toko.",
                },
                {
                  num: "04",
                  title: "Buka Seketika Saat Bayar & Lepas Permanen Saat Lunas",
                  text: "Begitu angsuran masuk, kembalikan ke mode normal dalam 1 klik. Saat cicilan lunas 100%, klik lepas proteksi dari jarak jauh—HP menjadi milik pembeli sepenuhnya tanpa perlu datang ke toko.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-slate-200 bg-[#f9fbfd] p-5 flex items-start gap-4"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#00a896] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0c1e35]">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Mid-Article CTA */}
          <div className="rounded-2xl bg-[#07182d] text-white p-6 sm:p-8 border border-[#00bfa5]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#22ebcb]">
                UJI COBA LANGSUNG
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold">
                Coba fitur kunci HP jarak jauh gratis 7 hari
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Kuota 2 perangkat • Tanpa kartu kredit • Mulai Rp10.000/HP/bulan
                setelahnya.
              </p>
            </div>
            <a
              href={REGISTER_URL}
              className="btn-teal text-white font-semibold text-sm px-6 py-3 rounded-xl inline-flex items-center gap-2 shrink-0"
            >
              <span>Coba Gratis 7 Hari</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* FAQ */}
          <section className="space-y-4 pt-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
              Pertanyaan Umum
            </h2>
            <div className="space-y-3">
              {ARTICLE_FAQS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-slate-200 bg-[#f9fbfd] p-5"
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
          </section>

          {/* Related Internal Links */}
          <section className="pt-6 border-t border-slate-200">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Baca Juga
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/solusi/pengunci-hp-kredit-cicilan"
                className="rounded-xl border border-slate-200 hover:border-[#00bfa5] p-4 transition"
              >
                <span className="block text-sm font-bold text-[#0c1e35]">
                  Aplikasi Pengunci HP Kredit &amp; Cicilan KitaPantau →
                </span>
                <span className="block text-xs text-slate-500 mt-1">
                  Lihat fitur lengkap, perbandingan, dan paket harga mulai
                  Rp10.000/HP.
                </span>
              </Link>
              <Link
                href="/panduan/cara-buka-usaha-kredit-hp-aman"
                className="rounded-xl border border-slate-200 hover:border-[#00bfa5] p-4 transition"
              >
                <span className="block text-sm font-bold text-[#0c1e35]">
                  Cara Buka Usaha Kredit HP Aman &amp; Anti Macet →
                </span>
                <span className="block text-xs text-slate-500 mt-1">
                  Tips DP, verifikasi pembeli, dan surat perjanjian cicilan
                  untuk toko HP.
                </span>
              </Link>
            </div>
          </section>
        </article>
      </main>

      <FloatingWhatsApp />
    </div>
  );
}
