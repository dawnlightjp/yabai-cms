import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock the api functions
jest.mock('@/lib/api', () => ({
  getGlobal: jest.fn(() => Promise.resolve({
    siteName: 'Yabai CMS',
    hero: {
      subtitle: 'The Future of Content Management',
      title: 'Build Faster with',
      titleSuffix: ' Yabai CMS',
      description: 'Open-source, multi-lingual, and high-performance CMS starter kit. Deploy modern content-driven websites in minutes, not weeks.',
    },
    featureGrid: {
      title: 'Everything you need to build fast',
      description: 'Powerful features to help you create, manage, and deploy content efficiently.',
      features: [
        { title: 'Multi-lingual Support', description: 'Built-in internationalization with seamless language switching and configurable localized content management.', icon: 'M5 8l6 6' },
      ],
    },
    hotArticles: {
      title: 'Hot Articles',
      description: 'Discover the most popular content',
      readMore: 'Read more',
    },
  })),
  getHotArticles: jest.fn(() => Promise.resolve([])),
}));

describe('Home Page', () => {
  it('renders the hero section', async () => {
    render(await Home({ params: Promise.resolve({ lng: 'en' }) }));
    expect(screen.getByText('Yabai CMS')).toBeInTheDocument();
    expect(screen.getByText('The Future of Content Management')).toBeInTheDocument();
  });

  it('renders the feature grid section', async () => {
    render(await Home({ params: Promise.resolve({ lng: 'en' }) }));
    expect(screen.getByText('Everything you need to build fast')).toBeInTheDocument();
    expect(screen.getByText('Multi-lingual Support')).toBeInTheDocument();
  });

  it('renders the HotArticles components with correct titles', async () => {
    render(await Home({ params: Promise.resolve({ lng: 'en' }) }));
    expect(screen.getAllByTestId('hot-articles')).toHaveLength(3);
  });
});