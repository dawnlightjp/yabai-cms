import React from 'react';
import Header from '../common/Header';
import Footer from '../common/Footer';
import CookieConsent from '../common/CookieConsent';

interface MainLayoutProps {
  children: React.ReactNode;
  lng?: string;
  dictionary?: any;
  global?: any;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, lng = 'en', global = {} }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50" data-testid="main-layout">
      <Header lng={lng} global={global} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer lng={lng} global={global} />
      <CookieConsent global={global} />
    </div>
  );
};

export default MainLayout;
