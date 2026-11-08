import type { Metadata } from "next";
import Link from "next/link";
import { AmaninLogo } from "@/components/AmaninLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const WHATSAPP_NUMBER = "6285814064274";

export const metadata: Metadata = {
  title: "Aplikasi Pengunci HP Kredit & Cicilan Jarak Jauh (Anti Reset) — Amanin MDM",
  description:
    "Sistem dan aplikasi pengunci HP kredit/cicilan otomatis untuk toko HP, distributor gadget, koperasi, BPR, dan leasing di Indonesia. Kunci layar jarak jauh saat menunggak & blokir factory reset.",
  keywords: [
    "aplikasi pengunci hp kredit",
    "aplikasi lock hp cicilan",
    "software kredit hp untuk toko",
    "cara mengunci hp kredit jarak jauh",
    "sistem pengaman hp cicilan",
    "blokir factory reset hp kredit",
    "aplikasi blokir hp cicilan menunggak",
    "sistem kredit hp koperasi dan leasing",
    "mdm perangkat cicilan indonesia",
    "Amanin MDM",
  ],
  alternates: {
    canonical: "https://amanin.cloud/solusi/pengunci-hp-kredit-cicilan",
  },
  openGraph: {
    title: "Aplikasi Pengunci HP Kredit & Cicilan Jarak Jauh — Amanin MDM",
    description:
      "Amankan unit HP cicilan dari risiko kredit macet. Kunci layar otomatis jarak jauh saat angsuran menunggak dan cegah factory reset paksa.",
    url: "https://amanin.cloud/solusi/pengunci-hp-kredit-cicilan",
    siteName: "Amanin MDM Indonesia",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "https://amanin.cloud/images/amanin-dual-phones.png",
        width: 800,
        height: 945,
        alt: "Aplikasi Pengunci HP Kredit & Cicilan Amanin MDM",
      },
    ],
  },
};

const INSTALLMENT_FAQS = [
  {
    q: "Apakah kunci Amanin MDM akan hilang jika nasabah melakukan Factory Reset?",
    a: "Tidak. Amanin menggunakan teknologi Android Enterprise (Device Owner) yang tertanam pada level sistem. Fitur Factory Reset melalui menu Pengaturan maupun tombol fisik (Recovery Mode) dapat diblokir sepenuhnya selama masa cicilan berlangsung.",
  },
  {
    q: "Bagaimana tampilan HP nasabah saat dikunci karena telat bayar cicilan?",
    a: "Layar smartphone nasabah akan otomatis menampilkan layar penguncian penuh (Kiosk Lockdown) berisi informasi tagihan yang tertunggak, nomor rekening/Virtual Account pembayaran, serta tombol hubungi admin/CS. Nasabah tidak bisa membuka WhatsApp, kamera, game, atau aplikasi lainnya sampai cicilan dibayarkan.",
  },
  {
    q: "Berapa lama proses pendaftaran (enrollment) HP baru di toko sebelum diserahkan ke pembeli?",
    a: "Sangat cepat, hanya sekitar 2–3 menit. Admin toko cukup menyalakan HP baru (atau yang sudah di-reset), memindai kode Enrollment QR dari dashboard Amanin, dan seluruh proteksi anti-reset otomatis aktif.",
  },
  {
    q: "Bagaimana jika cicilan nasabah sudah lunas sepenuhnya?",
    a: "Saat angsuran nasabah telah lunas 100%, admin dapat menekan tombol 'Release / Lepas Proteksi' dari dashboard Amanin dari jarak jauh. Perangkat akan kembali menjadi HP normal sepenuhnya tanpa perlu dibawa kembali ke toko.",
  },
  {
    q: "Merek HP Android apa saja yang bisa dipasang sistem pengunci cicilan Amanin?",
    a: "Amanin mendukung hampir seluruh merek HP Android yang beredar di Indonesia seperti Samsung, Xiaomi, Redmi, POCO, OPPO, Vivo, Realme, Infinix, Tecno, dan Itel dengan sistem operasi Android 8.0 ke atas.",
  },
];

