import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface ArticleCardProps {
  article: {
    _id: string;
    title: string;
    slug: {
      current: string;
    };
    excerpt: string;
    coverImage: {
      asset: {
        url: string;
      };
    };
    publishedAt: string;
    viewCount: number;
  };
  lng: string; // Add lng prop
  global?: any;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, lng, global = {} }) => {
  return (
    <Link className="group flex flex-col h-full bg-white border border-gray-200 shadow-sm rounded-xl dark:bg-slate-900 dark:border-gray-700 dark:shadow-slate-700/[.7]" href={lng === 'en' ? `/articles/${article.slug.current}` : `/${lng}/articles/${article.slug.current}`}>
      <div className="h-52 flex flex-col justify-center items-center bg-blue-600 rounded-t-xl">
        {article.coverImage?.asset?.url && (
          <Image
            src={article.coverImage.asset.url}
            alt={article.title}
            width={400}
            height={250}
            className="w-full h-full object-cover rounded-t-xl"
          />
        )}
      </div>
      <div className="p-4 md:p-6">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-300 dark:hover:text-white">
          {article.title}
        </h3>
        <p className="mt-3 text-gray-500">
          {article.excerpt}
        </p>
      </div>
      <div className="mt-auto flex border-t border-gray-200 divide-x divide-gray-200 dark:border-gray-700 dark:divide-gray-700">
        <div className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-es-xl bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800 dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600">
          {new Date(article.publishedAt).toLocaleDateString()}
        </div>
        <div className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-ee-xl bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800 dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600">
          {article.viewCount} {global.articleCard?.views || 'views'}
        </div>
      </div>
    </Link>
  );
};

export default ArticleCard;
