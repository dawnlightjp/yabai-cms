import React from 'react';

const defaultFeatures = [
  {
    title: 'Multi-lingual Support',
    description: 'Create content in multiple languages with built-in i18n features.',
    icon: 'M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1m22 22-5-10-5 10M14 18h6'
  },
  {
    title: 'Lightning Fast',
    description: 'Static site generation with Next.js for optimal performance.',
    icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z'
  },
  {
    title: 'Production Ready',
    description: 'Enterprise-grade security and comprehensive testing included.',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    title: 'SEO Optimized', 
    description: 'Built-in SEO best practices for maximum discoverability.',
    icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
  },
  {
    title: 'Developer Experience',
    description: 'TypeScript, hot reload, and comprehensive development tools.',
    icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
  },
  {
    title: 'Responsive Design',
    description: 'Mobile-first approach ensures great experience on all devices.',
    icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z'
  }
];

const FeatureGrid: React.FC<{ global?: any }> = ({ global = {} }) => {
  return (
    <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      {/* Title */}
      <div className="max-w-2xl mx-auto text-center mb-10 lg:mb-14">
        <h2 className="text-2xl font-bold md:text-4xl md:leading-tight text-gray-900">
          {global?.featureGrid?.title || 'Everything you need to build fast'}
        </h2>
        <p className="mt-1 text-gray-600">
          {global?.featureGrid?.description || 'Powerful features to help you create, manage, and deploy content efficiently.'}
        </p>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 items-center gap-6 md:gap-10">
        {(global?.featureGrid?.features || defaultFeatures).map((feature: any) => (
          <div key={feature.title} className="size-full bg-white shadow-lg rounded-lg p-5 dark:bg-slate-900 dark:border-gray-700 dark:shadow-slate-700/[.7]">
            <div className="flex items-center gap-x-4 mb-3">
              <div className="inline-flex justify-center items-center size-[62px] rounded-full border-4 border-blue-50 bg-blue-100 dark:border-blue-900 dark:bg-blue-800">
                <svg className="flex-shrink-0 size-6 text-blue-600 dark:text-blue-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={feature.icon} /></svg>
              </div>
              <div className="flex-shrink-0">
                <h3 className="block text-lg font-semibold text-gray-800 dark:text-white">{feature.title}</h3>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureGrid;