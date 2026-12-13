import React from "react";
import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BlogArticleThumbPlaceholder } from "@/components/BlogPlaceholderArt";
import { BLOG_POSTS, type BlogPlaceholderVariant } from "@/data/blogPosts";

const REGISTER_URL = "https://system.kitapantau.com/register";
const DEFAULT_SCHEMA_IMAGE =
  "https://kitapantau.com/images/kitapantau-dual-phones.png";

export interface ArticleFaqItem {
  q: string;
  a: string;
}

export interface ArticleTocItem {
  id: string;
  label: string;
}

export interface ArticleRelatedLink {
  href: string;
  badge?: string;
  title: string;
  desc: string;
}

interface BlogArticleLayoutProps {
  slug: string;
  category: string;
  breadcrumbTitle: string;
  title: string;
  lead: string;
  schemaHeadline: string;
  schemaDescription: string;
  author?: string;
  publishedAt: string;
  dateIso: string;
  readTime: string;
  illustrationVariant: BlogPlaceholderVariant;
  coverImage?: string;
  quickSummaryBadge?: string;
  quickSummaryTitle: string;
  quickSummaryNote?: string;
  tocItems: ArticleTocItem[];
  midCtaEyebrow: string;
  midCtaTitle: string;
  midCtaDesc: string;
  faqTitle?: string;
  faqs: ArticleFaqItem[];
  relatedLinks: ArticleRelatedLink[];
  children: React.ReactNode;
}

