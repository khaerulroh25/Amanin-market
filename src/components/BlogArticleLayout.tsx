import React from "react";
import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BlogArticleThumbPlaceholder } from "@/components/BlogPlaceholderArt";
import {
  ArticleTocAccordion,
  type ArticleTocItem,
} from "@/components/ArticleTocAccordion";
import {
  BLOG_POSTS,
  getAllBlogTags,
  getBlogCategoryCounts,
  type BlogPlaceholderVariant,
} from "@/data/blogPosts";

const REGISTER_URL = "https://system.kitapantau.com/register";
const DEFAULT_SCHEMA_IMAGE =
  "https://kitapantau.com/images/kitapantau-dual-phones.png";

export interface ArticleFaqItem {
  q: string;
  a: string;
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
  authorName?: string;
  authorRole?: string;
  publishedAt: string;
  dateIso: string;
  readTime: string;
  viewCount?: number;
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

function SidebarShieldPhoneSvg() {
  return (
    <svg
      viewBox="0 0 88 96"
      className="w-20 h-22 shrink-0 drop-shadow-[0_10px_18px_rgba(0,168,150,0.2)] select-none pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sbPhoneScreen" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#0f4c55" />
          <stop offset="100%" stopColor="#051c29" />
        </linearGradient>
        <linearGradient id="sbShield" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#4df0d4" />
          <stop offset="100%" stopColor="#00a896" />
        </linearGradient>
      </defs>
      <circle cx="46" cy="52" r="34" fill="#dff7f1" />
      <g transform="translate(18, 6) rotate(4)">
        <rect
          x="0"
          y="0"
          width="52"
          height="84"
          rx="10"
          fill="#0f172a"
          stroke="#334155"
          strokeWidth="1.5"
        />
        <rect
          x="3.5"
          y="3.5"
          width="45"
          height="77"
          rx="7.5"
          fill="url(#sbPhoneScreen)"
        />
        <rect x="19" y="6" width="14" height="2" rx="1" fill="#091523" />
        <path
          d="M26 24 L40 29.5 V41 C40 50.5 34 58.5 26 62 C18 58.5 12 50.5 12 41 V29.5 L26 24 Z"
          fill="url(#sbShield)"
          stroke="#ffffff"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <path
          d="M20.5 42.5 L24.2 46.2 L31.5 38.8"
          stroke="#042422"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

export function BlogArticleLayout({
  slug,
  category,
  breadcrumbTitle,
  title,
  lead,
  schemaHeadline,
  schemaDescription,
  authorName = "Muhammad Khaerul Rahman",
  authorRole = "Tim KitaPantau",
  publishedAt,
  dateIso,
  readTime,
  viewCount,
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
  const postMeta = BLOG_POSTS.find((p) => p.slug === slug);
  const resolvedCoverImage = coverImage ?? postMeta?.coverImage;
  const resolvedSchemaImage = resolvedCoverImage
    ? resolvedCoverImage.startsWith("http")
      ? resolvedCoverImage
      : `https://kitapantau.com${resolvedCoverImage}`
    : DEFAULT_SCHEMA_IMAGE;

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
      image: resolvedSchemaImage,
      author: {
        "@type": "Person",
        name: authorName,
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

  const relatedSidebarPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(
    0,
    3
  );
  const categoryCounts = getBlogCategoryCounts(BLOG_POSTS);
  const allTags = getAllBlogTags(BLOG_POSTS);
  const authorInitials = authorName
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7f9] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Slim Global Top Navbar (Matches Homepage max-w-1240px Gutter) */}
      <div className="bg-[#061527] text-white border-b border-white/[0.08]">
        <header className="relative z-30 max-w-[1240px] mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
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
          </a>
        </header>
      </div>

      {/* Main Clean Editorial 2-Column Layout */}
      <main className="flex-1 py-7 sm:py-10 px-5 sm:px-8">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Cols: Clean White Editorial Article Canvas */}
          <article className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/85 shadow-[0_8px_30px_rgba(15,23,42,0.035)] p-6 sm:p-9 space-y-6 text-slate-700 leading-relaxed min-w-0">
            {/* 1. Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-slate-500"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 hover:text-[#00897b] transition"
              >
                <svg
                  className="w-3.5 h-3.5 text-slate-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5Z" />
                </svg>
                <span>Beranda</span>
              </Link>
              <span aria-hidden="true" className="text-slate-300">
                ›
              </span>
              <Link href="/blog" className="hover:text-[#00897b] transition">
                Blog
              </Link>
              <span aria-hidden="true" className="text-slate-300">
                ›
              </span>
              <Link
                href={`/blog?category=${encodeURIComponent(category)}`}
                className="hover:text-[#00897b] transition"
              >
                {category}
              </Link>
              <span aria-hidden="true" className="text-slate-300">
                ›
              </span>
              <span className="text-slate-800 font-semibold truncate max-w-[260px] sm:max-w-none">
                {breadcrumbTitle}
              </span>
            </nav>

            {/* Category Tag + 2. Headline H1 */}
            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded-md bg-[#dff5ee] text-[#0b5e54] text-[11px] font-bold">
                {category}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#0c1e35] tracking-tight leading-[1.2]">
                {title}
              </h1>
            </div>

            {/* 3. Author & Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100 text-xs text-slate-500">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00bfa5] to-[#0284c7] text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-2xs">
                  {authorInitials}
                </span>
                <div>
                  <p className="font-bold text-[#0c1e35] text-xs sm:text-[13px] leading-tight">
                    {authorName}
                  </p>
                  <p className="text-[11px] text-slate-500">{authorRole}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px]">
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    className="w-3.5 h-3.5 text-slate-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>{publishedAt}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    className="w-3.5 h-3.5 text-slate-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15 14" />
                  </svg>
                  <span>{readTime}</span>
                </span>
                {typeof viewCount === "number" && (
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      className="w-3.5 h-3.5 text-slate-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <span>
                      {viewCount.toLocaleString("id-ID")} kali dibaca
                    </span>
                  </span>
                )}
              </div>
            </div>

            {/* 4. Cover Image Banner (16:9) */}
            <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-200/80">
              {resolvedCoverImage ? (
                <img
                  src={resolvedCoverImage}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <BlogArticleThumbPlaceholder variant={illustrationVariant} />
              )}
            </div>

            {/* 5. Lead Intro Narrative */}
            <p className="text-sm sm:text-[15.5px] text-slate-700 leading-relaxed">
              {lead}
            </p>

            {/* 6. Inline Collapsible Daftar Isi */}
            <ArticleTocAccordion items={tocItems} faqTitle={faqTitle} />

            {/* Quick Highlight / Featured Snippet Box */}
            <div className="rounded-2xl bg-[#f0fdfa] border border-[#99e2d4] p-5 space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#00a896] text-white text-[10px] font-extrabold uppercase tracking-wider">
                {quickSummaryBadge}
              </span>
              <p className="text-xs sm:text-sm font-bold text-[#0c1e35] leading-relaxed">
                {quickSummaryTitle}
              </p>
              {quickSummaryNote && (
                <p className="text-xs text-[#0f535c] leading-relaxed">
                  {quickSummaryNote}
                </p>
              )}
            </div>

            {/* 7. Article Body Sections */}
            <div className="space-y-8 pt-1">{children}</div>

            {/* Mid-Article CTA Banner */}
            <div className="rounded-2xl bg-gradient-to-br from-[#07182d] to-[#082d3f] text-white p-6 sm:p-7 border border-[#00bfa5]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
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
              </a>
            </div>

            {/* FAQ Section */}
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

            {/* Baca Juga Bottom Grid */}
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

          {/* Right 4 Cols: Editorial Sticky Sidebar (Promo Card, 8. Artikel Terkait, 9. Kategori, 10. Tags) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-6 space-y-6">
            {/* Light Promo Card with Shield-Phone Illustration */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-[0_6px_24px_rgba(15,23,42,0.035)] space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-base sm:text-lg font-extrabold text-[#0c1e35] leading-snug">
                  Kelola Perangkat Kredit Lebih Aman dengan{" "}
                  <span className="text-[#00897b]">KitaPantau</span>
                </h2>
                <SidebarShieldPhoneSvg />
              </div>

              <ul className="space-y-2 text-xs sm:text-[13px] text-slate-700 font-medium">
                {[
                  "Cegah reset pabrik",
                  "Kunci aplikasi & layar jarak jauh",
                  "Pantau perangkat secara real-time",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <span className="w-4.5 h-4.5 rounded-full bg-[#dff5ee] text-[#059669] flex items-center justify-center text-[10px] font-bold shrink-0">
                      ✓
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <a
                href={REGISTER_URL}
                className="btn-teal w-full text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2"
              >
                <span>Coba Gratis 7 Hari</span>
              </a>
            </div>

            {/* 8. Artikel Terkait (with Thumbnails) */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-[0_6px_24px_rgba(15,23,42,0.035)]">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="text-sm sm:text-base font-extrabold text-[#0c1e35]">
                  Artikel Terkait
                </h2>
                <Link
                  href="/blog"
                  className="text-xs font-bold text-[#00897b] hover:underline"
                >
                  Semua
                </Link>
              </div>
              <div className="divide-y divide-slate-100">
                {relatedSidebarPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={post.href}
                    className="group py-3.5 last:pb-0 flex items-start gap-3"
                  >
                    <div className="w-24 aspect-video rounded-lg overflow-hidden shrink-0 border border-slate-200/80">
                      {post.coverImage ? (
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <BlogArticleThumbPlaceholder
                          variant={post.illustrationVariant}
                          compact
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-[#0c1e35] group-hover:text-[#00897b] transition leading-snug line-clamp-2">
                        {post.title}
                      </span>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-400">
                        <svg
                          className="w-3 h-3"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <polyline points="12 7 12 12 15 14" />
                        </svg>
                        <span>{post.readTime}</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* 9. Kategori (Dynamic Counts from BLOG_POSTS) */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-[0_6px_24px_rgba(15,23,42,0.035)]">
              <h2 className="text-sm sm:text-base font-extrabold text-[#0c1e35] pb-3 border-b border-slate-100">
                Kategori
              </h2>
              <ul className="divide-y divide-slate-100">
                {categoryCounts.map((cat) => (
                  <li key={cat.name}>
                    <Link
                      href={`/blog?category=${encodeURIComponent(cat.name)}`}
                      className="group py-2.5 flex items-center justify-between text-xs sm:text-[13px] text-slate-600 hover:text-[#00897b] transition"
                    >
                      <span className="inline-flex items-center gap-2 font-medium">
                        <svg
                          className="w-4 h-4 text-slate-400 group-hover:text-[#00897b] transition"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          aria-hidden="true"
                        >
                          <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
                        </svg>
                        <span>{cat.name}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        ({cat.count})
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 10. Tags */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-[0_6px_24px_rgba(15,23,42,0.035)]">
              <h2 className="text-sm sm:text-base font-extrabold text-[#0c1e35] pb-3 border-b border-slate-100">
                Tags
              </h2>
              <div className="pt-3.5 flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="px-2.5 py-1 rounded-md bg-[#eef6f8] hover:bg-[#dff5ee] border border-slate-200/80 hover:border-[#00bfa5]/40 text-xs font-medium text-[#0f535c] transition"
                  >
                    #{tag}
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
