import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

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
}

interface HotArticlesProps {
  articles: Article[];
  global?: any;
}

const HotArticles: React.FC<HotArticlesProps> = ({ articles, global = {} }) => {
  if (!articles || articles.length === 0) {
    return (
      <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 mx-auto" data-testid="hot-articles">
        <div className="max-w-2xl text-center mx-auto">
          <h2 className="text-2xl font-bold md:text-3xl text-gray-900">{global?.hotArticles?.title || 'Hot Articles'}</h2>
          <p className="mt-2 text-gray-600">No articles available at the moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 mx-auto" data-testid="hot-articles">
      {/* Title */}
      <div className="max-w-2xl text-center mx-auto mb-10 lg:mb-14">
        <h2 className="text-2xl font-bold md:text-3xl text-gray-900">{global.hotArticles?.title || 'Hot Articles'}</h2>
        <p className="mt-1 text-gray-600">{global.hotArticles?.description || 'Discover the most popular content'}</p>
      </div>

      {/* Grid - 1 row, 3 blocks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {articles.slice(0, 3).map((article) => (
          <div key={article._id} className="group flex flex-col bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md transition-shadow duration-300">
            {/* Image */}
            {article.coverImage?.asset?.url && (
              <div className="flex flex-col justify-center items-center bg-blue-600 rounded-t-xl">
                <Image 
                  className="w-full h-48 object-cover rounded-t-xl" 
                  src={article.coverImage.asset.url} 
                  alt={article.title}
                  width={400}
                  height={200}
                />
              </div>
            )}

            {/* Content */}
            <div className="p-4 md:p-5">
              <div className="flex items-center gap-1 mb-3">
                <svg className="shrink-0 size-3 text-gray-500" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
                </svg>
                <span className="text-xs text-gray-500">{article.viewCount} views</span>
              </div>
              
              <h3 className="text-lg font-bold text-gray-800">
                <Link href={`/articles/${article.slug.current}`} className="hover:text-blue-600 focus:outline-none focus:text-blue-600">
                  {article.title}
                </Link>
              </h3>
              
              {article.excerpt && (
                <p className="mt-2 text-gray-600 line-clamp-3">
                  {article.excerpt}
                </p>
              )}
              
              <div className="mt-5">
                <Link
                  href={`/articles/${article.slug.current}`}
                  className="py-2 px-3 inline-flex items-center gap-x-1 text-sm font-medium rounded-lg border border-transparent text-blue-600 hover:text-blue-800 focus:outline-none focus:text-blue-800 disabled:opacity-50 disabled:pointer-events-none"
                >
                  {global.hotArticles?.readMore || 'Read more'}
                  <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HotArticles;
