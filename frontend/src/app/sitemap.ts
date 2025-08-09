import { MetadataRoute } from 'next';
import { getArticles, getCategories } from '@/lib/api';
import { SITE_CONFIG, SUPPORTED_LOCALES, DEFAULT_LOCALE } from '@/lib/seo';

export default async function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, ''); // Remove trailing slash
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  
  const staticRoutes = [
    '',
    '/about',
    '/contact',
    '/articles',
    '/categories',
    '/privacy',
    '/terms',
  ];

  const sitemap: MetadataRoute.Sitemap = [];

  // Add static routes for all locales
  for (const route of staticRoutes) {
    for (const locale of SUPPORTED_LOCALES) {
      const localePath = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
      const url = `${baseUrl}${localePath}${route}`;
      
      sitemap.push({
        url,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'daily' : route === '/articles' ? 'hourly' : 'monthly',
        priority: route === '' ? 1.0 : route === '/articles' ? 0.9 : 0.8,
        alternates: {
          languages: SUPPORTED_LOCALES.reduce((acc, lang) => {
            const langPath = lang === DEFAULT_LOCALE ? '' : `/${lang}`;
            acc[lang] = `${baseUrl}${langPath}${route}`;
            return acc;
          }, {} as Record<string, string>),
        },
      });
    }
  }

  try {
    // Add dynamic article routes
    const articles = await getArticles(siteId, DEFAULT_LOCALE);
    
    for (const article of articles) {
      if (!article.slug?.current) continue;
      
      for (const locale of SUPPORTED_LOCALES) {
        const localePath = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
        const url = `${baseUrl}${localePath}/articles/${article.slug.current}`;
        
        sitemap.push({
          url,
          lastModified: new Date(article._updatedAt || article.publishedAt || new Date()),
          changeFrequency: 'weekly',
          priority: 0.7,
          alternates: {
            languages: SUPPORTED_LOCALES.reduce((acc, lang) => {
              const langPath = lang === DEFAULT_LOCALE ? '' : `/${lang}`;
              acc[lang] = `${baseUrl}${langPath}/articles/${article.slug.current}`;
              return acc;
            }, {} as Record<string, string>),
          },
        });
      }
    }

    // Add dynamic category routes
    const categories = await getCategories();
    
    for (const category of categories) {
      if (!category.slug?.current) continue;
      
      for (const locale of SUPPORTED_LOCALES) {
        const localePath = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
        const url = `${baseUrl}${localePath}/categories/${category.slug.current}`;
        
        sitemap.push({
          url,
          lastModified: new Date(category._updatedAt || new Date()),
          changeFrequency: 'weekly',
          priority: 0.6,
          alternates: {
            languages: SUPPORTED_LOCALES.reduce((acc, lang) => {
              const langPath = lang === DEFAULT_LOCALE ? '' : `/${lang}`;
              acc[lang] = `${baseUrl}${langPath}/categories/${category.slug.current}`;
              return acc;
            }, {} as Record<string, string>),
          },
        });
      }
    }
  } catch (error) {
    console.error('Error generating dynamic sitemap entries:', error);
  }

  return sitemap;
}