import type { Metadata } from "next";
import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const REGISTER_URL = "https://system.kitapantau.com/register";

export const metadata: Metadata = {
  title:
    "Apakah HP Kredit Bisa di Reset Pabrik? Ini Fakta & Cara Kerja Anti-Reset | KitaPantau",
  description:
    "Apakah HP kredit / cicilan bisa di-reset pabrik lewat Pengaturan atau Recovery Mode? Simak jawaban lengkap beda App Lock biasa vs MDM Android Enterprise + Google FRP untuk toko HP & pembeli.",
  keywords: [
    "apakah hp kredit bisa di reset",
    "hp kredit apakah bisa di reset",
    "apakah hp kreditan bisa di reset pabrik",
    "hp kredit bisa di reset",
    "cara reset hp kredit terkunci",
    "blokir factory reset hp cicilan",
    "aplikasi pengunci hp kredit anti reset",
    "KitaPantau MDM",
  ],
  alternates: {
    canonical:
      "https://kitapantau.com/panduan/apakah-hp-kredit-bisa-di-reset-pabrik",
  },
  openGraph: {
    title:
      "Apakah HP Kredit Bisa di Reset Pabrik? Ini Fakta & Cara Kerjanya | KitaPantau",
    description:
      "Penjelasan lengkap apakah HP cicilan bisa di-factory reset melalui Pengaturan maupun Recovery Mode, serta cara kerja proteksi anti-reset MDM Android Enterprise.",
    url: "https://kitapantau.com/panduan/apakah-hp-kredit-bisa-di-reset-pabrik",
    siteName: "KitaPantau MDM Indonesia",
    type: "article",
    locale: "id_ID",
  },
};

const RESET_FAQS = [
  {
    q: "Apakah HP kreditan bisa di-reset pabrik lewat menu Pengaturan?",
    a: "Tidak bisa jika HP tersebut sudah dipasangi sistem MDM Android Enterprise (seperti KitaPantau MDM, Samsung Finance+, atau PayJoy). Tombol Reset Pabrik (Factory Reset) di menu Pengaturan otomatis dinonaktifkan oleh sistem operasi Android selama cicilan belum lunas.",
  },
  {
    q: "Bagaimana jika HP kredit dipaksa reset lewat Recovery Mode (tombol Power + Volume)?",
    a: "Pada perangkat yang mengaktifkan Android Enterprise dengan Google FRP (Factory Reset Protection) Admin, walaupun perangkat dipaksa wipe melalui Recovery Mode, HP akan langsung terkunci di layar verifikasi akun Google Admin dan tidak bisa masuk ke menu utama maupun digunakan oleh orang lain.",
  },
  {
    q: "Mengapa ada HP kredit yang ternyata masih bisa di-reset oleh pembeli?",
    a: "Biasanya karena toko HP tersebut tidak memakai sistem MDM Android Enterprise (Device Owner), melainkan hanya memasang aplikasi pengunci layar biasa dari Play Store atau bahkan tidak memasang sistem pengaman sama sekali saat serah terima unit.",
  },
  {
    q: "Kapan HP kredit bisa di-reset pabrik secara normal lagi?",
    a: "Begitu seluruh cicilan dinyatakan lunas 100%, admin toko atau lembaga pembiayaan cukup melepaskan proteksi (kebijakan Lunas / Unenroll) dari jarak jauh melalui dashboard MDM. Setelah dilepas, menu Reset Pabrik dan seluruh fitur HP kembali normal sepenuhnya seperti HP tunai.",
  },
];

