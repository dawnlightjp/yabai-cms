import MainLayout from '@/components/layout/MainLayout';
import { getCategories, getGlobal } from '@/lib/api';
import Link from 'next/link';

interface Category {
  name: string;
  slug: {
    current: string;
  };
  description?: string | null;
}

export default async function CategoriesPage({ params }: { params: Promise<{ lng: string }> }) {
  const { lng } = await params;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  let categories: Category[] = [];
  let globalData;

  try {
    categories = await getCategories();
    globalData = await getGlobal(siteId, lng);
  } catch (error) {
    console.error('Failed to fetch categories:', error);
    globalData = {};
  }

  return (
    <MainLayout lng={lng} global={globalData}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{globalData.categoriesPage?.title || 'Categories'}</h1>
          <p className="text-xl text-gray-600">
            {globalData.categoriesPage?.description || 'Browse articles by topic and discover content that interests you'}
          </p>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <h3 className="text-xl font-medium text-gray-900 mb-2">{globalData.categoriesPage?.noCategoriesTitle || 'No categories yet'}</h3>
              <p className="text-gray-500">
                {globalData.categoriesPage?.noCategoriesDescription || 'Categories will appear here once they are created in the CMS.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <div key={category.slug.current} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <h2 className="text-xl font-semibold text-gray-900 mb-3 hover:text-blue-600">
                  <Link href={lng === 'en' ? `/categories/${category.slug.current}` : `/${lng}/categories/${category.slug.current}`}>
                    {category.name}
                  </Link>
                </h2>
                
                {category.description && (
                  <p className="text-gray-600 mb-4">
                    {category.description}
                  </p>
                )}
                
                <Link
                  href={lng === 'en' ? `/categories/${category.slug.current}` : `/${lng}/categories/${category.slug.current}`}
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  {globalData.categoriesPage?.viewArticles || 'View articles'}
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}