export function BlogArticleLayout({
  slug,
  category,
  breadcrumbTitle,
  title,
  lead,
  schemaHeadline,
  schemaDescription,
  author = "Tim KitaPantau MDM Indonesia",
  publishedAt,
  dateIso,
  readTime,
  illustrationVariant,
  coverImage,
  quickSummaryBadge = "RINGKASAN CEPAT",
  quickSummaryTitle,
  quickSummaryNote,
  tocItems,
  midCtaEyebrow,
  midCtaTitle,
  midCtaDesc,
  faqTitle = "Pertanyaan Umum",
  faqs,
  relatedLinks,
  children,
}: BlogArticleLayoutProps) {
  const canonicalUrl = `https://kitapantau.com/blog/${slug}`;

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
          name: "Blog",
          item: "https://kitapantau.com/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: breadcrumbTitle,
          item: canonicalUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: schemaHeadline,
      description: schemaDescription,
      image: coverImage || DEFAULT_SCHEMA_IMAGE,
      author: {
        "@type": "Organization",
        name: author,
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
      datePublished: dateIso,
      dateModified: dateIso,
      mainEntityOfPage: canonicalUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];

  const popularSidebarPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(
    0,
    3
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f8fa] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Consistent Full Header + Hero */}
      <div className="bg-hero-gradient text-white">
        <header className="relative z-30 max-w-[1240px] mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-4 border-b border-white/[0.07]">
          <Link href="/" aria-label="KitaPantau Beranda" className="shrink-0">
            <KitaPantauLogo size="md" />
          </Link>

          <nav
            aria-label="Navigasi Blog"
            className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300"
          >
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
            </Link>
            <Link
              href="/solusi/pengunci-hp-kredit-cicilan"
              className="hover:text-[#22ebcb] transition"
            >
              Pengunci HP Kredit
            </Link>
            <Link
              href="/solusi/mdm-android-perusahaan"
              className="hover:text-[#22ebcb] transition"
            >
              MDM Perusahaan
            </Link>
            <Link
              href="/solusi/kiosk-mode-tablet-kasir-pos"
              className="hover:text-[#22ebcb] transition"
            >
              Kiosk Mode POS
            </Link>
            <Link href="/blog" className="text-[#22ebcb] font-semibold">
              Blog
            </Link>
          </nav>

          <a
            href={REGISTER_URL}
            className="btn-teal text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg inline-flex items-center gap-2 shrink-0"
          >
            <span>Coba Gratis</span>
            <span aria-hidden="true">→</span>
          </a>
        </header>

        <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-7 sm:pt-10 pb-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-[#22ebcb] transition">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-200 font-medium">
              {breadcrumbTitle}
            </span>
          </nav>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mb-4">
              <span className="px-3 py-1 rounded-full bg-white/[0.08] border border-[#22ebcb]/30 text-[#22ebcb] font-bold uppercase tracking-wider text-[10.5px]">
                {category}
              </span>
              <span>
                Oleh <strong className="text-white font-semibold">{author}</strong>
              </span>
              <span aria-hidden="true">•</span>
              <span>Diperbarui {publishedAt}</span>
              <span aria-hidden="true">•</span>
              <span>{readTime}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight leading-[1.18]">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-slate-300/90 mt-4 leading-relaxed">
              {lead}
            </p>
          </div>
        </section>
      </div>

      {/* Main 2-Column Article Container (Left-aligned strictly to 1240px gutter) */}
      <main className="flex-1 py-10 sm:py-14 px-5 sm:px-8">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Main Article Content */}
          <article className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 shadow-[0_10px_35px_rgba(15,23,42,0.04)] p-6 sm:p-9 space-y-9 text-slate-700 leading-relaxed min-w-0">
            {/* Cover Image / Placeholder Banner */}
            <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-200/80">
              {coverImage ? (
                <img
                  src={coverImage}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <BlogArticleThumbPlaceholder variant={illustrationVariant} />
              )}
            </div>

            {/* Standardized Key Summary Box (Featured Snippet Friendly) */}
            <div className="rounded-2xl bg-[#f0fdfa] border-2 border-[#00bfa5] p-5 sm:p-6 space-y-2.5">
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#00bfa5] text-[#041527] text-[10.5px] font-extrabold uppercase tracking-wider">
                {quickSummaryBadge}
              </span>
              <p className="text-sm sm:text-base font-bold text-[#0c1e35] leading-relaxed">
                {quickSummaryTitle}
              </p>
              {quickSummaryNote && (
                <p className="text-xs sm:text-sm text-[#0f535c] leading-relaxed">
                  {quickSummaryNote}
                </p>
              )}
            </div>

            {/* Article Body Sections */}
            <div className="space-y-9">{children}</div>

            {/* Standardized Mid-Article CTA Banner */}
            <div className="rounded-2xl bg-gradient-to-br from-[#07182d] to-[#082d3f] text-white p-6 sm:p-8 border border-[#00bfa5]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#22ebcb]">
                  {midCtaEyebrow}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold">{midCtaTitle}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {midCtaDesc}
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

            {/* Standardized FAQ Block */}
            <section id="faq" className="space-y-4 pt-2 scroll-mt-8">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c1e35]">
                {faqTitle}
              </h2>
              <div className="space-y-3">
                {faqs.map((item) => (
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

            {/* Standardized Related Links ("Baca Juga") */}
            <section className="pt-6 border-t border-slate-200">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Baca Juga
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group rounded-xl border border-slate-200 hover:border-[#00bfa5] p-4 transition bg-white"
                  >
                    {link.badge && (
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#00897b] mb-1">
                        {link.badge}
                      </span>
                    )}
                    <span className="block text-sm font-bold text-[#0c1e35] group-hover:text-[#00897b] transition">
                      {link.title}
                    </span>
                    <span className="block text-xs text-slate-500 mt-1 leading-relaxed">
                      {link.desc}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </article>

          {/* Right Column: Sticky Sidebar (Table of Contents + Trial CTA + Other Posts) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-6 space-y-6">
            {/* Table of Contents */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-[0_6px_24px_rgba(15,23,42,0.03)]">
              <h2 className="text-sm font-extrabold text-[#0c1e35] uppercase tracking-wider pb-3 border-b border-slate-100">
                Daftar Isi Artikel
              </h2>
              <nav aria-label="Daftar Isi" className="mt-3 space-y-1.5">
                {tocItems.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex items-start gap-2.5 py-1.5 text-xs sm:text-[13px] text-slate-600 hover:text-[#00897b] font-medium transition"
                  >
                    <span className="w-5 h-5 rounded bg-[#e6f7f4] text-[#00897b] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </a>
                ))}
                <a
                  href="#faq"
                  className="flex items-start gap-2.5 py-1.5 text-xs sm:text-[13px] text-slate-600 hover:text-[#00897b] font-medium transition"
                >
                  <span className="w-5 h-5 rounded bg-[#e6f7f4] text-[#00897b] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    {tocItems.length + 1}
                  </span>
                  <span className="leading-snug">{faqTitle}</span>
                </a>
              </nav>
            </div>

            {/* Sidebar Conversion Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#062433] via-[#041b27] to-[#03131d] text-white p-6 border border-[#00bfa5]/60 shadow-[0_16px_40px_rgba(0,168,150,0.16)] space-y-3.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#4df0d4] text-[#042422] text-[10px] font-extrabold uppercase tracking-wider">
                UJI COBA GRATIS 7 HARI
              </span>
              <h3 className="text-lg font-extrabold leading-snug">
                Lindungi Unit Kredit &amp; Perangkat Bisnis Anda
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Pasang proteksi anti-reset lewat QR dalam 2 menit. Mulai dari 1
                HP tanpa minimum atau Bundling Rp10.000/device/bulan.
              </p>
              <a
                href={REGISTER_URL}
                className="btn-teal w-full text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2"
              >
                <span>Coba Gratis Sekarang</span>
                <span aria-hidden="true">→</span>
              </a>
              <p className="text-[11px] text-slate-400 text-center">
                Kuota 2 perangkat • Tanpa kartu kredit
              </p>
            </div>

            {/* Other Blog Articles */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-[0_6px_24px_rgba(15,23,42,0.03)]">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="text-sm font-extrabold text-[#0c1e35] uppercase tracking-wider">
                  Artikel Lainnya
                </h2>
                <Link
                  href="/blog"
                  className="text-[11px] font-bold text-[#00897b] hover:underline"
                >
                  Semua →
                </Link>
              </div>
              <div className="divide-y divide-slate-100">
                {popularSidebarPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={post.href}
                    className="group block py-3 last:pb-0"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#00897b]">
                      {post.category}
                    </span>
                    <span className="block text-xs font-bold text-[#0c1e35] group-hover:text-[#00897b] transition mt-0.5 leading-snug">
                      {post.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Consistent Dark Footer */}
      <footer className="bg-[#061527] text-slate-400 py-8 px-5 sm:px-8 border-t border-white/10">
        <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
            </Link>
            <Link href="/blog" className="hover:text-[#22ebcb] transition">
              Blog KitaPantau
            </Link>
            <Link
              href="/solusi/pengunci-hp-kredit-cicilan"
              className="hover:text-[#22ebcb] transition"
            >
              Pengunci HP Kredit &amp; Cicilan
            </Link>
            <Link
              href="/solusi/mdm-android-perusahaan"
              className="hover:text-[#22ebcb] transition"
            >
              MDM Android Perusahaan
            </Link>
            <Link
              href="/solusi/kiosk-mode-tablet-kasir-pos"
              className="hover:text-[#22ebcb] transition"
            >
              Kiosk Mode Kasir POS
            </Link>
          </div>
          <span className="text-slate-500">
            © {new Date().getFullYear()} KitaPantau MDM Indonesia
          </span>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
