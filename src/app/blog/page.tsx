import type { Metadata } from "next";
import { BlogHubClient } from "@/components/BlogHubClient";
import { BLOG_POSTS } from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "Blog KitaPantau | Artikel Kredit HP Aman, Anti-Reset & MDM Android",
  description:
    "Kumpulan artikel dan insight praktis untuk pemilik toko HP, koperasi, leasing, dan tim IT tentang cara mengunci HP kredit jarak jauh, mencegah factory reset, serta penerapan Kiosk Mode Android.",
  alternates: {
    canonical: "https://kitapantau.com/blog",
  },
  openGraph: {
    title: "Blog KitaPantau | Artikel Kredit HP & MDM Android Indonesia",
    description:
      "Pelajari strategi bisnis kredit HP aman & minim risiko macet, cara kerja proteksi anti factory reset, dan manajemen perangkat Android perusahaan.",
    url: "https://kitapantau.com/blog",
    siteName: "KitaPantau MDM Indonesia",
    type: "website",
    locale: "id_ID",
  },
};

export default function BlogHubPage() {
  const jsonLd = {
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
        name: "Blog",
        item: "https://kitapantau.com/blog",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogHubClient posts={BLOG_POSTS} />
    </>
  );
}
