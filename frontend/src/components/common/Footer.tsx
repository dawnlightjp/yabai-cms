import React from 'react';
import Link from 'next/link';
import LanguageSwitcher from './LanguageSwitcher';
import NewsletterForm from './NewsletterForm';

interface FooterProps {
  lng?: string;
  global?: any;
}

const Footer: React.FC<FooterProps> = ({ global = {} }) => {
  return (
    <footer className="mt-auto bg-white border-t border-gray-200 dark:bg-neutral-800 dark:border-neutral-700">
      <div className="max-w-[85rem] py-10 px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-10">
          <div className="col-span-full lg:col-span-1">
            <Link className="flex-none text-xl font-semibold text-gray-900 dark:text-white focus:outline-none focus:opacity-80" href="/" aria-label="Yabai CMS">
              Yabai CMS
            </Link>
            <p className="mt-3 text-xs sm:text-sm text-gray-600 dark:text-neutral-400">
              Open-source, multi-lingual, and high-performance CMS starter kit.
            </p>
          </div>

          <div className="col-span-1">
            <h4 className="font-semibold text-gray-900 dark:text-white uppercase tracking-wide text-sm mb-3">{global?.footer?.product || 'Product'}</h4>
            <div className="grid space-y-3">
              {(global?.footer?.productLinks || []).map((link: any) => (
                <p key={link.text}>
                  <Link 
                    className="inline-flex gap-x-2 text-gray-600 hover:text-gray-900 focus:outline-none focus:text-gray-900 dark:text-neutral-400 dark:hover:text-neutral-200 dark:focus:text-neutral-200 transition-colors duration-200" 
                    href={link.url}
                  >
                    {link.text}
                  </Link>
                </p>
              ))}
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="font-semibold text-gray-900 dark:text-white uppercase tracking-wide text-sm mb-3">{global?.footer?.company || 'Company'}</h4>
            <div className="grid space-y-3">
              {(global?.footer?.companyLinks || []).map((link: any) => (
                <p key={link.text}>
                  <Link 
                    className="inline-flex gap-x-2 text-gray-600 hover:text-gray-900 focus:outline-none focus:text-gray-900 dark:text-neutral-400 dark:hover:text-neutral-200 dark:focus:text-neutral-200 transition-colors duration-200" 
                    href={link.url}
                  >
                    {link.text}
                  </Link>
                </p>
              ))}
            </div>
          </div>

          <div className="col-span-2">
            <h4 className="font-semibold text-gray-900 dark:text-white uppercase tracking-wide text-sm mb-4">{global?.footer?.newsletter?.title || 'Stay up to date'}</h4>
            <NewsletterForm global={global} />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-5 mt-5 border-t border-gray-200 dark:border-neutral-700 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div>
            <p className="text-sm text-gray-600 dark:text-neutral-400">© {new Date().getFullYear()} {global?.siteName || 'Yabai CMS'}. All rights reserved.</p>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <span className="text-sm text-gray-600 dark:text-neutral-400 hidden sm:block">Language:</span>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
