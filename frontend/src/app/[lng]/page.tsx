import MainLayout from '@/components/layout/MainLayout';
import Hero from '@/components/home/Hero';
import FeatureGrid from '@/components/home/FeatureGrid';
import HotArticles from '@/components/home/HotArticles';

import { getGlobal, getHotArticles } from '@/lib/api';
import { generateHomepageMetadata, generateOrganizationJsonLd, generateWebsiteJsonLd } from '@/lib/seo';
import { Metadata } from 'next';
import StructuredData from '@/components/common/StructuredData';

export default async function Home({ params }: { params: Promise<{ lng: string }> }) {
  const { lng } = await params;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  let globalData;
  let allTimeHotArticles = [];
  let monthlyHotArticles = [];
  let weeklyHotArticles = [];

  try {
    globalData = await getGlobal(siteId, lng);
    // Fetch hot articles for different time ranges
    allTimeHotArticles = await getHotArticles(siteId, lng, "viewCount", 5);
    monthlyHotArticles = await getHotArticles(siteId, lng, "viewCount", 5, new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0]);
    weeklyHotArticles = await getHotArticles(siteId, lng, "viewCount", 5, new Date(new Date().setDate(new Date().getDate() - 7)).toISOString().split('T')[0]);
  } catch (error) {
    console.error("Error fetching data for home page:", error);
    globalData = { footer: { product: 'Product', productLinks: [], company: 'Company', companyLinks: [], newsletter: { title: 'Stay up to date' } } }; // Fallback to empty object
  }

  const organizationJsonLd = generateOrganizationJsonLd();
  const websiteJsonLd = generateWebsiteJsonLd();

  return (
    <MainLayout lng={lng} global={globalData}>
      <StructuredData data={[organizationJsonLd, websiteJsonLd]} />
      <Hero global={globalData} />
      <FeatureGrid global={globalData} />
      <HotArticles articles={allTimeHotArticles} global={globalData} />
      <HotArticles articles={monthlyHotArticles} global={globalData} />
      <HotArticles articles={weeklyHotArticles} global={globalData} />
    </MainLayout>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ lng: string }> }): Promise<Metadata> {
  const { lng } = await params;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  
  try {
    const globalData = await getGlobal(siteId, lng);
    return generateHomepageMetadata(globalData, lng);
  } catch (error) {
    console.error('Error generating homepage metadata:', error);
    return {
      title: 'Yabai CMS',
      description: 'A modern content management system',
    };
  }
}
