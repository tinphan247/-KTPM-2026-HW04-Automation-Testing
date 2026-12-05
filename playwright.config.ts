import { defineConfig, devices } from '@playwright/test';

const runTimestamp = new Date().toISOString();
const outputFolder = process.env.REPORT_DIR || 'playwright-report';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  timeout: 30000,
  expect: {
    timeout: 7000,
  },
  metadata: {
    runBy: 'Run by: 23120372',
    studentId: '23120372',
    timestamp: runTimestamp,
  },
  reporter: [
    ['list'],
    ['html', { outputFolder, open: 'never' }],
  ],
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
