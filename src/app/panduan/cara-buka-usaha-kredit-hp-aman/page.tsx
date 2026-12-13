import type { Metadata } from "next";
import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const REGISTER_URL = "https://system.kitapantau.com/register";

export const metadata: Metadata = {
  title:
    "Cara Buka Usaha Kredit HP Aman & Anti Macet untuk Toko Pemula | KitaPantau",
  description:
    "Panduan praktis membuka usaha kredit HP mandiri bagi konter, toko HP, dan koperasi: tips besaran DP, verifikasi pembeli, surat perjanjian cicilan, dan pengamanan HP anti-reset jarak jauh.",
  keywords: [
    "cara buka usaha kredit hp",
    "cara usaha kredit hp agar tidak macet",
    "tips bisnis kredit hp untuk toko",
    "cara kredit hp mandiri di konter",
    "surat perjanjian kredit hp",
    "aplikasi pengaman usaha kredit hp",
    "KitaPantau MDM",
  ],
  alternates: {
    canonical: "https://kitapantau.com/panduan/cara-buka-usaha-kredit-hp-aman",
  },
  openGraph: {
    title: "Cara Buka Usaha Kredit HP Aman & Anti Macet untuk Toko | KitaPantau",
    description:
      "Pelajari 5 fondasi penting menjalankan bisnis kredit smartphone mandiri agar omzet naik tanpa rugi akibat pembeli kabur atau HP digadaikan.",
    url: "https://kitapantau.com/panduan/cara-buka-usaha-kredit-hp-aman",
    siteName: "KitaPantau MDM Indonesia",
    type: "article",
    locale: "id_ID",
  },
};

const BUSINESS_FAQS = [
  {
    q: "Berapa besaran DP yang aman untuk usaha kredit HP mandiri?",
    a: "Banyak toko HP menerapkan DP minimal 20% hingga 30% dari harga jual agar modal awal sebagian langsung kembali dan hanya menyaring pembeli yang benar-benar serius.",
  },
  {
    q: "Apakah biaya aplikasi pengunci HP tidak menggerus margin keuntungan toko?",
    a: "Justru sebaliknya. Dengan biaya sistem mulai Rp10.000–Rp12.000 per HP per bulan (sekitar Rp60.000–Rp120.000 selama tenor 6–10 bulan), Anda melindungi modal unit HP senilai Rp2 juta hingga Rp6 juta dari risiko hilang atau gagal bayar.",
  },
  {
    q: "Apakah bisa memulai usaha kredit HP dari 1 atau 5 unit saja dulu?",
    a: "Sangat bisa. Di KitaPantau tersedia paket Non-Bundling Rp12.000/device/bulan tanpa minimum pembelian, bahkan Anda bisa mencoba gratis 7 hari untuk 2 perangkat terlebih dahulu.",
  },
];

