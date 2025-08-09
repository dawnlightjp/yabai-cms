import MainLayout from '@/components/layout/MainLayout';
import { getGlobal } from '@/lib/api';
import ContactForm from '@/components/common/ContactForm';

export default async function ContactPage({ params }: { params: Promise<{ lng: string }> }) {
  const { lng } = await params;
  const siteId = process.env.NEXT_PUBLIC_SITE_ID || 'default';
  let globalData;

  try {
    globalData = await getGlobal(siteId, lng);
  } catch (error) {
    console.error("Error fetching global data for contact page:", error);
    globalData = { contactPage: { title: 'Contact Us', description: 'Have a question or want to get in touch? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.', responseInfo: 'We typically respond within 24 hours during business days.' } };
  }

  return (
    <MainLayout lng={lng} global={globalData}>
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extralight mb-4 tracking-tight text-gray-900">
              {globalData.contactPage?.title || 'Contact Us'}
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {globalData.contactPage?.description || 'Have a question or want to get in touch? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.'}
            </p>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
            <ContactForm global={globalData} />
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-500">
              {globalData.contactPage?.responseInfo || 'We typically respond within 24 hours during business days.'}
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}