export default function ApakahHpKreditBisaDiResetPage() {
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
          name: "Apakah HP Kredit Bisa di Reset Pabrik?",
          item: "https://kitapantau.com/panduan/apakah-hp-kredit-bisa-di-reset-pabrik",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Apakah HP Kredit Bisa di Reset Pabrik? Ini Fakta & Cara Kerja Anti-Reset",
      description:
        "Jawaban lengkap apakah HP kredit dan cicilan bisa di-reset pabrik lewat Pengaturan maupun Recovery Mode, serta cara toko HP mengaktifkan proteksi anti-reset MDM.",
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
        "https://kitapantau.com/panduan/apakah-hp-kredit-bisa-di-reset-pabrik",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: RESET_FAQS.map((item) => ({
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
              Apakah HP Kredit Bisa di Reset Pabrik?
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mb-4">
            <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#22ebcb] font-bold uppercase tracking-wider text-[10.5px]">
              FAKTA ANTI-RESET
            </span>
            <span>Diperbarui 9 Desember 2026 • 5 menit baca</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight max-w-3xl">
            Apakah HP Kredit Bisa di Reset Pabrik? Ini Fakta &amp; Cara Kerja
            Anti-Reset
          </h1>
          <p className="text-sm sm:text-base text-slate-300/90 mt-4 leading-relaxed max-w-3xl">
            Pertanyaan <em>&ldquo;apakah HP kreditan bisa di-reset pabrik?&rdquo;</em>{" "}
            sering dicari baik oleh pemilik toko HP yang ingin melindungi modal
            usahanya maupun calon pembeli HP bekas. Berikut jawaban jujur dan
            penjelasan teknis lengkapnya.
          </p>
        </section>
      </div>

      {/* Article Body */}
      <main className="flex-1 bg-white py-12 sm:py-16 px-5 sm:px-8">
        <article className="max-w-[820px] mx-auto space-y-10 text-slate-700 leading-relaxed">
          {/* Quick Direct Answer Box (Featured Snippet Friendly) */}
          <div className="rounded-2xl bg-[#f0fdfa] border-2 border-[#00bfa5] p-6 space-y-2.5">
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#00bfa5] text-[#041527] text-[11px] font-extrabold uppercase tracking-wider">
              JAWABAN SINGKAT
            </span>
            <p className="text-sm sm:text-base font-bold text-[#0c1e35] leading-relaxed">
              HP kredit yang dipasangi sistem pengaman MDM Android Enterprise
              (seperti KitaPantau MDM) TIDAK BISA di-reset pabrik selama masa
              cicilan berlangsung. Menu Reset Pabrik di Pengaturan otomatis
              diblokir sistem, dan jika dipaksa reset lewat tombol Recovery Mode,
              HP akan terkunci oleh Google FRP Admin.
            </p>
            <p className="text-xs sm:text-sm text-[#0f535c]">
              Sebaliknya, jika toko HP hanya memasang aplikasi pengunci layar
              biasa dari Play Store (bukan MDM Device Owner), HP tersebut masih
              sangat mudah di-reset pabrik dalam hitungan menit.
            </p>
          </div>

          {/* Comparison of 3 Types */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
              1. Perbandingan Ketahanan HP Kredit Terhadap Reset Pabrik
            </h2>
            <p className="text-sm sm:text-[15px]">
              Bisa atau tidaknya HP cicilan di-reset sangat bergantung pada
              jenis pengamanan yang dipasang toko sebelum serah terima unit:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[10.5px] font-bold uppercase">
                  Sangat Rawan
                </span>
                <h3 className="text-base font-bold text-[#0c1e35]">
                  Kredit Tanpa Sistem
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  HP langsung bisa di-reset pabrik dari Pengaturan, diganti akun
                  Google, lalu dijual atau digadaikan oleh pembeli nakal.
                </p>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10.5px] font-bold uppercase">
                  Mudah Dibobol
                </span>
                <h3 className="text-base font-bold text-[#0c1e35]">
                  App Lock Biasa
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Aplikasi pengunci dari Play Store langsung hilang saat HP
                  masuk Safe Mode atau dilakukan Factory Reset lewat tombol
                  Power + Volume.
                </p>
              </div>

              <div className="rounded-2xl border-2 border-[#00bfa5] bg-[#07182d] text-white p-5 space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded bg-[#00bfa5] text-[#041527] text-[10.5px] font-extrabold uppercase">
                  Aman Maksimal
                </span>
                <h3 className="text-base font-bold text-white">
                  KitaPantau MDM (Device Owner)
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Menu Reset Pabrik dinonaktifkan di level OS Android, USB
                  Debugging diblokir, dan Google FRP Admin aktif mengunci jika
                  dipaksa hard-reset.
                </p>
              </div>
            </div>
          </section>

          {/* How Recovery Mode & FRP Works */}
          <section className="space-y-3.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
              2. Apa yang Terjadi Jika HP Kredit Dipaksa Reset Lewat Recovery
              Mode?
            </h2>
            <p className="text-sm sm:text-[15px]">
              Banyak pemilik konter HP khawatir pembeli akan mematikan HP lalu
              menekan kombinasi tombol <strong>Power + Volume</strong> untuk
              melakukan <em>Wipe Data / Factory Reset</em> melalui Recovery Mode.
              Pada sistem MDM resmi berbasis Android Enterprise seperti{" "}
              <strong>KitaPantau</strong>, ada tiga lapis perlindungan:
            </p>
            <ul className="space-y-2.5 text-sm sm:text-[15px] pl-5 list-disc">
              <li>
                <strong>Lapis 1 — Menu Pengaturan Reset Mati Total:</strong>{" "}
                Kebijakan <code>factoryResetDisabled</code> menonaktifkan tombol
                reset di dalam pengaturan Android dan mencegah penambahan akun
                pengguna baru.
              </li>
              <li>
                <strong>Lapis 2 — Google FRP Admin (Factory Reset Protection):</strong>{" "}
                Jika HP dipaksa hard-reset lewat tombol fisik Recovery Mode,
                saat menyala kembali Android wajib meminta login akun Google
                Admin toko sebelum bisa masuk ke layar utama. HP tidak bisa
                dipakai maupun dijual ulang.
              </li>
              <li>
                <strong>Lapis 3 — Deteksi Anomali di Dashboard Cabang:</strong>{" "}
                KitaPantau mencatat peringatan otomatis apabila terdeteksi{" "}
                <em>restart paksa / berulang</em> atau perangkat mendadak
                offline saat baterai masih tinggi.
              </li>
            </ul>
          </section>

          {/* Dual Audience Advice */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
              3. Penting Diketahui Pemilik Toko HP &amp; Pembeli
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-slate-200 bg-[#f9fbfd] p-5 space-y-2">
                <h3 className="text-base font-bold text-[#0c1e35]">
                  Untuk Pemilik Toko HP / Koperasi
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Pastikan sistem MDM dipasang <strong>sebelum</strong> HP
                  diberikan ke pembeli (saat layar awal / fresh reset via Scan
                  QR 2 menit) dan cantumkan secara terbuka dalam surat
                  perjanjian cicilan. Saat cicilan lunas, cukup 1 klik lepas
                  proteksi dari jarak jauh.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#f9fbfd] p-5 space-y-2">
                <h3 className="text-base font-bold text-[#0c1e35]">
                  Untuk Calon Pembeli HP Bekas
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Sebelum membeli HP second, selalu cek menu{" "}
                  <em>Pengaturan → Tentang Ponsel</em> dan coba masuk ke menu
                  Reset Pabrik (jangan dieksekusi, cukup cek apakah tombolnya
                  aktif). Jika tertulis <em>&ldquo;Dikelola oleh organisasi&rdquo;</em>,
                  artinya HP masih terikat cicilan.
                </p>
              </div>
            </div>
          </section>

          {/* CTA Banner */}
          <div className="rounded-2xl bg-[#07182d] text-white p-6 sm:p-8 border border-[#00bfa5]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#22ebcb]">
                UNTUK TOKO HP, KONTER &amp; KOPERASI
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold">
                Ingin unit kredit HP toko Anda 100% anti-reset?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Uji langsung KitaPantau MDM gratis 7 hari (2 perangkat, tanpa kartu
                kredit). Biaya mulai Rp10.000/HP/bulan.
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
              Pertanyaan Seputar Reset HP Kredit
            </h2>
            <div className="space-y-3">
              {RESET_FAQS.map((item) => (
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
                href="/solusi/pengunci-hp-kredit-cicilan"
                className="rounded-xl border border-slate-200 hover:border-[#00bfa5] p-4 transition"
              >
                <span className="block text-sm font-bold text-[#0c1e35]">
                  Aplikasi Pengunci HP Kredit &amp; Cicilan KitaPantau →
                </span>
                <span className="block text-xs text-slate-500 mt-1">
                  Kunci layar jarak jauh 1 klik, anti-reset pabrik, &amp; harga
                  mulai Rp10.000/HP.
                </span>
              </Link>
              <Link
                href="/panduan/alternatif-payjoy-samsung-finance-toko-hp"
                className="rounded-xl border border-slate-200 hover:border-[#00bfa5] p-4 transition"
              >
                <span className="block text-sm font-bold text-[#0c1e35]">
                  Alternatif PayJoy &amp; Samsung Finance+ untuk Toko HP →
                </span>
                <span className="block text-xs text-slate-500 mt-1">
                  Perbandingan sistem pengunci kredit mandiri untuk usaha &amp;
                  konter HP.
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
