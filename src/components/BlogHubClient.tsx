"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { KitaPantauLogo } from "@/components/KitaPantauLogo";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import {
  BLOG_CATEGORIES,
  type BlogFilterCategory,
  type BlogPost,
} from "@/data/blogPosts";
import {
  BlogArticleThumbPlaceholder,
  BlogBannerMiniPlaceholder,
  BlogHeroPlaceholder,
} from "@/components/BlogPlaceholderArt";

const REGISTER_URL = "https://system.kitapantau.com/register";

interface BlogHubClientProps {
  posts: BlogPost[];
}

export function BlogHubClient({ posts }: BlogHubClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<BlogFilterCategory>("Semua");
  const [activeTag, setActiveTag] = useState<string>("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const tag = params.get("tag");
    if (cat && BLOG_CATEGORIES.includes(cat as BlogFilterCategory)) {
      setActiveCategory(cat as BlogFilterCategory);
    }
    if (tag) {
      setActiveTag(tag.toLowerCase());
    }
  }, []);

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("Semua");
    setActiveTag("");
    if (typeof window !== "undefined" && window.location.search) {
      window.history.replaceState(null, "", "/blog");
    }
  };

  const featuredPost = useMemo(
    () => posts.find((p) => p.isFeatured) ?? posts[0],
    [posts]
  );

  const popularPosts = useMemo(
    () =>
      posts
        .filter((p) => typeof p.popularRank === "number")
        .sort((a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99))
        .slice(0, 3),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        activeCategory === "Semua" ||
        post.filterTags.includes(activeCategory);
      const matchesTag =
        !activeTag || post.tags.some((t) => t.toLowerCase() === activeTag);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesTag && matchesQuery;
    });
  }, [posts, searchQuery, activeCategory, activeTag]);

  const isFiltered =
    searchQuery.trim().length > 0 ||
    activeCategory !== "Semua" ||
    activeTag.length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f8fa] text-slate-900">
      {/* Header & 2-Column Hero */}
      <div className="bg-hero-gradient text-white">
        <header className="relative z-30 max-w-[1240px] mx-auto px-5 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-4 border-b border-white/[0.07]">
          <Link href="/" aria-label="KitaPantau Beranda">
            <KitaPantauLogo size="md" />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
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
          </nav>
          <a
            href={REGISTER_URL}
            className="btn-teal text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-lg inline-flex items-center gap-2"
          >
            <span>Coba Gratis</span>
            <span aria-hidden="true">→</span>
          </a>
        </header>

        <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-7 sm:pt-9 pb-10 lg:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <nav
                aria-label="Breadcrumb"
                className="mb-4 flex items-center gap-2 text-xs text-slate-400"
              >
                <Link href="/" className="hover:text-[#22ebcb] transition">
                  Beranda
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-slate-200 font-medium">Blog</span>
              </nav>

              <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.08] border border-[#22ebcb]/30 text-[#22ebcb] text-[10.5px] font-bold uppercase tracking-wider">
                INSIGHT &amp; BLOG
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight mt-3.5 leading-[1.18] max-w-2xl">
                Blog Kredit HP, Keamanan &amp; Manajemen Perangkat
              </h1>
              <p className="text-sm sm:text-[15px] text-slate-300/90 mt-3 max-w-xl leading-relaxed">
                Insight praktis untuk bisnis pembiayaan, toko HP, leasing, dan
                tim operasional.
              </p>
            </div>

            <div className="lg:col-span-5">
              <BlogHeroPlaceholder />
            </div>
          </div>
        </section>
      </div>

      {/* Main Content */}
      <main className="flex-1 py-8 sm:py-10 px-5 sm:px-8">
        <div className="max-w-[1240px] mx-auto space-y-8">
          {/* Search Bar & Category Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 flex-1">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0c1e35] shrink-0">
                Temukan Artikel
              </h2>

              <div className="relative w-full sm:max-w-[290px]">
                <svg
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari topik atau artikel..."
                  aria-label="Cari topik atau artikel"
                  className="w-full pl-10 pr-8 py-2 rounded-xl bg-white border border-slate-200/90 text-xs sm:text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#00bfa5] focus:ring-2 focus:ring-[#00bfa5]/15 transition"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Hapus pencarian"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs px-1 cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 flex-wrap">
              {BLOG_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? "bg-[#00a896] text-white shadow-xs"
                        : "bg-white border border-slate-200/90 text-slate-600 hover:border-[#00bfa5] hover:text-[#0c1e35]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Post (Left 8 cols) + Most Read / Paling Dibaca (Right 4 cols) */}
          {!isFiltered && featuredPost && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Featured Article Card */}
              <Link
                href={featuredPost.href}
                className="lg:col-span-8 group bg-white rounded-2xl border border-slate-200/90 hover:border-[#00bfa5] shadow-[0_6px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_34px_rgba(0,168,150,0.1)] transition overflow-hidden flex flex-col sm:flex-row p-3.5 sm:p-4 gap-5"
              >
                <div className="sm:w-[46%] min-h-[195px] sm:min-h-[230px] rounded-xl overflow-hidden shrink-0">
                  {featuredPost.coverImage ? (
                    <img
                      src={featuredPost.coverImage}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <BlogArticleThumbPlaceholder
                      variant={featuredPost.illustrationVariant}
                    />
                  )}
                </div>

                <div className="flex flex-col justify-between py-1 pr-2 min-w-0">
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-[#dff5f0] text-[#0b5e54] text-[10px] font-extrabold uppercase tracking-wider">
                      ARTIKEL UTAMA
                    </span>
                    <h3 className="text-lg sm:text-[21px] font-extrabold text-[#0c1e35] group-hover:text-[#00897b] transition mt-3 leading-snug">
                      {featuredPost.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 mt-2.5 leading-relaxed line-clamp-3">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500">
                      <svg
                        className="w-3.5 h-3.5 text-slate-400 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <polyline points="12 7 12 12 15 14" />
                      </svg>
                      <span>{featuredPost.readTime}</span>
                      <span aria-hidden="true">•</span>
                      <span>{featuredPost.publishedAt}</span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#00897b]">
                      <span>Baca artikel</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </Link>

              {/* Paling Dibaca Card */}
              <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 shadow-[0_6px_24px_rgba(15,23,42,0.04)] p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0c1e35] pb-3 border-b border-slate-100">
                    Paling Dibaca
                  </h3>

                  <div className="divide-y divide-slate-100">
                    {popularPosts.map((post, idx) => (
                      <Link
                        key={post.slug}
                        href={post.href}
                        className="group py-3.5 first:pt-3.5 last:pb-1 flex items-start gap-3"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#e6f7f4] text-[#00897b] font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          0{idx + 1}
                        </span>
                        <span className="text-xs sm:text-[13px] font-bold text-[#0c1e35] group-hover:text-[#00897b] transition leading-snug line-clamp-2">
                          {post.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          )}

          {/* Artikel Terbaru / Filtered Grid */}
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0c1e35]">
                  {isFiltered
                    ? `Menampilkan ${filteredPosts.length} Artikel`
                    : "Artikel Terbaru"}
                </h2>
                {activeTag && (
                  <span className="px-2.5 py-0.5 rounded-md bg-[#dff5ee] text-[#0b5e54] text-xs font-bold">
                    #{activeTag}
                  </span>
                )}
              </div>
              {isFiltered && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-bold text-[#00897b] hover:underline cursor-pointer"
                >
                  Reset filter
                </button>
              )}
            </div>

            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={post.href}
                    className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#00bfa5] shadow-[0_6px_24px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_34px_rgba(0,168,150,0.1)] transition overflow-hidden flex flex-col justify-between p-3"
                  >
                    <div>
                      <div className="aspect-[16/10] rounded-xl overflow-hidden">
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

                      <div className="px-1.5 pt-3.5">
                        <span className="inline-block px-2 py-0.5 rounded bg-[#e6f7f4] text-[#0b5e54] text-[10px] font-extrabold uppercase tracking-wider">
                          {post.category}
                        </span>
                        <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0c1e35] group-hover:text-[#00897b] transition mt-2.5 leading-snug">
                          {post.title}
                        </h3>
                      </div>
                    </div>

                    <div className="px-1.5 pt-4 pb-1 flex items-center gap-1.5 text-[11px] text-slate-500">
                      <svg
                        className="w-3.5 h-3.5 text-slate-400 shrink-0"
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
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200/90 p-10 text-center space-y-3">
                <p className="text-sm font-bold text-[#0c1e35]">
                  Belum ada artikel yang cocok dengan pencarian Anda.
                </p>
                <p className="text-xs text-slate-500">
                  Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-lg bg-[#00a896] text-white text-xs font-bold cursor-pointer"
                >
                  Tampilkan Semua Artikel
                </button>
              </div>
            )}
          </div>

          {/* Bottom KitaPantau CTA Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-[#062334] via-[#072e40] to-[#083c45] border border-[#00bfa5]/40 px-5 sm:px-8 py-4 sm:py-5 shadow-[0_14px_34px_rgba(6,21,39,0.16)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <BlogBannerMiniPlaceholder />
              <p className="text-sm sm:text-base font-extrabold text-white tracking-tight">
                Kelola perangkat bisnis lebih mudah dengan{" "}
                <span className="text-[#22ebcb]">KitaPantau</span>
              </p>
            </div>

            <Link
              href="/solusi/pengunci-hp-kredit-cicilan"
              className="btn-teal text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl inline-flex items-center gap-2 shrink-0"
            >
              <span>Lihat Solusi KitaPantau</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </main>

      {/* Compact Footer */}
      <footer className="bg-[#061527] text-slate-400 py-7 px-5 sm:px-8 border-t border-white/10">
        <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/" className="hover:text-[#22ebcb] transition">
              Beranda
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
