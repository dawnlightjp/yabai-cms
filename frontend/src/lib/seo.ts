import { Metadata } from 'next';

// Supported locales - should match middleware.ts
export const SUPPORTED_LOCALES = ['en', 'zh-TW', 'zh-CN', 'ja', 'th', 'vi'];
export const DEFAULT_LOCALE = 'en';

// Site configuration
export const SITE_CONFIG = {
  name: 'Yabai CMS',
  description: 'A modern content management system',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  twitterHandle: '@yabaicms',
  defaultImage: '/yabai-cms-logo.png',
};

/**
 * Generate canonical URL for a given path and locale
 */
export function generateCanonicalUrl(path: string, locale: string = DEFAULT_LOCALE): string {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, ''); // Remove trailing slash
  const localePath = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${baseUrl}${localePath}${cleanPath}`;
}

/**
 * Generate hreflang alternate URLs for all supported locales
 */
export function generateHreflangAlternates(path: string): Array<{ hreflang: string; href: string }> {
  const alternates = SUPPORTED_LOCALES.map((locale) => ({
    hreflang: locale,
    href: generateCanonicalUrl(path, locale),
  }));

  // Add x-default for default locale
  alternates.push({
    hreflang: 'x-default',
    href: generateCanonicalUrl(path, DEFAULT_LOCALE),
  });

  return alternates;
}

/**
 * Generate Open Graph image URL
 */
export function generateOgImageUrl(title?: string, _description?: string): string {
  if (!title) return `${SITE_CONFIG.url}${SITE_CONFIG.defaultImage}`;
  
  // You can implement dynamic OG image generation here
  // For now, return default image
  return `${SITE_CONFIG.url}${SITE_CONFIG.defaultImage}`;
}

/**
 * Create optimized meta description
 */
export function createMetaDescription(content?: string, fallback?: string): string {
  if (content) {
    // Strip HTML tags and truncate to 160 characters
    const stripped = content.replace(/<[^>]*>/g, '').trim();
    return stripped.length > 160 ? `${stripped.substring(0, 157)}...` : stripped;
  }
  return fallback || SITE_CONFIG.description;
}

/**
 * Generate metadata for article pages
 */
export function generateArticleMetadata(
  article: any,
  locale: string,
  path: string
): Metadata {
  const title = article?.title || 'Article';
  const description = createMetaDescription(
    article?.excerpt || article?.content,
    `Read ${title} on ${SITE_CONFIG.name}`
  );
  const canonicalUrl = generateCanonicalUrl(path, locale);
  const ogImageUrl = generateOgImageUrl(title, description);
  const publishedTime = article?.publishedAt;
  const modifiedTime = article?._updatedAt;

  return {
    title: `${title} | ${SITE_CONFIG.name}`,
    description,
    keywords: article?.tags?.map((tag: any) => tag.title).join(', '),
    authors: article?.author ? [{ name: article.author.name }] : undefined,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type: 'article',
      publishedTime,
      modifiedTime,
      authors: article?.author ? [article.author.name] : undefined,
      tags: article?.tags?.map((tag: any) => tag.title),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: SITE_CONFIG.twitterHandle,
      title,
      description,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: canonicalUrl,
      languages: generateHreflangAlternates(path).reduce((acc, { hreflang, href }) => {
        acc[hreflang] = href;
        return acc;
      }, {} as Record<string, string>),
    },
    other: {
      'article:author': article?.author?.name,
      'article:section': article?.categories?.[0]?.title,
      'article:tag': article?.tags?.map((tag: any) => tag.title).join(', '),
    },
  };
}

/**
 * Generate metadata for category pages
 */
export function generateCategoryMetadata(
  category: any,
  locale: string,
  path: string
): Metadata {
  const title = category?.title || 'Category';
  const description = createMetaDescription(
    category?.description,
    `Browse articles in ${title} category on ${SITE_CONFIG.name}`
  );
  const canonicalUrl = generateCanonicalUrl(path, locale);
  const ogImageUrl = generateOgImageUrl(title, description);

  return {
    title: `${title} | ${SITE_CONFIG.name}`,
    description,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: SITE_CONFIG.twitterHandle,
      title,
      description,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: canonicalUrl,
      languages: generateHreflangAlternates(path).reduce((acc, { hreflang, href }) => {
        acc[hreflang] = href;
        return acc;
      }, {} as Record<string, string>),
    },
  };
}

/**
 * Generate metadata for homepage
 */
export function generateHomepageMetadata(
  global: any,
  locale: string
): Metadata {
  const title = global?.seo?.title || SITE_CONFIG.name;
  const description = createMetaDescription(
    global?.seo?.description,
    SITE_CONFIG.description
  );
  const canonicalUrl = generateCanonicalUrl('/', locale);
  const ogImageUrl = generateOgImageUrl(title, description);

  return {
    title,
    description,
    keywords: global?.seo?.keywords,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type: 'website',
      locale: locale.replace('-', '_'), // OpenGraph uses underscore
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: SITE_CONFIG.twitterHandle,
      title,
      description,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: canonicalUrl,
      languages: generateHreflangAlternates('/').reduce((acc, { hreflang, href }) => {
        acc[hreflang] = href;
        return acc;
      }, {} as Record<string, string>),
    },
  };
}

/**
 * Generate JSON-LD structured data for articles
 */
export function generateArticleJsonLd(article: any, locale: string, path: string) {
  const canonicalUrl = generateCanonicalUrl(path, locale);
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article?.title,
    description: createMetaDescription(article?.excerpt || article?.content),
    image: article?.mainImage?.asset?.url || generateOgImageUrl(article?.title),
    datePublished: article?.publishedAt,
    dateModified: article?._updatedAt,
    author: article?.author ? {
      '@type': 'Person',
      name: article.author.name,
      url: article.author.website,
    } : undefined,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}${SITE_CONFIG.defaultImage}`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    articleSection: article?.categories?.[0]?.title,
    keywords: article?.tags?.map((tag: any) => tag.title),
    wordCount: article?.content ? article.content.replace(/<[^>]*>/g, '').split(' ').length : undefined,
  };
}

/**
 * Generate JSON-LD structured data for organization
 */
export function generateOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}${SITE_CONFIG.defaultImage}`,
    description: SITE_CONFIG.description,
    sameAs: [
      // Add social media URLs here when available
    ],
  };
}

/**
 * Generate JSON-LD structured data for website
 */
export function generateWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_CONFIG.url}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Generate breadcrumb JSON-LD structured data
 */
export function generateBreadcrumbJsonLd(breadcrumbs: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}