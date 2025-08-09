import MainLayout from '@/components/layout/MainLayout';
import { getGlobal } from '@/lib/api';


export default async function TermsPage({ params }: { params: Promise<{ lng: string }> }) {
  const { lng } = await params;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  let globalData;

  try {
    globalData = await getGlobal(siteId, lng);
  } catch (error) {
    console.error("Error fetching global data for terms page:", error);
    globalData = {};
  }

  return (
    <MainLayout lng={lng} global={globalData}>
      <div className="bg-black text-white min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-extralight mb-12 tracking-tight">{globalData.termsPage?.title || 'Terms of Service'}</h1>
          
          <div className="space-y-8 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-light mb-4 text-white">{globalData.termsPage?.section1Title || 'Acceptance of Terms'}</h2>
              <p className="mb-4">{globalData.termsPage?.section1Content || 'By accessing and using Yabai CMS, you accept and agree to be bound by the terms and provision of this agreement.'}</p>
            </section>

            <section>
              <h2 className="text-2xl font-light mb-4 text-white">{globalData.termsPage?.section2Title || 'Use License'}</h2>
              <p className="mb-4">{globalData.termsPage?.section2Content || 'Permission is granted to temporarily use Yabai CMS for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.'}</p>
            </section>

            <section>
              <h2 className="text-2xl font-light mb-4 text-white">{globalData.termsPage?.section3Title || 'Disclaimer'}</h2>
              <p className="mb-4">{globalData.termsPage?.section3Content || 'The materials on Yabai CMS are provided on an \'as is\' basis. Yabai CMS makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties.'}</p>
            </section>

            <section>
              <h2 className="text-2xl font-light mb-4 text-white">{globalData.termsPage?.section4Title || 'Limitations'}</h2>
              <p className="mb-4">{globalData.termsPage?.section4Content || 'In no event shall Yabai CMS or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit).'}</p>
            </section>

            <section>
              <h2 className="text-2xl font-light mb-4 text-white">{globalData.termsPage?.section5Title || 'Modifications'}</h2>
              <p className="mb-4">{globalData.termsPage?.section5Content || 'Yabai CMS may revise these terms of service at any time without notice. By using this service, you are agreeing to be bound by the then current version of these terms.'}</p>
            </section>

            <section>
              <h2 className="text-2xl font-light mb-4 text-white">{globalData.termsPage?.section6Title || 'Contact Information'}</h2>
              <p>{globalData.termsPage?.section6Content || 'If you have any questions about these Terms of Service, please contact us through our support channels.'}</p>
            </section>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
