import MainLayout from '@/components/layout/MainLayout';
import { getArticles, getGlobal } from '@/lib/api';
import Image from 'next/image';
import Link from 'next/link';

interface Article {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  excerpt: string | null;
  coverImage: {
    asset: {
      url: string;
    };
  } | null;
  viewCount: number;
  publishedAt: string;
  categories: Array<{
    name: string;
    slug: {
      current: string;
    };
  }>;
}

export default async function ArticlesPage({ params }: { params: Promise<{ lng: string }> }) {
  const { lng } = await params;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  let articles: Article[] = [];
  let globalData;

  try {
    articles = await getArticles(siteId, lng);
    globalData = await getGlobal(siteId, lng);
  } catch (error) {
    console.error('Failed to fetch articles:', error);
    globalData = {};
  }

  return (
    <MainLayout lng={lng} global={globalData}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{globalData.articlesPage?.title || 'All Articles'}</h1>
          <p className="text-xl text-gray-600">
            {globalData.articlesPage?.description || 'Discover our latest insights, tutorials, and industry updates'}
          </p>
        </div>

        {articles.length === 0 ? (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <h3 className="text-xl font-medium text-gray-900 mb-2">{globalData.articlesPage?.noArticlesTitle || 'No articles yet'}</h3>
              <p className="text-gray-500">
                {globalData.articlesPage?.noArticlesDescription || 'Articles will appear here once they are published in the CMS.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {articles.map((article) => (
              <article key={article._id} className="group flex flex-col bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md transition-shadow duration-300">
                {article.coverImage?.asset?.url && (
                  <div className="flex flex-col justify-center items-center bg-blue-600 rounded-t-xl">
                    <Image
                      src={article.coverImage.asset.url}
                      alt={article.title}
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover rounded-t-xl"
                    />
                  </div>
                )}
                <div className="p-4 md:p-5">
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <svg className="shrink-0 size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
                        </svg>
                        <time dateTime={article.publishedAt}>
                          {new Date(article.publishedAt).toLocaleDateString()}
                        </time>
                      </div>
                      <span className="text-xs text-gray-400">•</span>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <svg className="shrink-0 size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
                        </svg>
                        <span>{article.viewCount} {globalData.articlesPage?.views || 'views'}</span>
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-800">
                    <Link href={lng === 'en' ? `/articles/${article.slug.current}` : `/${lng}/articles/${article.slug.current}`} className="hover:text-blue-600 focus:outline-none focus:text-blue-600">
                      {article.title}
                    </Link>
                  </h3>
                  
                  {article.excerpt && (
                    <p className="mt-2 text-gray-600 line-clamp-3">
                      {article.excerpt}
                    </p>
                  )}
                  
                  {article.categories && article.categories.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {article.categories.map((category) => (
                        <Link
                          key={category.slug.current}
                          href={lng === 'en' ? `/categories/${category.slug.current}` : `/${lng}/categories/${category.slug.current}`}
                          className="py-1 px-2 inline-flex items-center gap-x-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full hover:bg-blue-200 focus:outline-none focus:bg-blue-200"
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  )}
                  
                  <div className="mt-5">
                    <Link
                      href={lng === 'en' ? `/articles/${article.slug.current}` : `/${lng}/articles/${article.slug.current}`}
                      className="py-2 px-3 inline-flex items-center gap-x-1 text-sm font-medium rounded-lg border border-transparent text-blue-600 hover:text-blue-800 focus:outline-none focus:text-blue-800 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {globalData.articlesPage?.readMore || 'Read more'}
                      <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}