export default function CaraBukaUsahaKreditHpPage() {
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
          name: "Cara Buka Usaha Kredit HP Aman",
          item: "https://kitapantau.com/panduan/cara-buka-usaha-kredit-hp-aman",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Cara Buka Usaha Kredit HP Aman & Anti Macet untuk Toko dan Pemula",
      description:
        "Panduan langkah demi langkah membuka layanan kredit smartphone mandiri di toko HP dan koperasi dengan proteksi risiko gagal bayar.",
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
        "https://kitapantau.com/panduan/cara-buka-usaha-kredit-hp-aman",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: BUSINESS_FAQS.map((item) => ({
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
              Cara Buka Usaha Kredit HP Aman
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mb-4">
            <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#22ebcb] font-bold uppercase tracking-wider text-[10.5px]">
              BISNIS TOKO HP &amp; KOPERASI
            </span>
            <span>Diperbarui 5 Desember 2026 • 6 menit baca</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight max-w-3xl">
            Cara Buka Usaha Kredit HP Aman &amp; Anti Macet untuk Toko dan
            Pemula
          </h1>
          <p className="text-sm sm:text-base text-slate-300/90 mt-4 leading-relaxed max-w-3xl">
            Menyediakan opsi cicilan mandiri terbukti bisa menaikkan penjualan
            toko HP secara drastis. Namun tanpa sistem pengamanan yang tepat,
            satu saja unit yang dibawa kabur bisa menghabiskan untung dari
            puluhan transaksi lain.
          </p>
        </section>
      </div>

      {/* Article Body */}
      <main className="flex-1 bg-white py-12 sm:py-16 px-5 sm:px-8">
        <article className="max-w-[820px] mx-auto space-y-10 text-slate-700 leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
              5 Fondasi Wajib Sebelum Melepas HP Cicilan ke Pembeli
            </h2>

            <div className="space-y-4">
              {[
                {
                  num: "1",
                  title: "Terapkan Skema DP 20%–30% & Tenor Terukur",
                  body: "Hindari kredit 0% DP untuk pembeli baru yang belum memiliki riwayat pembayaran. DP 20%–30% dengan tenor 3–9 bulan mempercepat perputaran modal toko sekaligus menyaring niat baik pembeli.",
                },
                {
                  num: "2",
                  title: "Lakukan Verifikasi Identitas & Kontak Darurat",
                  body: "Catat KTP asli, alamat domisili saat ini, tempat kerja/usaha, serta minimal 1 kontak keluarga aktif yang sudah dihubungi saat akad berlangsung. Foto serah terima unit bersama pembeli sebagai arsip.",
                },
                {
                  num: "3",
                  title: "Buat Surat Perjanjian Cicilan yang Transparan",
                  body: "Cantumkan tanggal jatuh tempo, nominal angsuran, dan klausul persetujuan pemasangan sistem pengaman perangkat (MDM) selama cicilan berlangsung. Ini melindungi toko secara hukum dan membangun kepercayaan pembeli.",
                },
                {
                  num: "4",
                  title: "Pasang Sistem Pengunci HP Anti-Reset Sebelum Serah Terima",
                  body: "Sebelum dus dibuka dan dibawa pulang, daftarkan HP ke sistem MDM seperti KitaPantau via Scan QR (2 menit). Jika suatu saat pembeli telat membayar, Anda cukup mengunci layar HP dari jarak jauh—tanpa perlu repot menagih ke rumah atau khawatir HP di-reset lalu digadaikan.",
                },
                {
                  num: "5",
                  title: "Kelola Jadwal Jatuh Tempo & Pembukuan Terpusat",
                  body: "Jangan campur catatan cicilan di buku tulis jika unit aktif sudah di atas 10 HP. Gunakan dashboard terpusat agar status setiap unit (Aktif, Menunggak, Lunas) dan performa tiap cabang terpantau rapi.",
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl border border-slate-200 bg-[#f9fbfd] p-5 flex items-start gap-4"
                >
                  <span className="w-9 h-9 rounded-full bg-[#07182d] text-[#22ebcb] font-extrabold text-sm flex items-center justify-center shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0c1e35]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ROI Comparison Box */}
          <section className="space-y-3.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
              Hitung-Hitungan Biaya Proteksi vs Risiko Kerugian
            </h2>
            <p className="text-sm sm:text-[15px]">
              Sering kali pemilik toko ragu menggunakan sistem pengunci karena
              mengira biayanya mahal. Mari kita lihat perbandingan nyatanya:
            </p>
            <div className="rounded-2xl border border-[#bce3e0] bg-[#f0fdfa] p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 border border-slate-200">
                <span className="text-xs font-bold uppercase text-rose-600">
                  Risiko Tanpa Pengaman
                </span>
                <p className="text-xl font-extrabold text-[#0c1e35] mt-1">
                  Rugi Rp2.500.000+ / unit
                </p>
                <p className="text-xs text-slate-600 mt-1.5">
                  Jika 1 unit HP menengah dibawa kabur atau di-reset lalu dijual
                  pembeli, seluruh modal hilang seketika.
                </p>
              </div>
              <div className="bg-[#07182d] text-white rounded-xl p-4 border border-[#00bfa5]">
                <span className="text-xs font-bold uppercase text-[#22ebcb]">
                  Biaya Proteksi KitaPantau
                </span>
                <p className="text-xl font-extrabold text-white mt-1">
                  Rp10.000 – Rp12.000 / bln
                </p>
                <p className="text-xs text-slate-300 mt-1.5">
                  Kurang dari 0,5% nilai HP per bulan. Pembeli disiplin bayar
                  tepat waktu, arus kas toko jauh lebih lancar.
                </p>
              </div>
            </div>
          </section>

          {/* Mid-Article CTA */}
          <div className="rounded-2xl bg-[#07182d] text-white p-6 sm:p-8 border border-[#00bfa5]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#22ebcb]">
                SIAP MULAI LEBIH AMAN?
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold">
                Amankan unit kredit HP toko Anda dengan KitaPantau
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Mulai dari 1 perangkat tanpa minimum, atau coba gratis 7 hari
                dulu.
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
              Pertanyaan Umum Bisnis Kredit HP
            </h2>
            <div className="space-y-3">
              {BUSINESS_FAQS.map((item) => (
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
                href="/panduan/cara-mengunci-hp-kredit-jarak-jauh"
                className="rounded-xl border border-slate-200 hover:border-[#00bfa5] p-4 transition"
              >
                <span className="block text-sm font-bold text-[#0c1e35]">
                  Cara Mengunci HP Kredit Jarak Jauh (Anti-Reset) →
                </span>
                <span className="block text-xs text-slate-500 mt-1">
                  Panduan teknis cara kerja Android Enterprise Device Owner &amp;
                  Scan QR.
                </span>
              </Link>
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
            </div>
          </section>
        </article>
      </main>

      <FloatingWhatsApp />
    </div>
  );
}
