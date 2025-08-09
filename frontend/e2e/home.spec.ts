
import { test, expect } from '@playwright/test';

test('homepage loads successfully', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  // Test that page has content (more reliable than title)
  const content = await page.textContent('body');
  expect(content?.length || 0).toBeGreaterThan(100);
  
  // Check that the HTML has basic structure
  const htmlElement = page.locator('html');
  await expect(htmlElement).toBeVisible();
});
