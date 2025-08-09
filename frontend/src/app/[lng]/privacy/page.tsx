import MainLayout from '@/components/layout/MainLayout';
import { getGlobal } from '@/lib/api';


export default async function PrivacyPage({ params }: { params: Promise<{ lng: string }> }) {
  const { lng } = await params;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  let globalData;

  try {
    globalData = await getGlobal(siteId, lng);
  } catch (error) {
    console.error("Error fetching global data for privacy page:", error);
    globalData = {};
  }

  return (
    <MainLayout lng={lng} global={globalData}>
      <div className="bg-black text-white min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-extralight mb-12 tracking-tight">{globalData.privacyPage?.title || 'Privacy Policy'}</h1>
          
          <div className="space-y-8 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-light mb-4 text-white">{globalData.privacyPage?.section1Title || 'Information We Collect'}</h2>
              <p className="mb-4">{globalData.privacyPage?.section1Content || 'We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support.'}</p>
            </section>

            <section>
              <h2 className="text-2xl font-light mb-4 text-white">{globalData.privacyPage?.section2Title || 'How We Use Your Information'}</h2>
              <p className="mb-4">{globalData.privacyPage?.section2Content || 'We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.'}</p>
            </section>

            <section>
              <h2 className="text-2xl font-light mb-4 text-white">{globalData.privacyPage?.section3Title || 'Information Sharing'}</h2>
              <p className="mb-4">{globalData.privacyPage?.section3Content || 'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.'}</p>
            </section>

            <section>
              <h2 className="text-2xl font-light mb-4 text-white">{globalData.privacyPage?.section4Title || 'Data Security'}</h2>
              <p className="mb-4">{globalData.privacyPage?.section4Content || 'We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.'}</p>
            </section>

            <section>
              <h2 className="text-2xl font-light mb-4 text-white">{globalData.privacyPage?.section5Title || 'Contact Us'}</h2>
              <p>{globalData.privacyPage?.section5Content || 'If you have any questions about this Privacy Policy, please contact us through our support channels.'}</p>
            </section>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
