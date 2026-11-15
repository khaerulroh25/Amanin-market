import type { Metadata } from "next";
import Link from "next/link";
import { AmaninLogo } from "@/components/AmaninLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const WHATSAPP_NUMBER = "6285814064274";

export const metadata: Metadata = {
  title: "Aplikasi Pengunci HP Kredit & Cicilan Anti Reset | Amanin",
  description:
    "Aplikasi pengunci HP kredit & cicilan otomatis untuk toko HP, koperasi, dan leasing. Kunci layar jarak jauh & blokir factory reset. Jadwalkan demo gratis!",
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
    title: "Aplikasi Pengunci HP Kredit & Cicilan Anti Reset | Amanin MDM",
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
  twitter: {
    card: "summary_large_image",
    title: "Aplikasi Pengunci HP Kredit & Cicilan Anti Reset | Amanin MDM",
    description:
      "Kunci layar HP cicilan jarak jauh saat menunggak & blokir factory reset untuk toko HP, koperasi, dan leasing.",
    images: ["https://amanin.cloud/images/amanin-dual-phones.png"],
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
  {
    q: "Apakah Amanin MDM aman secara hukum dan tidak melanggar privasi nasabah?",
    a: "Ya. Pemasangan sistem pengunci dilakukan secara transparan dengan persetujuan nasabah pada akad perjanjian kredit di awal. Amanin hanya mengelola kebijakan penguncian layar dan pencegahan reset pabrik, serta tidak mengakses data pribadi nasabah seperti isi chat WhatsApp, galeri foto, maupun kontak.",
  },
];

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
      url: "https://amanin.cloud/solusi/pengunci-hp-kredit-cicilan",
      image: "https://amanin.cloud/images/amanin-dual-phones.png",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, Web",
      description:
        "Sistem pengunci HP kredit dan cicilan jarak jauh dengan proteksi anti factory reset untuk toko smartphone, koperasi, BPR, dan lembaga pembiayaan di Indonesia.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "IDR",
        availability: "https://schema.org/InStock",
        description: "Tersedia sesi demo dan konsultasi gratis sebelum berlangganan.",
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

  const workflowSteps = [
    {
      step: "01",
      tag: "Aktivasi 2 Menit",
      title: "Scan Enrollment QR",
      desc: "Saat serah terima unit di toko atau kantor cabang, pindai QR Amanin untuk mengaktifkan proteksi Android Enterprise Device Owner.",
      icon: <QrCodeIcon className="w-5 h-5" />,
    },
    {
      step: "02",
      tag: "Anti Factory Reset",
      title: "Blokir Reset & Uninstall",
      desc: "Nasabah tidak dapat menghapus aplikasi pengaman, masuk ke mode reset pabrik (Recovery), maupun mengganti ROM perangkat.",
      icon: <ShieldCheckIcon className="w-5 h-5" />,
    },
    {
      step: "03",
      tag: "1-Klik Lockdown",
      title: "Kunci Saat Menunggak",
      desc: "Jika pembayaran terlambat, kunci perangkat dari dashboard. Layar HP otomatis terkunci dan menampilkan detail tagihan serta kontak admin.",
      icon: <LockClosedIcon className="w-5 h-5" />,
    },
    {
      step: "04",
      tag: "Remote Release",
      title: "Buka & Lepas Saat Lunas",
      desc: "Buka kunci seketika setelah angsuran dibayar, dan lepaskan proteksi permanen jarak jauh saat cicilan lunas tanpa perlu ke toko.",
      icon: <UnlockIcon className="w-5 h-5" />,
    },
  ];

  const comparisonRows = [
    {
      aspect: "Saat Nasabah Menunggak Cicilan",
      manual: "Harus menagih manual ke rumah; nomor WA admin sering diblokir nasabah.",
      amanin: "Layar HP langsung dikunci jarak jauh; nasabah sendiri yang menghubungi admin untuk membayar.",
    },
    {
      aspect: "Risiko Factory Reset / Dijual Lagi",
      manual: "Sangat rawan di-reset pabrik lalu digadaikan atau dijual ke pihak ketiga.",
      amanin: "Menu Factory Reset & mode pemulihan terkunci permanen oleh kebijakan Android Enterprise.",
    },
    {
      aspect: "Kontrol Banyak Cabang Toko",
      manual: "Rekap manual via spreadsheet yang rawan selisih data antar cabang.",
      amanin: "Terpusat di 1 Dashboard Cloud dengan pembagian kuota & hak akses per cabang.",
    },
    {
      aspect: "Pelepasan Kontrak Saat Lunas",
      manual: "Tidak ada sistem kontrol perangkat sejak awal serah terima unit.",
      amanin: "1-Klik unenroll jarak jauh tanpa nasabah perlu datang kembali ke toko.",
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
        <header className="relative z-30 max-w-[1140px] mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-4 border-b border-white/[0.06]">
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
            <a
              id="cta-header-wa"
              href={waConsultationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group btn-teal text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg inline-flex items-center gap-2"
            >
              <span>Coba Simulasi Lock HP</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </header>

        <section className="relative z-20 max-w-[1140px] mx-auto px-5 sm:px-8 pt-7 sm:pt-10 pb-16 lg:pb-20">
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
                  Jarak Jauh (Anti Factory Reset)
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-2xl">
                Jalankan layanan cicilan smartphone mandiri dengan lebih aman.{" "}
                <strong className="text-white font-semibold">Amanin MDM</strong>{" "}
                membantu toko HP, distributor gadget, koperasi simpan pinjam, dan leasing mengunci layar perangkat secara otomatis saat angsuran menunggak serta mencegah unit di-reset paksa atau dijual ulang.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs sm:text-sm text-slate-200">
                {[
                  "Kunci layar instan via Dashboard Cloud",
                  "Blokir Factory Reset & Safe Mode",
                  "Support Samsung, Xiaomi, OPPO, Vivo, Infinix",
                  "Aktivasi cepat 2 menit via Scan QR",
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
                  <a
                    id="cta-hero-wa"
                    href={waConsultationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group btn-teal text-white font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2.5"
                  >
                    <span>Minta Demo &amp; Daftar Harga</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="#cara-kerja-lock"
                    className="btn-secondary-shimmer px-6 py-3 rounded-lg border border-slate-500/60 bg-white/[0.03] hover:bg-white/[0.08] text-white font-semibold text-sm transition"
                  >
                    Lihat Cara Kerja
                  </a>
                </div>
                <p className="text-xs text-slate-400">
                  Simulasi demo langsung via WhatsApp • Tanpa komitmen awal
                </p>
              </div>
            </div>

            {/* Right Visual: Locked Device App Screen Mockup */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[340px] sm:max-w-[360px]">
                <div
                  className="absolute -inset-4 rounded-[36px] bg-[#00bfa5]/15 blur-2xl pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#081b31]/90 shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
                  <img
                    src="/images/Locked Device App Screen Mockup.png"
                    alt="Tampilan layar HP cicilan terkunci otomatis oleh aplikasi pengunci HP kredit Amanin MDM"
                    width={1024}
                    height={1536}
                    className="w-full h-auto block object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ================= CARA KERJA AMANIN MDM ================= */}
      <section id="cara-kerja-lock" className="bg-[#f9fbfd] py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-[1140px] mx-auto">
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
            {/* Subtle desktop connector line */}
            <div
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-slate-200 z-0"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {workflowSteps.map((item) => (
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

      {/* ================= PERBANDINGAN TANPA MDM VS AMANIN MDM ================= */}
      <section id="perbandingan" className="bg-white py-16 sm:py-20 px-5 sm:px-8 border-t border-slate-200/70">
        <div className="max-w-[980px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold tracking-wide">
              Perbandingan Operasional
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1e35] mt-3 tracking-tight">
              Kredit HP Tanpa Proteksi vs Dengan Amanin MDM
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#071a2f] text-white">
                  <th className="p-4 font-bold w-[28%]">Aspek Keamanan Bisnis</th>
                  <th className="p-4 font-bold text-rose-200 w-[36%]">Kredit Manual (Tanpa MDM)</th>
                  <th className="p-4 font-bold text-[#22ebcb] bg-[#0b2542] w-[36%]">Dengan Amanin MDM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {comparisonRows.map((row) => (
                  <tr key={row.aspect}>
                    <td className="p-4 font-semibold text-slate-800 align-top">
                      {row.aspect}
                    </td>
                    <td className="p-4 text-slate-600 align-top">
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                          <XMarkIcon className="w-3 h-3" />
                        </span>
                        <span>{row.manual}</span>
                      </div>
                    </td>
                    <td className="p-4 font-medium text-slate-800 bg-emerald-50/45 align-top">
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                          <CheckIcon className="w-3 h-3" />
                        </span>
                        <span>{row.amanin}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================= KEPERCAYAAN, LEGALITAS & ROI ================= */}
      <section id="keamanan-legalitas" className="bg-[#f9fbfd] py-16 sm:py-20 px-5 sm:px-8 border-t border-slate-200/70">
        <div className="max-w-[1140px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-xs font-semibold tracking-wide">
              Keamanan &amp; Nilai Bisnis
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c1e35] mt-3 tracking-tight">
              Aman secara prosedur, melindungi margin bisnis Anda
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#eaf6f6] text-[#0f535c] flex items-center justify-center">
                <DocumentCheckIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0c1e35]">
                Berbasis Persetujuan Akad
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                Aktivasi MDM dilakukan secara transparan saat serah terima unit dengan persetujuan tertulis nasabah pada perjanjian kredit atau sewa-beli.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#eaf6f6] text-[#0f535c] flex items-center justify-center">
                <ShieldCheckIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0c1e35]">
                Privasi Nasabah Terjaga
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                Amanin hanya mengatur kebijakan penguncian layar dan pemblokiran reset pabrik—tidak menyadap chat WhatsApp, foto galeri, maupun data pribadi nasabah.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#eaf6f6] text-[#0f535c] flex items-center justify-center">
                <TrendingUpIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0c1e35]">
                Proteksi Aset &amp; ROI Jelas
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                Mencegah 1 unit smartphone gagal bayar atau dijual paksa sudah menyelamatkan omzet jutaan rupiah—jauh melampaui biaya lisensi perangkat per unit.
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
            {INSTALLMENT_FAQS.map((item, idx) => (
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
            Jadwalkan sesi demo singkat via WhatsApp untuk melihat langsung cara kerja penguncian layar HP cicilan secara real-time.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              id="cta-footer-wa"
              href={waConsultationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group btn-teal text-white font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2"
            >
              <span>Hubungi Spesialis Amanin via WhatsApp</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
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

      <FloatingWhatsApp />
    </div>
  );
}
