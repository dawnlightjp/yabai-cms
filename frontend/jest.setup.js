import '@testing-library/jest-dom';
import React from 'react';





// Mock components
jest.mock('@/components/layout/MainLayout', () => ({
  __esModule: true,
  default: ({ children }) => <div data-testid="main-layout">{children}</div>,
}));

jest.mock('@/components/home/HotArticles', () => ({
  __esModule: true,
  default: ({ title }) => <div data-testid="hot-articles">{title}</div>,
}));

// Mock api calls
jest.mock('@/lib/api', () => ({
  getGlobal: jest.fn(() => Promise.resolve({
    siteName: 'Test Site',
    defaultSeo: {
      metaDescription: 'Test Description',
      ogImage: {
        data: {
          attributes: {
            url: '/test-image.jpg',
          },
        },
      },
    },
  })),
  getHotArticles: jest.fn(() => Promise.resolve([])),
}));