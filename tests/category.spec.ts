import { test, expect, takeSnapshot } from '@chromatic-com/playwright';

/**
 * Opens one category (Crypto) from the top nav, confirms the view loaded,
 * and captures a visual baseline for it.
 *
 * To test a different category, change CATEGORY below to one of:
 * Sports, Politics, Culture, Economics, Companies, "FIFA World Cup".
 */
const CATEGORY = 'Crypto';

test('opens the Crypto category and matches visual baseline', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  const category = page
    .getByRole('link', { name: CATEGORY, exact: true })
    .or(page.getByRole('button', { name: CATEGORY, exact: true }))
    .or(page.getByText(CATEGORY, { exact: true }))
    .first();

  await expect(category, `category "${CATEGORY}" should be clickable`).toBeVisible();
  await category.click();

  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000); // let the filtered market list settle

  // The page should still show market content after filtering.
  await expect(page.locator('body')).toContainText(/%/);

  await takeSnapshot(page, `category-${CATEGORY.toLowerCase()}`, testInfo);
});
