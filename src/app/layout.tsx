import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amanin.cloud"),
  title: "Amanin — Mobile Device Management untuk Kontrol Perangkat Cicilan & Perusahaan",
  description:
    "Kelola, pantau, dan amankan perangkat Android dalam satu dashboard. Pantau status perangkat, atur kebijakan penggunaan, dan sederhanakan proses enrollment untuk operasional bisnis dan perangkat cicilan.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.png", type: "image/png", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    shortcut: [{ url: "/favicon.png", sizes: "48x48" }],
    apple: [{ url: "/favicon.png", sizes: "48x48" }],
  },
  keywords: [
    "Amanin",
    "Mobile Device Management",
    "MDM Indonesia",
    "MDM Perangkat Cicilan",
    "Kontrol Perangkat Android",
    "Manajemen Perangkat Perusahaan",
    "Aplikasi Lock HP Cicilan",
    "Enterprise MDM Android",
  ],
  robots: "index, follow",
  alternates: {
    canonical: "https://amanin.cloud",
  },
  openGraph: {
    title: "Amanin — Mobile Device Management untuk Kontrol Perangkat Cicilan",
    description:
      "Kelola perangkat Android, terapkan kebijakan keamanan, distribusikan aplikasi, dan pantau perangkat dari satu dashboard dengan Amanin.",
    url: "https://amanin.cloud",
    siteName: "Amanin MDM Indonesia",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "https://amanin.cloud/images/amanin-dual-phones.png",
        width: 800,
        height: 945,
        alt: "Amanin — Mobile Device Management Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amanin — Mobile Device Management untuk Kontrol Perangkat Cicilan",
    description:
      "Kelola, pantau, dan amankan perangkat Android cicilan & operasional bisnis dari satu dashboard.",
    images: ["https://amanin.cloud/images/amanin-dual-phones.png"],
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
      name: "Amanin",
      alternateName: "Amanin MDM Indonesia",
      url: "https://amanin.cloud",
      logo: "https://amanin.cloud/favicon.png",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Amanin",
      url: "https://amanin.cloud",
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Amanin — Mobile Management Platform",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, Web",
      description:
        "Platform Mobile Device Management (MDM) untuk mengelola perangkat Android, khususnya perangkat cicilan dan operasional multi-cabang, dalam satu dashboard yang aman dan mudah digunakan.",
      offers: {
        "@type": "Offer",
        priceCurrency: "IDR",
        availability: "https://schema.org/InStock",
      },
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
        {children}
      </body>
    </html>
  );
}
