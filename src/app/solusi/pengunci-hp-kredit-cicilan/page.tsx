import type { Metadata } from "next";
import { PengunciHpClient, type FaqItem } from "./PengunciHpClient";

export const metadata: Metadata = {
  title: "Aplikasi Pengunci HP Kredit & Cicilan Anti Reset (Mulai Rp10.000) | KitaPantau",
  description:
    "Aplikasi pengunci HP kredit & cicilan jarak jauh anti factory reset untuk toko HP, koperasi, & leasing. Mulai Rp10.000/HP/bulan, setup 2 menit via QR. Coba Gratis 7 Hari!",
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
    "KitaPantau MDM",
  ],
  alternates: {
    canonical: "https://kitapantau.com/solusi/pengunci-hp-kredit-cicilan",
  },
  openGraph: {
    title: "Aplikasi Pengunci HP Kredit & Cicilan Anti Reset | KitaPantau MDM",
    description:
      "Amankan unit HP cicilan dari risiko kredit macet. Kunci layar otomatis jarak jauh saat angsuran menunggak dan cegah factory reset paksa.",
    url: "https://kitapantau.com/solusi/pengunci-hp-kredit-cicilan",
    siteName: "KitaPantau MDM Indonesia",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "https://kitapantau.com/images/kitapantau-dual-phones.png",
        width: 800,
        height: 945,
        alt: "Aplikasi Pengunci HP Kredit & Cicilan KitaPantau MDM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aplikasi Pengunci HP Kredit & Cicilan Anti Reset | KitaPantau MDM",
    description:
      "Kunci layar HP cicilan jarak jauh saat menunggak & blokir factory reset untuk toko HP, koperasi, dan leasing.",
    images: ["https://kitapantau.com/images/kitapantau-dual-phones.png"],
  },
};

const INSTALLMENT_FAQS: FaqItem[] = [
  {
    q: "Apakah kunci KitaPantau akan hilang jika pembeli melakukan Reset Pabrik (Factory Reset)?",
    a: "Tidak. Proteksi KitaPantau tertanam langsung di sistem HP Android. Menu Reset Pabrik dari Pengaturan maupun reset paksa lewat tombol fisik HP otomatis diblokir selama cicilan belum lunas.",
  },
  {
    q: "Bagaimana tampilan HP pembeli saat dikunci karena telat bayar cicilan?",
    a: "Layar HP pembeli otomatis terkunci penuh dan menampilkan info tagihan yang tertunggak, nomor rekening/Virtual Account pembayaran, serta tombol hubungi admin toko. Pembeli tidak bisa membuka WhatsApp, kamera, game, atau aplikasi lain sampai angsuran dibayar.",
  },
  {
    q: "Berapa lama proses pemasangan sistem KitaPantau di HP baru sebelum diserahkan ke pembeli?",
    a: "Sangat cepat, hanya sekitar 2–3 menit. Admin toko cukup menyalakan HP, scan kode QR dari akun KitaPantau, dan proteksi anti-reset langsung aktif.",
  },
  {
    q: "Bagaimana jika cicilan pembeli sudah lunas sepenuhnya?",
    a: "Saat angsuran sudah lunas 100%, admin cukup klik tombol 'Lepas Proteksi' dari panel admin KitaPantau. HP akan langsung kembali normal sepenuhnya dari jarak jauh tanpa pembeli perlu datang lagi ke toko.",
  },
  {
    q: "Merek HP Android apa saja yang bisa dipasang sistem pengunci cicilan KitaPantau?",
    a: "KitaPantau mendukung hampir seluruh merek HP Android yang beredar di Indonesia seperti Samsung, Xiaomi, Redmi, POCO, OPPO, Vivo, Realme, Infinix, Tecno, dan Itel (Android 8.0 ke atas).",
  },
  {
    q: "Apakah sistem KitaPantau aman secara hukum dan tidak mengganggu privasi pembeli?",
    a: "Ya. Pemasangan sistem dilakukan secara terbuka dengan persetujuan pembeli di surat perjanjian kredit awal. KitaPantau hanya mengatur kunci layar dan blokir reset pabrik, tanpa mengintip isi chat WhatsApp, galeri foto, maupun kontak pribadi pembeli.",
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
          item: "https://kitapantau.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Aplikasi Pengunci HP Kredit & Cicilan",
          item: "https://kitapantau.com/solusi/pengunci-hp-kredit-cicilan",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "KitaPantau MDM | Aplikasi Pengunci HP Kredit & Cicilan",
      url: "https://kitapantau.com/solusi/pengunci-hp-kredit-cicilan",
      image: "https://kitapantau.com/images/kitapantau-dual-phones.png",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, Web",
      description:
        "Sistem pengunci HP kredit dan cicilan jarak jauh dengan proteksi anti factory reset untuk toko smartphone, koperasi, BPR, dan lembaga pembiayaan di Indonesia.",
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "10000",
        highPrice: "12000",
        priceCurrency: "IDR",
        offerCount: "2",
        availability: "https://schema.org/InStock",
        description:
          "Mulai Rp10.000/device/bulan (Bundling min. 50 device) atau Rp12.000/device/bulan (Non-Bundling tanpa minimum). Tersedia Coba Gratis 7 Hari untuk 2 perangkat.",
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
