import { test, expect } from '@playwright/test';

test.describe('Yabai CMS E2E Tests', () => {
  test('should perform comprehensive end-to-end testing', async ({ page }) => {
    // 1. Navigate to homepage and verify title and main content
    await page.goto('http://localhost:3000');
    await expect(page).toHaveTitle('Create Next App');
    await expect(page.getByRole('heading', { name: 'Yabai CMS' })).toBeVisible();
    await expect(page.getByText('Build and deploy modern, content-driven websites')).toBeVisible();
    await expect(page.getByText('The Future of Content Management')).toBeVisible();

    // 2. Test 'Get started' button navigation to articles page
    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page).toHaveURL('http://localhost:3000/articles');

    // 3. Navigate to about page and verify content
    await page.getByRole('link', { name: 'About us' }).click();
    await expect(page).toHaveURL('http://localhost:3000/about');

    // 4. Test language switching by visiting /zh-Hant URL
    await page.goto('http://localhost:3000/zh-Hant');
    await expect(page).toHaveURL('http://localhost:3000/zh-Hant');
    await expect(page.getByRole('heading', { name: 'Yabai CMS' })).toBeVisible();

    // 5. Test responsive design by resizing to mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.getByRole('button', { name: 'Toggle navigation' })).toBeVisible();

    // 6. Test mobile navigation toggle
    await page.getByRole('button', { name: 'Toggle navigation' }).click();
    // Navigation should still be functional after toggle

    // 7. Test footer links navigation
    await page.getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL('http://localhost:3000/contact');

    // 8. Test cookie consent banner appears
    await page.goto('http://localhost:3000');
    await expect(page.getByText('This website uses cookies to ensure you get the best experience')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Got it!' })).toBeVisible();

    // 9. Verify brand logo links work correctly
    await page.getByRole('link', { name: 'Brand' }).click();
    await expect(page).toHaveURL('http://localhost:3000/');

    // 10. Test contact page navigation
    await page.getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL('http://localhost:3000/contact');
  });

  test('should test multi-lingual functionality', async ({ page }) => {
    // Test English homepage
    await page.goto('http://localhost:3000/en');
    await expect(page.getByRole('heading', { name: 'Yabai CMS' })).toBeVisible();
    
    // Test Traditional Chinese homepage
    await page.goto('http://localhost:3000/zh-Hant');
    await expect(page.getByRole('heading', { name: 'Yabai CMS' })).toBeVisible();
    
    // Verify content is accessible in both languages
    await expect(page.getByText('Build and deploy modern, content-driven websites')).toBeVisible();
  });

  test('should test responsive design features', async ({ page }) => {
    // Test desktop view
    await page.setViewportSize({ width: 1200, height: 800 });
    await page.goto('http://localhost:3000');
    
    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.getByRole('button', { name: 'Toggle navigation' })).toBeVisible();
    
    // Test tablet view
    await page.setViewportSize({ width: 768, height: 1024 });
    await expect(page.getByRole('heading', { name: 'Yabai CMS' })).toBeVisible();
  });

  test('should test article and category navigation', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    // Test articles navigation
    await page.getByRole('link', { name: 'Articles' }).click();
    await expect(page).toHaveURL('http://localhost:3000/articles');
    
    // Test categories navigation
    await page.getByRole('link', { name: 'Categories' }).click();
    await expect(page).toHaveURL('http://localhost:3000/categories');
    
    // Verify "No articles available" message appears
    await page.goto('http://localhost:3000');
    await expect(page.getByText('No articles available at the moment.')).toBeVisible();
  });

  test('should test hot articles sections', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    // Verify hot articles sections are present
    await expect(page.getByRole('heading', { name: 'All-Time Hot Articles' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Monthly Hot Articles' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Weekly Hot Articles' })).toBeVisible();
    
    // Verify placeholder messages for empty article lists
    const noArticlesMessages = page.getByText('No articles available at the moment.');
    await expect(noArticlesMessages).toHaveCount(3);
  });

  test('should test footer content and links', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    // Verify footer sections
    await expect(page.getByRole('heading', { name: 'Product' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Company' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Stay up to date' })).toBeVisible();
    
    // Verify footer links are functional
    await expect(page.getByRole('link', { name: 'Articles' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Categories' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'About us' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
    
    // Verify copyright text
    await expect(page.getByText('© 2025 Yabai CMS. All rights reserved.')).toBeVisible();
  });
});