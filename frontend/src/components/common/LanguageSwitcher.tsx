'use client';

import React, { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const locales = [
  { code: 'en', name: 'English' },
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'zh-CN', name: '简体中文' },
  { code: 'ja', name: '日本語' },
  { code: 'th', name: 'ไทย' },
  { code: 'vi', name: 'Tiếng Việt' },
];

const LanguageSwitcher: React.FC = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Extract current locale from pathname
  const pathSegments = pathname.split('/').filter(Boolean);
  const possibleLocale = pathSegments[0];
  const currentLocale = locales.find(loc => loc.code === possibleLocale)?.code || 'en';
  
  // Generate path for locale switching
  const getLocalePath = (locale: string) => {
    // If current path has a locale prefix
    if (currentLocale !== 'en') {
      // Remove the current locale prefix and get the base path
      const pathWithoutLocale = pathname.replace(/^\/[^/]+/, '') || '/';
      // For English, return path without locale prefix; for others, add the new locale prefix
      return locale === 'en' ? pathWithoutLocale : `/${locale}${pathWithoutLocale}`;
    } 
    // If we're on English (no locale prefix in URL)
    else {
      // For English, keep current path; for others, add locale prefix
      return locale === 'en' ? pathname : `/${locale}${pathname}`;
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsOpen(!isOpen);
    }
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const closeDropdown = () => {
    setIsOpen(false);
  };

  const handleLanguageSwitch = (locale: string) => {
    // Set locale cookie to help middleware
    document.cookie = `locale=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    closeDropdown();
  };

  return (
    <div className="hs-dropdown relative inline-flex" data-testid="language-switcher">
      <button
        id="hs-dropdown-with-header"
        type="button"
        data-testid="language-switcher-button"
        onClick={toggleDropdown}
        onKeyDown={handleKeyDown}
        className="hs-dropdown-toggle py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800 dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600"
      >
        <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8l6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>
        Select Language
        <svg className="hs-dropdown-open:rotate-180 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </button>

      <div 
        className={`hs-dropdown-menu transition-[opacity,margin] duration min-w-60 bg-white shadow-md rounded-lg p-2 mt-2 dark:bg-gray-800 dark:border dark:border-gray-700 ${isOpen ? 'opacity-100 visible' : 'opacity-0 hidden'}`}
        data-testid="language-switcher-menu" 
        aria-labelledby="hs-dropdown-with-header"
      >
        <div className="py-3 px-5 -m-2 bg-gray-100 rounded-t-lg dark:bg-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">Select Language</p>
        </div>
        <div className="mt-2 py-2 first:pt-0 last:pb-0">
          {locales.map((locale) => (
            <Link
              key={locale.code}
              href={getLocalePath(locale.code)}
              onClick={() => handleLanguageSwitch(locale.code)}
              className={`flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:ring-2 focus:ring-blue-500 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-300 dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600 ${
                currentLocale === locale.code ? 'bg-gray-100 dark:bg-gray-700' : ''
              }`}
              role="menuitem"
              data-testid={`language-option-${locale.code}`}
            >
              {locale.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageSwitcher;
