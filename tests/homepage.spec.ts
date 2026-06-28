import { test, expect, takeSnapshot } from '@chromatic-com/playwright';

/**
 * Homepage checks for the public BitMart prediction-market site:
 *  - visual baseline (Chromatic catches layout / alignment regressions)
 *  - the category nav is present
 *  - key numbers actually render (percentages, volume, portfolio) and aren't blank
 */
test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    // The "Trending Events" panel is a good "page is ready" signal.
    await expect(page.getByText('Trending Events')).toBeVisible();
  });

  test('renders and matches visual baseline', async ({ page }, testInfo) => {
    await takeSnapshot(page, 'homepage', testInfo);
  });

  test('category navigation is present', async ({ page }) => {
    for (const name of ['Crypto', 'Sports', 'Politics', 'Culture', 'Economics', 'Companies']) {
      await expect(
        page.getByText(name, { exact: true }).first(),
        `nav category "${name}" should be visible`,
      ).toBeVisible();
    }
  });

  test('key numbers render and are not blank', async ({ page }) => {
    // Trending Events percentages, e.g. "16%"
    const percentages = page.getByText(/^\d+%$/);
    await expect(percentages.first(), 'expected at least one percentage value').toBeVisible();
    expect(await percentages.count()).toBeGreaterThan(0);

    // A trading volume figure, e.g. "Vol $598.6K"
    await expect(
      page.getByText(/Vol\s*\$[\d.,]+\s*[KMB]?/i).first(),
      'expected a "Vol $..." figure',
    ).toBeVisible();

    // The portfolio value in the header, e.g. "Portfolio $0"
    await expect(
      page.getByText(/Portfolio\s*\$[\d.,]+/i).first(),
      'expected a "Portfolio $..." value',
    ).toBeVisible();
  });
});
