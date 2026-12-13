import type { Metadata } from "next";
import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const REGISTER_URL = "https://system.kitapantau.com/register";

export const metadata: Metadata = {
  title:
    "Alternatif PayJoy & Samsung Finance+ untuk Toko HP Kredit Mandiri | KitaPantau",
  description:
    "Perbandingan sistem pengunci HP kredit untuk toko HP, usaha perorangan, dan koperasi di Indonesia: Samsung Finance+, PayJoy, vs KitaPantau MDM (support semua merek Android mulai Rp10.000/HP).",
  keywords: [
    "alternatif payjoy indonesia",
    "aplikasi pengunci hp kredit untuk usaha",
    "aplikasi kredit hp untuk perorangan dan konter",
    "pengganti samsung finance plus toko hp",
    "sistem kredit hp mandiri tanpa leasing",
    "aplikasi lock hp cicilan semua merek android",
    "KitaPantau MDM",
  ],
  alternates: {
    canonical:
      "https://kitapantau.com/panduan/alternatif-payjoy-samsung-finance-toko-hp",
  },
  openGraph: {
    title:
      "Alternatif PayJoy & Samsung Finance+ untuk Toko HP Kredit Mandiri | KitaPantau",
    description:
      "Ingin membuka kredit HP mandiri untuk usaha/konter tanpa terikat satu merek atau leasing besar? Simak perbandingan lengkapnya di sini.",
    url: "https://kitapantau.com/panduan/alternatif-payjoy-samsung-finance-toko-hp",
    siteName: "KitaPantau MDM Indonesia",
    type: "article",
    locale: "id_ID",
  },
};

const COMPARE_FAQS = [
  {
    q: "Apakah usaha perorangan atau konter HP kecil bisa memakai KitaPantau MDM?",
    a: "Sangat bisa. Anda tidak perlu berbadan hukum leasing besar untuk mulai memakai KitaPantau. Paket Non-Bundling Rp12.000/device/bulan tidak memiliki minimum pembelian—bisa mulai dari 1 perangkat atau Coba Gratis 7 Hari dulu.",
  },
  {
    q: "Apa bedanya KitaPantau dengan PayJoy atau Samsung Finance+?",
    a: "Samsung Finance+ (Knox Guard) hanya untuk HP merek Samsung lewat jalur pembiayaan resmi, sedangkan PayJoy merupakan platform pembiayaan/kemitraan tertentu. KitaPantau adalah platform MDM mandiri milik toko Anda sendiri yang mendukung hampir semua merek Android (Samsung, Xiaomi, OPPO, Vivo, Realme, Infinix, Tecno, Itel) dengan kendali penuh dari dashboard Anda.",
  },
  {
    q: "Apakah dana cicilan masuk langsung ke rekening toko saya sendiri?",
    a: "Ya, 100% langsung ke rekening toko atau koperasi Anda. KitaPantau hanya menyediakan sistem keamanan perangkat (pengunci layar jarak jauh, GPS, dan blokir reset pabrik) tanpa memotong komisi transaksi cicilan Anda.",
  },
  {
    q: "Berapa biaya jika toko saya sudah punya 50 atau 100 unit HP kredit aktif?",
    a: "Untuk skala 50 perangkat ke atas tersedia Paket Bundling Rp10.000/device/bulan (hemat 17% dibanding Non-Bundling), di mana kapasitas perangkat dapat digunakan secara bertahap dan mencakup seluruh fitur multi-cabang.",
  },
];

