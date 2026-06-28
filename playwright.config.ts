import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const baseURL = process.env.CMS_BASE_URL ?? 'https://cms.plaee.cloud';

export default defineConfig({
  testDir: './tests',
  // Visual snapshots need consistent rendering, so don't parallelize.
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    // Chromatic requires Chromium/Chrome. Spread first so our overrides below win.
    ...devices['Desktop Chrome'],
    baseURL,
    viewport: { width: 1280, height: 800 },
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  // The site is public — no login needed, so just one straightforward project.
  projects: [
    { name: 'chromium', testMatch: /.*\.spec\.ts/ },
  ],
});
