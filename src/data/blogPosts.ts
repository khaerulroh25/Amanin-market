export type BlogFilterCategory =
  | "Semua"
  | "Kredit HP"
  | "Anti-Reset"
  | "MDM"
  | "Keamanan"
  | "Bisnis & Koperasi";

export type BlogPlaceholderVariant =
  | "anti-reset"
  | "comparison"
  | "remote-lock"
  | "business-credit";

export interface BlogPost {
  /** Slug unik untuk rute /blog/[slug] dan sinkronisasi API CRM-Marketing */
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  /** Label badge kategori yang tampil di kartu artikel */
  category: string;
  /** Tag filter untuk tombol filter & pencarian di halaman /blog */
  filterTags: Exclude<BlogFilterCategory, "Semua">[];
  /** URL gambar cover dari CRM-Marketing (opsional; fallback ke placeholder jika kosong) */
  coverImage?: string;
  illustrationVariant: BlogPlaceholderVariant;
  readTime: string;
  publishedAt: string;
  isFeatured?: boolean;
  popularRank?: number;
}

export const BLOG_CATEGORIES: BlogFilterCategory[] = [
  "Semua",
  "Kredit HP",
  "Anti-Reset",
  "MDM",
  "Keamanan",
  "Bisnis & Koperasi",
];

/**
 * Sumber data artikel blog.
 * Struktur field disiapkan agar mudah diganti/diisi langsung dari API CRM-Marketing.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "apakah-hp-kredit-bisa-di-reset-pabrik",
    href: "/blog/apakah-hp-kredit-bisa-di-reset-pabrik",
    title:
      "Apakah HP Kredit Bisa di Reset Pabrik? Ini Fakta & Cara Kerja Anti-Reset",
    excerpt:
      "Jawaban tuntas apakah HP cicilan bisa di-reset lewat Pengaturan atau Recovery Mode, beda App Lock biasa vs MDM + Google FRP, serta tips untuk toko HP & pembeli.",
    category: "ANTI-RESET",
    filterTags: ["Anti-Reset", "Kredit HP", "Keamanan"],
    illustrationVariant: "anti-reset",
    readTime: "5 menit baca",
    publishedAt: "9 Desember 2026",
    isFeatured: true,
    popularRank: 1,
  },
  {
    slug: "alternatif-payjoy-samsung-finance-toko-hp",
    href: "/blog/alternatif-payjoy-samsung-finance-toko-hp",
    title: "Alternatif PayJoy & Samsung Finance+ untuk Toko HP Kredit Mandiri",
    excerpt:
      "Perbandingan sistem pengunci kredit HP untuk usaha, perorangan, konter, dan koperasi: dukungan semua merek Android, kendali penuh margin, & biaya mulai Rp10.000/HP.",
    category: "MDM",
    filterTags: ["MDM", "Kredit HP", "Bisnis & Koperasi"],
    illustrationVariant: "comparison",
    readTime: "5 menit baca",
    publishedAt: "9 Desember 2026",
    popularRank: 2,
  },
  {
    slug: "cara-mengunci-hp-kredit-jarak-jauh",
    href: "/blog/cara-mengunci-hp-kredit-jarak-jauh",
    title: "Cara Mengunci HP Kredit Jarak Jauh (Anti Factory Reset) di Android",
    excerpt:
      "Mengapa aplikasi pengunci biasa mudah di-uninstall atau di-reset pabrik? Pelajari cara kerja Android Enterprise Device Owner & Enrollment QR agar unit cicilan benar-benar aman.",
    category: "KEAMANAN",
    filterTags: ["Keamanan", "Anti-Reset", "MDM"],
    illustrationVariant: "remote-lock",
    readTime: "5 menit baca",
    publishedAt: "5 Desember 2026",
  },
  {
    slug: "cara-buka-usaha-kredit-hp-aman",
    href: "/blog/cara-buka-usaha-kredit-hp-aman",
    title: "Cara Buka Usaha Kredit HP Aman & Anti Macet untuk Toko dan Pemula",
    excerpt:
      "Panduan lengkap dari skema DP ideal, verifikasi identitas pembeli, klausul surat perjanjian kredit, hingga hitungan biaya proteksi HP agar modal jutaan rupiah tetap terjaga.",
    category: "BISNIS & KOPERASI",
    filterTags: ["Bisnis & Koperasi", "Kredit HP"],
    illustrationVariant: "business-credit",
    readTime: "6 menit baca",
    publishedAt: "5 Desember 2026",
    popularRank: 3,
  },
];
