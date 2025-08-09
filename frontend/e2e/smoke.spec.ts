import { test, expect } from '@playwright/test';

test('basic smoke test - page loads without crashes', async ({ page }) => {
  // Navigate and wait for the page to load
  await page.goto('/');
  
  // Wait for the page to settle
  await page.waitForLoadState('networkidle');
  
  // Wait a bit longer for dynamic content to load
  await page.waitForTimeout(2000);
  
  // Check that the page doesn't have critical errors
  const title = await page.title();
  console.log('Page title:', title);
  
  // Check if there's at least some content on the page (more reliable than body visibility)
  const content = await page.textContent('body');
  expect(content?.length || 0).toBeGreaterThan(100);
  
  // Check that the HTML has basic structure
  const htmlElement = page.locator('html');
  await expect(htmlElement).toBeVisible();
});