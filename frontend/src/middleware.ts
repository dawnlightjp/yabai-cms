import { NextRequest, NextResponse } from 'next/server';

const locales = ['en', 'zh-TW', 'zh-CN', 'ja', 'th', 'vi'];
const defaultLocale = 'en';

// Get locale from pathname
function getLocale(pathname: string): string | undefined {
  const segments = pathname.split('/');
  const locale = segments[1];
  return locales.includes(locale) ? locale : undefined;
}

// Get locale from Accept-Language header
function getLocaleFromAcceptLanguage(acceptLanguage: string): string {
  const languages = acceptLanguage
    .split(',')
    .map(lang => lang.split(';')[0].trim())
    .map(lang => {
      // Map common language codes to our supported locales
      if (lang.startsWith('zh-TW') || lang.startsWith('zh-Hant')) return 'zh-TW';
      if (lang.startsWith('zh-CN') || lang.startsWith('zh-Hans') || lang === 'zh') return 'zh-CN';
      if (lang.startsWith('ja')) return 'ja';
      if (lang.startsWith('th')) return 'th';
      if (lang.startsWith('vi')) return 'vi';
      if (lang.startsWith('en')) return 'en';
      return null;
    })
    .filter(Boolean);

  for (const lang of languages) {
    if (locales.includes(lang!)) {
      return lang!;
    }
  }
  
  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  
  // Skip middleware for API routes, static files, and Next.js internals
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  const currentLocale = getLocale(pathname);
  
  // If no locale in pathname, detect and redirect
  if (!currentLocale) {
    let detectedLocale = defaultLocale;
    
    // Try to get locale from cookie first
    const localeCookie = request.cookies.get('locale')?.value;
    if (localeCookie && locales.includes(localeCookie)) {
      detectedLocale = localeCookie;
    } else {
      // Fallback to Accept-Language header
      const acceptLanguage = request.headers.get('accept-language');
      if (acceptLanguage) {
        detectedLocale = getLocaleFromAcceptLanguage(acceptLanguage);
      }
    }
    
    // For default locale (en), don't add prefix to URL
    if (detectedLocale === defaultLocale) {
      const response = NextResponse.rewrite(new URL(`/en${pathname}`, request.url));
      response.cookies.set('locale', detectedLocale, { 
        maxAge: 60 * 60 * 24 * 365, // 1 year
        httpOnly: false,
        sameSite: 'lax'
      });
      return response;
    } else {
      // Redirect to localized URL
      const response = NextResponse.redirect(new URL(`/${detectedLocale}${pathname}`, request.url));
      response.cookies.set('locale', detectedLocale, { 
        maxAge: 60 * 60 * 24 * 365, // 1 year
        httpOnly: false,
        sameSite: 'lax'
      });
      return response;
    }
  }
  
  // If locale is present, save it in cookie and continue
  const response = NextResponse.next();
  response.cookies.set('locale', currentLocale, { 
    maxAge: 60 * 60 * 24 * 365, // 1 year
    httpOnly: false,
    sameSite: 'lax'
  });
  
  return response;
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    '/((?!_next/static|_next/image|favicon.ico|.*\\..*|api).*)',
  ],
};