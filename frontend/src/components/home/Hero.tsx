import React from 'react';
import Image from 'next/image';

const Hero: React.FC<{ global?: any }> = ({ global = {} }) => {
  return (
    <div className="relative overflow-hidden bg-black text-white">
      {/* Minimal geometric background */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-white/3 rounded-full blur-2xl"></div>
      </div>
      
      {/* Hero */}
      <div className="relative z-10 max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div>
            <div className="mb-6">
              <div className="inline-block text-gray-400 text-sm font-light tracking-widest uppercase">
              {global.hero?.subtitle || 'The Future of Content Management'}
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-extralight text-white sm:text-5xl lg:text-7xl lg:leading-tight tracking-tight">
            {global.hero?.title || 'Build Faster with'}
            <span className="block font-light">{global.hero?.titleSuffix || ' Yabai CMS'}</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg text-gray-300 font-light leading-relaxed max-w-xl">
            {global.hero?.description || 'Open-source, multi-lingual, and high-performance CMS starter kit. Deploy modern content-driven websites in minutes, not weeks.'}
          </p>


          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
              <Image
                className="w-full opacity-90"
                src="https://picsum.photos/600/400?random=1"
                alt="Yabai CMS Dashboard Preview"
                width={600}
                height={400}
                priority
              />
              
              {/* Minimal floating elements */}
              <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-gray-700">
                <div className="flex items-center gap-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-xs font-light text-white">Live</span>
                </div>
              </div>

              <div className="absolute bottom-6 right-6 bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-gray-700">
                <div className="flex items-center gap-x-2">
                  <div className="flex -space-x-1">
                    <div className="w-4 h-4 bg-white rounded-full border border-gray-600"></div>
                    <div className="w-4 h-4 bg-gray-400 rounded-full border border-gray-600"></div>
                    <div className="w-4 h-4 bg-gray-600 rounded-full border border-gray-600"></div>
                  </div>
                  <span className="text-xs font-light text-white">Team</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;