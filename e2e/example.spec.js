import { test, expect } from '@playwright/test';

test('homepage renders and shows primary actions', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Deploy Now' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Documentation' })).toBeVisible();
});

