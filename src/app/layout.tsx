import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kitapantau.com"),
  title: "KitaPantau MDM Indonesia | Pengunci HP Kredit, Kiosk Mode & Kontrol Android",
  description:
    "Platform Mobile Device Management (MDM) Android Indonesia mulai Rp10.000/HP/bulan. Kunci HP cicilan jarak jauh anti-reset, Kiosk Mode kasir POS, & kontrol multi-cabang. Coba Gratis 7 Hari!",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "48x48" },
    ],
    shortcut: [{ url: "/favicon.png", type: "image/png", sizes: "48x48" }],
    apple: [{ url: "/favicon.png", type: "image/png", sizes: "48x48" }],
  },
  keywords: [
    "KitaPantau",
    "KitaPantau MDM",
    "Mobile Device Management",
    "Mobile Device Management Indonesia",
    "MDM Indonesia",
    "MDM Android Indonesia",
    "MDM Perangkat Cicilan",
    "Aplikasi Lock HP Cicilan",
    "Aplikasi Pengunci HP Kredit",
    "Sistem Keamanan HP Cicilan",
    "Cara Mengunci HP Kredit Jarak Jauh",
    "Aplikasi Blokir HP Cicilan Menunggak",
    "Software Kredit HP Tanpa Kartu Kredit",
    "Sistem Lock HP Leasing dan Koperasi",
    "Kontrol Perangkat Android",
    "Manajemen Perangkat Perusahaan",
    "Aplikasi Kontrol HP Operasional Kantor",
    "Kiosk Mode Android Perusahaan",
    "Aplikasi Inventaris HP Kantor",
    "Blokir Factory Reset Android",
    "Enrollment QR Android Enterprise",
    "Manajemen Perangkat Multi Cabang",
    "Enterprise MDM Android",
    "Jasa MDM Android Murah Terbaik",
  ],
  robots: "index, follow",
  alternates: {
    canonical: "https://kitapantau.com",
  },
  openGraph: {
    title: "KitaPantau | Mobile Device Management untuk Kontrol Perangkat Cicilan",
    description:
      "Kelola perangkat Android, terapkan kebijakan keamanan, distribusikan aplikasi, dan pantau perangkat dari satu dashboard dengan KitaPantau.",
    url: "https://kitapantau.com",
    siteName: "KitaPantau MDM Indonesia",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "https://kitapantau.com/images/kitapantau-dual-phones.png",
        width: 800,
        height: 945,
        alt: "KitaPantau | Mobile Device Management Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KitaPantau | Mobile Device Management untuk Kontrol Perangkat Cicilan",
    description:
      "Kelola, pantau, dan amankan perangkat Android cicilan & operasional bisnis dari satu dashboard.",
    images: ["https://kitapantau.com/images/kitapantau-dual-phones.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "KitaPantau",
      alternateName: "KitaPantau MDM Indonesia",
      url: "https://kitapantau.com",
      logo: "https://kitapantau.com/favicon.png",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "KitaPantau",
      url: "https://kitapantau.com",
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "KitaPantau | Mobile Management Platform",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, Web",
      description:
        "Platform Mobile Device Management (MDM) untuk mengelola perangkat Android, khususnya perangkat cicilan dan operasional multi-cabang, dalam satu dashboard yang aman dan mudah digunakan.",
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "10000",
        highPrice: "12000",
        priceCurrency: "IDR",
        offerCount: "2",
        availability: "https://schema.org/InStock",
        description:
          "Paket Non-Bundling Rp12.000/device/bulan (tanpa minimum) dan Bundling Rp10.000/device/bulan (min. 50 device). Tersedia Coba Gratis 7 Hari.",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Apa itu KitaPantau MDM (Mobile Device Management)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "KitaPantau adalah platform Mobile Device Management (MDM) di Indonesia untuk mengelola, memantau, dan mengunci perangkat Android jarak jauh, khususnya untuk pengamanan perangkat cicilan/kredit HP serta inventaris operasional perusahaan multi-cabang dalam satu dashboard.",
          },
        },
        {
          "@type": "Question",
          name: "Bagaimana cara kerja aplikasi pengunci HP kredit / cicilan di KitaPantau?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Saat perangkat Android didaftarkan melalui scan QR Enrollment KitaPantau, sistem memproteksi perangkat dari factory reset paksa dan memungkinkan admin melakukan lockdown layar jarak jauh secara instan apabila pembayaran cicilan menunggak.",
          },
        },
        {
          "@type": "Question",
          name: "Jenis perangkat Android apa saja yang didukung KitaPantau?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "KitaPantau mendukung berbagai merek smartphone dan tablet Android seperti Samsung, Xiaomi/Redmi, OPPO, Vivo, Realme, Infinix, dan lainnya mulai dari Android 8.0 ke atas dengan dukungan penuh Android Enterprise.",
          },
        },
        {
          "@type": "Question",
          name: "Apakah KitaPantau bisa digunakan untuk manajemen perangkat multi-cabang?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ya, KitaPantau dirancang khusus untuk operasional bisnis multi-cabang di seluruh Indonesia. Admin pusat dapat memantau kuota perangkat tiap cabang, menerapkan Kiosk Mode, mendistribusikan aplikasi kerja, dan mengatur hak akses (RBAC) per cabang.",
          },
        },
      ],
    },
  ];

  return (
    <html lang="id" className={inter.className}>
      <head>
        <meta name="theme-color" content="#07182d" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-[#00bfa5] selection:text-white">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
