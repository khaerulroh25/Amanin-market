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
  /** Label kategori utama (tampil di badge & breadcrumb) */
  category: string;
  /** Tag filter untuk tombol filter & sidebar kategori di halaman /blog */
  filterTags: Exclude<BlogFilterCategory, "Semua">[];
  /** Hashtag artikel untuk sidebar Tags & pencarian */
  tags: string[];
  /** URL gambar cover dari CRM-Marketing (opsional; fallback ke placeholder jika kosong) */
  coverImage?: string;
  illustrationVariant: BlogPlaceholderVariant;
  readTime: string;
  publishedAt: string;
  /** Jumlah pembaca dari CRM-Marketing (opsional; tidak tampil jika belum tersedia) */
  viewCount?: number;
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

export const BLOG_SIDEBAR_CATEGORIES: Exclude<BlogFilterCategory, "Semua">[] = [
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
    category: "Anti-Reset",
    filterTags: ["Anti-Reset", "Kredit HP", "Keamanan"],
    tags: ["hp-kredit", "factory-reset", "mdm", "android", "keamanan"],
    coverImage: "/images/blog/apakah-hp-kredit-bisa-di-reset-pabrik.jpg",
    illustrationVariant: "anti-reset",
    readTime: "5 menit baca",
    publishedAt: "9 Desember 2026",
    isFeatured: true,
    popularRank: 1,
  },
  {
    slug: "skema-pembiayaan-vs-mdm-mandiri-toko-hp",
    href: "/blog/skema-pembiayaan-vs-mdm-mandiri-toko-hp",
    title: "Skema Leasing Eksternal vs Sistem MDM Mandiri untuk Toko HP Kredit",
    excerpt:
      "Perbandingan model pembiayaan pihak ketiga dan sistem pengunci kredit HP mandiri untuk toko, perorangan, serta koperasi di beragam merek Android mulai Rp10.000/HP.",
    category: "MDM",
    filterTags: ["MDM", "Kredit HP", "Bisnis & Koperasi"],
    tags: ["hp-kredit", "mdm", "kredit-mandiri", "android"],
    coverImage: "/images/blog/skema-pembiayaan-vs-mdm-mandiri-toko-hp.jpg",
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
    category: "Keamanan",
    filterTags: ["Keamanan", "Anti-Reset", "MDM"],
    tags: ["hp-kredit", "factory-reset", "kiosk-mode", "keamanan", "android"],
    coverImage: "/images/blog/cara-mengunci-hp-kredit-jarak-jauh.jpg",
    illustrationVariant: "remote-lock",
    readTime: "5 menit baca",
    publishedAt: "5 Desember 2026",
  },
  {
    slug: "cara-buka-usaha-kredit-hp-aman",
    href: "/blog/cara-buka-usaha-kredit-hp-aman",
    title:
      "Cara Buka Usaha Kredit HP Aman & Minim Risiko Macet untuk Toko dan Pemula",
    excerpt:
      "Panduan lengkap dari skema DP ideal, verifikasi identitas pembeli, klausul surat perjanjian kredit, hingga hitungan biaya proteksi HP agar modal jutaan rupiah tetap terjaga.",
    category: "Bisnis & Koperasi",
    filterTags: ["Bisnis & Koperasi", "Kredit HP"],
    tags: ["hp-kredit", "kredit-mandiri", "mdm", "keamanan"],
    coverImage: "/images/blog/cara-buka-usaha-kredit-hp-aman.jpg",
    illustrationVariant: "business-credit",
    readTime: "6 menit baca",
    publishedAt: "5 Desember 2026",
    popularRank: 3,
  },
];

export function getBlogCategoryCounts(posts: BlogPost[]) {
  return BLOG_SIDEBAR_CATEGORIES.map((category) => ({
    name: category,
    count: posts.filter((post) => post.filterTags.includes(category)).length,
  }));
}

export function getAllBlogTags(posts: BlogPost[]) {
  const ordered = [
    "hp-kredit",
    "factory-reset",
    "mdm",
    "kiosk-mode",
    "android",
    "keamanan",
    "kredit-mandiri",
  ];
  const present = new Set(posts.flatMap((p) => p.tags));
  return ordered.filter((t) => present.has(t));
}
