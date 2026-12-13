import type { Metadata } from "next";
import { BLOG_POSTS } from "@/data/blogPosts";

export interface ArticleMetadataInput {
  slug: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  keywords: string[];
  coverImage?: string;
}

const DEFAULT_OG_IMAGE = "https://kitapantau.com/images/kitapantau-dual-phones.png";

export function buildArticleMetadata({
  slug,
  title,
  description,
  ogTitle,
  ogDescription,
  keywords,
  coverImage,
}: ArticleMetadataInput): Metadata {
  const canonicalUrl = `https://kitapantau.com/blog/${slug}`;
  const rawCover = coverImage ?? BLOG_POSTS.find((p) => p.slug === slug)?.coverImage;
  const socialImage = rawCover
    ? rawCover.startsWith("http")
      ? rawCover
      : `https://kitapantau.com${rawCover}`
    : DEFAULT_OG_IMAGE;
  const hasCustomCover = Boolean(rawCover);
  const resolvedOgTitle = ogTitle || title;
  const resolvedOgDesc = ogDescription || description;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDesc,
      url: canonicalUrl,
      siteName: "KitaPantau MDM Indonesia",
      type: "article",
      locale: "id_ID",
      images: [
        {
          url: socialImage,
          width: hasCustomCover ? 1280 : 800,
          height: hasCustomCover ? 720 : 945,
          alt: resolvedOgTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDesc,
      images: [socialImage],
    },
  };
}
