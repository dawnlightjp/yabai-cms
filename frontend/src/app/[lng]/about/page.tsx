import MainLayout from '@/components/layout/MainLayout';
import { getGlobal } from '@/lib/api';

export default async function AboutPage({ params }: { params: Promise<{ lng: string }> }) {
  const { lng } = await params;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  let globalData;

  try {
    globalData = await getGlobal(siteId, lng);
  } catch (error) {
    console.error("Error fetching global data for about page:", error);
    globalData = {};
  }

  return (
    <MainLayout lng={lng} global={globalData}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">{globalData.aboutPage?.title || 'About Yabai CMS'}</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-gray-600 mb-6">
            {globalData.aboutPage?.intro || 'Yabai CMS is an open-source, multi-lingual, and high-performance content management system starter kit designed to help developers build modern websites quickly and efficiently.'}
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">{globalData.aboutPage?.missionTitle || 'Our Mission'}</h2>
          <p className="text-gray-600 mb-6">
            {globalData.aboutPage?.missionDescription || 'We believe that building content-driven websites should be fast, scalable, and developer-friendly. Our mission is to provide a robust foundation that allows teams to focus on creating great content and user experiences.'}
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">{globalData.aboutPage?.featuresTitle || 'Key Features'}</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>{globalData.aboutPage?.features?.multilingual || 'Multi-lingual support with 6 languages'}</li>
            <li>{globalData.aboutPage?.features?.ssg || 'Static site generation with Next.js 15'}</li>
            <li>{globalData.aboutPage?.features?.headlessCms || 'Headless CMS with Sanity.io backend'}</li>
            <li>{globalData.aboutPage?.features?.ui || 'Modern UI with Tailwind CSS and Preline UI'}</li>
            <li>{globalData.aboutPage?.features?.typescript || 'TypeScript for type safety'}</li>
            <li>{globalData.aboutPage?.features?.seo || 'SEO optimized'}</li>
            <li>{globalData.aboutPage?.features?.responsive || 'Mobile responsive design'}</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">{globalData.aboutPage?.stackTitle || 'Technology Stack'}</h2>
          <p className="text-gray-600">
            {globalData.aboutPage?.stackDescription || 'Built with cutting-edge technologies including Next.js, React, TypeScript, Tailwind CSS, Sanity.io, and GROQ to ensure optimal performance and developer experience.'}
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