export default function AlternatifPayjoyPage() {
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
          name: "Alternatif PayJoy & Samsung Finance+ untuk Toko HP",
          item: "https://kitapantau.com/panduan/alternatif-payjoy-samsung-finance-toko-hp",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Alternatif PayJoy & Samsung Finance+ untuk Toko HP Kredit Mandiri di Indonesia",
      description:
        "Perbandingan solusi pengunci HP kredit untuk konter HP, usaha perorangan, dan koperasi yang ingin menjalankan cicilan smartphone mandiri tanpa terikat satu merek.",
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
      datePublished: "2026-12-09",
      dateModified: "2026-12-09",
      mainEntityOfPage:
        "https://kitapantau.com/panduan/alternatif-payjoy-samsung-finance-toko-hp",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: COMPARE_FAQS.map((item) => ({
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
              Alternatif PayJoy &amp; Samsung Finance+
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mb-4">
            <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#22ebcb] font-bold uppercase tracking-wider text-[10.5px]">
              PERBANDINGAN SOLUSI
            </span>
            <span>Diperbarui 9 Desember 2026 • 5 menit baca</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight max-w-3xl">
            Alternatif PayJoy &amp; Samsung Finance+ untuk Toko HP Kredit
            Mandiri
          </h1>
          <p className="text-sm sm:text-base text-slate-300/90 mt-4 leading-relaxed max-w-3xl">
            Banyak pemilik konter HP, usaha perorangan, dan koperasi ingin
            menjalankan program cicilan HP dengan sistem pengunci seperti
            leasing besar, namun tidak ingin dibatasi hanya pada satu merek HP
            atau proses kemitraan yang rumit.
          </p>
        </section>
      </div>

      {/* Article Body */}
      <main className="flex-1 bg-white py-12 sm:py-16 px-5 sm:px-8">
        <article className="max-w-[820px] mx-auto space-y-10 text-slate-700 leading-relaxed">
          {/* Comparison Table */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
              Perbandingan: Samsung Finance+, PayJoy vs KitaPantau MDM
            </h2>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#07182d] text-white">
                    <th className="p-4 font-bold">Aspek</th>
                    <th className="p-4 font-bold">Samsung Finance+</th>
                    <th className="p-4 font-bold">PayJoy</th>
                    <th className="p-4 font-bold text-[#22ebcb]">
                      KitaPantau MDM
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-4 font-bold text-[#0c1e35]">
                      Merek HP Didukung
                    </td>
                    <td className="p-4 text-slate-600">Hanya Samsung</td>
                    <td className="p-4 text-slate-600">
                      Android tertentu via mitra
                    </td>
                    <td className="p-4 font-semibold text-[#0f535c] bg-[#f0fdfa]">
                      Semua Android (Samsung, Xiaomi, OPPO, Vivo, Infinix, dll.)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-[#0c1e35]">
                      Cocok untuk Usaha / Perorangan
                    </td>
                    <td className="p-4 text-slate-600">
                      Mitra pembiayaan resmi
                    </td>
                    <td className="p-4 text-slate-600">
                      Skema kemitraan / volume tertentu
                    </td>
                    <td className="p-4 font-semibold text-[#0f535c] bg-[#f0fdfa]">
                      Bisa mulai dari 1 HP (konter kecil, koperasi, multi-cabang)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-[#0c1e35]">
                      Kendali Penuh &amp; Margin
                    </td>
                    <td className="p-4 text-slate-600">
                      Diatur pihak pembiayaan
                    </td>
                    <td className="p-4 text-slate-600">
                      Mengikuti skema platform
                    </td>
                    <td className="p-4 font-semibold text-[#0f535c] bg-[#f0fdfa]">
                      100% milik toko Anda (DP, tenor, margin &amp; rekening bebas)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-[#0c1e35]">
                      Biaya Transparan
                    </td>
                    <td className="p-4 text-slate-600">Skema pembiayaan</td>
                    <td className="p-4 text-slate-600">Khusus mitra</td>
                    <td className="p-4 font-semibold text-[#0f535c] bg-[#f0fdfa]">
                      Mulai Rp10.000/HP/bln (Bundling) atau Rp12.000 tanpa min.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-[#0c1e35]">
                      Uji Coba Mandiri
                    </td>
                    <td className="p-4 text-slate-600">Tidak tersedia</td>
                    <td className="p-4 text-slate-600">Perlu pengajuan</td>
                    <td className="p-4 font-semibold text-[#0f535c] bg-[#f0fdfa]">
                      Coba Gratis 7 Hari (2 perangkat, langsung aktif)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Who Should Use KitaPantau */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
              Kapan Toko HP Sebaiknya Memakai Sistem MDM Mandiri?
            </h2>
            <ul className="space-y-3 text-sm sm:text-[15px] pl-5 list-disc">
              <li>
                <strong>Menjual beragam merek Android:</strong> Pelanggan di
                Indonesia banyak mencari Infinix, Vivo, OPPO, Xiaomi/Redmi,
                hingga Samsung—MDM mandiri membuat satu dashboard cukup untuk
                semua merek.
              </li>
              <li>
                <strong>Ingin mengatur aturan DP &amp; tenor sendiri:</strong>{" "}
                Banyak pembeli gagal lolos BI Checking/SLIK leasing besar
                padahal punya penghasilan harian/mingguan yang baik. Dengan
                kredit mandiri + pengunci KitaPantau, toko bisa melayani segmen ini
                dengan risiko terkendali.
              </li>
              <li>
                <strong>Memiliki beberapa cabang atau agen:</strong> Setiap
                cabang mendapatkan akun admin sendiri, sementara pemilik pusat
                memantau seluruh unit, lokasi GPS, dan peringatan keamanan dalam
                satu layar.
              </li>
            </ul>
          </section>

          {/* CTA Banner */}
          <div className="rounded-2xl bg-[#07182d] text-white p-6 sm:p-8 border border-[#00bfa5]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#22ebcb]">
                MULAI TANPA MINIMUM PEMBELIAN
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold">
                Siap jalankan kredit HP mandiri dengan lebih aman?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Daftar akun sekarang dan coba gratis 7 hari di 2 perangkat
                Android Anda.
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
              {COMPARE_FAQS.map((item) => (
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

          {/* Related Links */}
          <section className="pt-6 border-t border-slate-200">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Baca Juga
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/panduan/apakah-hp-kredit-bisa-di-reset-pabrik"
                className="rounded-xl border border-slate-200 hover:border-[#00bfa5] p-4 transition"
              >
                <span className="block text-sm font-bold text-[#0c1e35]">
                  Apakah HP Kredit Bisa di Reset Pabrik? →
                </span>
                <span className="block text-xs text-slate-500 mt-1">
                  Fakta lengkap beda App Lock biasa vs proteksi MDM &amp; Google
                  FRP.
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
                  Lihat fitur lengkap, perbandingan, &amp; daftar harga paket.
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
