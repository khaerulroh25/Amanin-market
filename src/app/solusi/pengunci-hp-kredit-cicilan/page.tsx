import type { Metadata } from "next";
import { PengunciHpClient, type FaqItem } from "./PengunciHpClient";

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

const INSTALLMENT_FAQS: FaqItem[] = [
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

export default function PengunciHpKreditPage() {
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PengunciHpClient faqs={INSTALLMENT_FAQS} />
    </>
  );
}