export default function PengunciHpKreditPage() {
  const waConsultationUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo Tim Sales Amanin, saya membaca halaman Aplikasi Pengunci HP Kredit & Cicilan di amanin.cloud dan ingin meminta simulasi demo serta info harga untuk bisnis saya."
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
          name: "Aplikasi Pengunci HP Kredit & Cicilan",
          item: "https://amanin.cloud/solusi/pengunci-hp-kredit-cicilan",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Amanin MDM — Aplikasi Pengunci HP Kredit & Cicilan",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, Web",
      description:
        "Sistem pengunci HP kredit dan cicilan jarak jauh dengan proteksi anti factory reset untuk toko smartphone, koperasi, BPR, dan lembaga pembiayaan di Indonesia.",
      offers: {
        "@type": "Offer",
        priceCurrency: "IDR",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: INSTALLMENT_FAQS.map((item) => ({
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
              href={waConsultationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-teal text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg inline-flex items-center gap-2"
            >
              <span>Coba Simulasi Lock HP</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </header>

        <section className="relative z-20 max-w-[1140px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs font-medium text-[#22ebcb]">
                <span>SOLUSI TOKO HP, KOPERASI &amp; LEASING</span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-[42px] font-extrabold tracking-tight leading-[1.18]">
                Aplikasi Pengunci HP Kredit &amp; Cicilan{" "}
                <span className="text-[#00bfa5]">
                  Jarak Jauh (Anti Factory Reset)
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-2xl">
                Buka layanan cicilan smartphone mandiri dengan tenang.{" "}
                <strong className="text-white font-semibold">Amanin MDM</strong>{" "}
                membantu toko HP, distributor gadget, koperasi simpan pinjam, dan lembaga pembiayaan mengunci layar perangkat secara otomatis saat angsuran menunggak serta mencegah unit di-reset paksa atau dijual ulang.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs sm:text-sm text-slate-200">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#00bfa5] text-[#041527] font-bold flex items-center justify-center shrink-0 text-xs">
                    ✓
                  </span>
                  <span>Kunci layar instan via Dashboard Cloud</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#00bfa5] text-[#041527] font-bold flex items-center justify-center shrink-0 text-xs">
                    ✓
                  </span>
                  <span>Blokir Factory Reset &amp; Safe Mode</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#00bfa5] text-[#041527] font-bold flex items-center justify-center shrink-0 text-xs">
                    ✓
                  </span>
                  <span>Support Samsung, Xiaomi, OPPO, Vivo, Infinix</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#00bfa5] text-[#041527] font-bold flex items-center justify-center shrink-0 text-xs">
                    ✓
                  </span>
                  <span>Aktivasi cepat 2 menit via Scan QR</span>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <a
                  href={waConsultationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-teal text-white font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2.5"
                >
                  <span>Minta Demo &amp; Daftar Harga</span>
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#cara-kerja-lock"
                  className="btn-secondary-shimmer px-6 py-3 rounded-lg border border-slate-500/60 bg-white/[0.03] hover:bg-white/[0.08] text-white font-semibold text-sm transition"
                >
                  Lihat Cara Kerja
                </a>
              </div>
            </div>

            {/* Right Visual: Simulated Locked Installment Phone UI */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[330px] rounded-[32px] p-3 bg-gradient-to-b from-slate-700 to-slate-900 border border-slate-600 shadow-[0_20px_60px_rgba(0,191,165,0.28)]">
                <div className="rounded-[24px] bg-[#081b31] border border-red-500/40 p-5 text-center space-y-4 relative overflow-hidden">
                  {/* Status Bar */}
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pb-1">
                    <span>10:24</span>
                    <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 font-bold">
                      STATUS: TERKUNCI MDM
                    </span>
                  </div>

                  {/* Lock Shield Badge */}
                  <div className="w-16 h-16 rounded-2xl bg-red-500/15 border border-red-400/40 mx-auto flex items-center justify-center text-red-400 shadow-inner">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-red-400">
                      Peringatan Jatuh Tempo
                    </p>
                    <h2 className="text-base font-extrabold text-white mt-1">
                      Perangkat Dikunci Sementara
                    </h2>
                    <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed">
                      Angsuran ke-3 perangkat ini telah melewati batas jatuh tempo. Silakan selesaikan pembayaran untuk membuka kembali akses smartphone Anda.
                    </p>
                  </div>

                  {/* Invoice Box */}
                  <div className="rounded-xl bg-[#0c2542] border border-white/10 p-3 text-left text-[11px] space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-slate-400">ID Kontrak:</span>
                      <span className="font-semibold text-white">AMN-2026-0891</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Status Reset Pabrik:</span>
                      <span className="font-semibold text-amber-300">Diblokir (Aktif)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Tagihan Tertunggak:</span>
                      <span className="font-bold text-[#22ebcb]">Rp 450.000</span>
                    </div>
                  </div>

                  {/* Action Buttons on Locked Screen */}
                  <div className="space-y-2 pt-1">
                    <div className="w-full py-2 rounded-lg bg-[#00bfa5] text-[#041527] font-bold text-xs">
                      Hubungi Admin / Konfirmasi Bayar
                    </div>
                    <div className="w-full py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 font-medium text-[11px]">
                      Panggilan Darurat &amp; Pengaturan Wi-Fi
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ================= MENGAPA TOKO HP & KOPERASI MEMILIH AMANIN ================= */}
      <section id="cara-kerja-lock" className="bg-[#f9fbfd] py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-[1140px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              PROTEKSI KREDIT MACET
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
              Bagaimana Amanin melindungi unit HP cicilan Anda?
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
              Jangan biarkan unit smartphone cicilan dibawa kabur atau di-reset ulang. Kendalikan seluruh siklus pembiayaan perangkat dari satu dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Scan Enrollment QR (2 Menit)",
                desc: "Saat serah terima unit di toko/kantor cabang, pindai QR Amanin untuk mengaktifkan proteksi Android Enterprise Device Owner.",
              },
              {
                step: "02",
                title: "Blokir Factory Reset & Uninstall",
                desc: "Nasabah tidak dapat menghapus aplikasi pengaman, tidak bisa masuk ke mode reset pabrik, dan tidak bisa mengganti ROM.",
              },
              {
                step: "03",
                title: "Lockdown Saat Menunggak",
                desc: "Jika pembayaran terlambat, kunci perangkat dalam 1 klik. Layar HP otomatis terkunci dan menampilkan detail tagihan.",
              },
              {
                step: "04",
                title: "Unlock & Lepas Saat Lunas",
                desc: "Buka kunci seketika saat angsuran dibayar, dan lepaskan proteksi secara permanen dari jarak jauh ketika cicilan lunas.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#00a896] text-white font-extrabold text-sm mb-4">
                    {item.step}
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
      </section>

      {/* ================= PERBANDINGAN TANPA MDM VS AMANIN MDM ================= */}
      <section className="bg-white py-16 sm:py-20 px-5 sm:px-8 border-t border-slate-200/70">
        <div className="max-w-[980px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1e35] tracking-tight">
              Perbandingan Kredit HP Tanpa Proteksi vs Amanin MDM
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#071a2f] text-white">
                  <th className="p-4 font-bold">Aspek Keamanan Bisnis</th>
                  <th className="p-4 font-bold text-red-300">Kredit Manual (Tanpa MDM)</th>
                  <th className="p-4 font-bold text-[#22ebcb]">Dengan Amanin MDM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-semibold text-slate-800">Saat Nasabah Menunggak Cicilan</td>
                  <td className="p-4 text-slate-600">Harus menagih manual ke rumah; nomor WA sering diblokir nasabah.</td>
                  <td className="p-4 font-medium text-emerald-700 bg-emerald-50/40">Layar HP langsung dikunci jarak jauh; nasabah sendiri yang menghubungi admin untuk membayar.</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-800">Risiko Factory Reset / Dijual Lagi</td>
                  <td className="p-4 text-slate-600">Sangat rawan di-reset pabrik lalu digadaikan atau dijual ke pihak ketiga.</td>
                  <td className="p-4 font-medium text-emerald-700 bg-emerald-50/40">Menu Factory Reset terkunci permanen oleh kebijakan Android Enterprise.</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-800">Kontrol Banyak Cabang Toko</td>
                  <td className="p-4 text-slate-600">Rekap manual via spreadsheet yang rawan selisih data antar cabang.</td>
                  <td className="p-4 font-medium text-emerald-700 bg-emerald-50/40">Terpusat di 1 Dashboard Cloud dengan pembagian kuota &amp; hak akses per cabang.</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-800">Pelepasan Kontrak Saat Lunas</td>
                  <td className="p-4 text-slate-600">Tidak ada sistem kontrol perangkat sejak awal.</td>
                  <td className="p-4 font-medium text-emerald-700 bg-emerald-50/40">1-Klik unenroll jarak jauh tanpa nasabah perlu datang kembali ke toko.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================= FAQ KHUSUS PENGUNCI HP KREDIT ================= */}
      <section className="bg-[#f9fbfd] py-16 sm:py-20 px-5 sm:px-8 border-t border-slate-200/70">
        <div className="max-w-[980px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
              FAQ KREDIT &amp; CICILAN HP
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1e35] mt-3 tracking-tight">
              Pertanyaan Seputar Aplikasi Pengunci HP Kredit Amanin
            </h2>
          </div>

          <div className="space-y-3">
            {INSTALLMENT_FAQS.map((item) => (
              <div
                key={item.q}
                className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-2xs"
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
            Siap mengamankan bisnis kredit HP &amp; pembiayaan perangkat Anda?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Jadwalkan sesi demo singkat via WhatsApp untuk melihat langsung cara kerja penguncian layar HP cicilan secara real-time.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={waConsultationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-teal text-white font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2"
            >
              <span>Hubungi Spesialis Amanin via WhatsApp</span>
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
            © {new Date().getFullYear()} Amanin MDM Indonesia (amanin.cloud) — Solusi Mobile Device Management &amp; Pengunci HP Cicilan.
          </p>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
