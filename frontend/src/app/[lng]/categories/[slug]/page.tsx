import { getArticles, getCategories, getGlobal } from '@/lib/api';
import MainLayout from '@/components/layout/MainLayout';
import ArticleCard from '@/components/blog/ArticleCard';
import { generateCategoryMetadata } from '@/lib/seo';
import { Metadata } from 'next';




export default async function CategoryPage({ params }: { params: Promise<{ lng: string; slug: string }> }) {
  const { lng, slug } = await params;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  let globalData;
  let articles = [];

  try {
    globalData = await getGlobal(siteId, lng);
    articles = await getArticles(siteId, lng, slug);
  } catch (error) {
    console.error('Failed to fetch category articles:', error);
    globalData = {};
  }

  return (
    <MainLayout lng={lng} global={globalData}>
      <div className="container mx-auto p-4">
        <h1 className="text-4xl font-bold mb-4">{globalData.categoryPage?.title || 'Category'}: {slug}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article: any) => (
            <ArticleCard key={article._id} article={article} lng={lng} global={globalData} />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ lng: string; slug: string }> }): Promise<Metadata> {
  const { lng, slug } = await params;
  
  try {
    const categories = await getCategories();
    const category = categories.find((cat: any) => cat.slug?.current === slug);
    
    if (!category) {
      return {
        title: 'Category not found | Yabai CMS',
        description: 'The category you are looking for does not exist.',
      };
    }
    
    const path = `/categories/${slug}`;
    return generateCategoryMetadata(category, lng, path);
  } catch (error) {
    console.error('Error generating category metadata:', error);
    return {
      title: 'Category | Yabai CMS',
      description: 'Browse articles by category on Yabai CMS',
    };
  }
}

export async function generateStaticParams() {
  try {
    const categories = await getCategories();
    const locales = ['en', 'ja', 'th', 'vi', 'zh-CN', 'zh-TW'];

    return categories.flatMap((category: { slug: { current: string } }) =>
      locales.map((lng: string) => ({ slug: category.slug.current, lng }))
    );
  } catch {
    return [];
  }
}
