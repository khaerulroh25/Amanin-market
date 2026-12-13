import type { Metadata } from "next";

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
  const socialImage = coverImage || DEFAULT_OG_IMAGE;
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
          width: 800,
          height: 945,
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
