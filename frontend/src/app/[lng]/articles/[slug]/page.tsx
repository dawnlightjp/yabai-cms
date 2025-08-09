import { getArticleBySlug, getArticles, getGlobal } from '@/lib/api';
import MainLayout from '@/components/layout/MainLayout';
import AudioPlayer from '@/components/common/AudioPlayer';
import TableOfContents from '@/components/common/TableOfContents';
import { PortableText } from '@portabletext/react';
import PortableTextComponents from '@/components/common/PortableTextComponents';
import { generateArticleMetadata, generateArticleJsonLd, generateBreadcrumbJsonLd } from '@/lib/seo';
import { Metadata } from 'next';
import StructuredData from '@/components/common/StructuredData';

interface Article {
  _id: string;
  title: string;
  publishedAt: string;
  content: any;
  audioUrl?: string;
  audioTitle?: string;
  audioDuration?: number;
  slug: {
    current: string;
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ lng: string; slug: string }> }) {
  const { lng, slug } = await params;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  let globalData;
  let article: Article | null = null;

  try {
    globalData = await getGlobal(siteId, lng);
    article = await getArticleBySlug(siteId, lng, slug);
  } catch (error) {
    console.error("Error fetching article:", error);
    globalData = {};
  }

  if (!article) {
    return (
      <MainLayout lng={lng} global={globalData}>
        <div className="container mx-auto p-4">
          <h1 className="text-4xl font-bold mb-4">{globalData.articlePage?.notFoundTitle || "Article not found"}</h1>
          <p className="text-gray-600 mb-4">{globalData.articlePage?.notFoundDescription || "The article you are looking for does not exist."}</p>
        </div>
      </MainLayout>
    );
  }

  const articlePath = `/articles/${slug}`;
  const articleJsonLd = generateArticleJsonLd(article, lng, articlePath);
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Home', url: globalData.siteUrl || 'https://localhost:3000' },
    { name: 'Articles', url: `${globalData.siteUrl || 'https://localhost:3000'}/articles` },
    { name: article.title, url: `${globalData.siteUrl || 'https://localhost:3000'}${articlePath}` },
  ]);

  return (
    <MainLayout lng={lng} global={globalData}>
      <StructuredData data={[articleJsonLd, breadcrumbJsonLd]} />
      <div className="container mx-auto p-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
          <p className="text-gray-600 mb-4">Published: {new Date(article.publishedAt).toLocaleDateString()}</p>
          
          {article.audioUrl && (
            <AudioPlayer 
              audioUrl={article.audioUrl} 
              audioTitle={article.audioTitle}
              audioDuration={article.audioDuration}
            />
          )}
          
          {/* Table of Contents */}
          <TableOfContents content={article.content} />
          
          {/* Article Content */}
          <div className="prose lg:prose-xl max-w-none">
            <PortableText value={article.content} components={PortableTextComponents} />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ lng: string; slug: string }> }): Promise<Metadata> {
  const { lng, slug } = await params;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  
  try {
    const article = await getArticleBySlug(siteId, lng, slug);
    if (!article) {
      return {
        title: 'Article not found | Yabai CMS',
        description: 'The article you are looking for does not exist.',
      };
    }
    
    const path = `/articles/${slug}`;
    return generateArticleMetadata(article, lng, path);
  } catch (error) {
    console.error('Error generating article metadata:', error);
    return {
      title: 'Article | Yabai CMS',
      description: 'Read articles on Yabai CMS',
    };
  }
}

export async function generateStaticParams() {
  try {
    const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
    const articles = await getArticles(siteId, 'en'); // Get articles with default locale
    const locales = ['en', 'zh-TW', 'zh-CN', 'ja', 'th', 'vi'];

    return articles.flatMap((article: { slug: { current: string } }) =>
      locales.map((lng: string) => ({ slug: article.slug.current, lng }))
    );
  } catch {
    return [];
  }
}


