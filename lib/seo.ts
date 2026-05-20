import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";

type BuildMetaArgs = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noindex?: boolean;
};

export function buildMeta({
  title,
  description,
  path = "/",
  image,
  noindex = false,
}: BuildMetaArgs = {}): Metadata {
  const resolvedTitle = title
    ? `${title} — ${siteConfig.brand.name}`
    : siteConfig.seo.defaultTitle;
  const resolvedDescription = description || siteConfig.seo.defaultDescription;
  const resolvedImage = image || siteConfig.seo.ogImage;
  const url = `${siteConfig.seo.siteUrl}${path}`;

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    metadataBase: new URL(siteConfig.seo.siteUrl),
    alternates: { canonical: url },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url,
      siteName: siteConfig.brand.name,
      images: resolvedImage ? [{ url: resolvedImage, width: 1200, height: 630 }] : [],
      locale: siteConfig.seo.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: resolvedImage ? [resolvedImage] : [],
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brand.name,
    url: siteConfig.seo.siteUrl,
    description: siteConfig.seo.defaultDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address,
      addressLocality: siteConfig.contact.city,
      addressCountry: siteConfig.contact.country,
    },
    sameAs: siteConfig.socials
      .filter((s) => s.url.startsWith("http"))
      .map((s) => s.url),
  };
}
