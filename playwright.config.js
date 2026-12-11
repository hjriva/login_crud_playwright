// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  expect: {
    timeout: 15000,
  },

  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: 1, // Evita concorrência no banco compartilhado do ambiente demo
  reporter: 'html',

  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    navigationTimeout: 45000,
    trace: 'on-first-retry',
  },

  projects: [
    // 1. Setup de autenticação: gera o estado de sessão salvo
    {
      name: 'setup',
      testMatch: /.*\.setup\.js/,
    },

    // 2. Testes deslogados: validam fluxo real de login e jornada E2E completa
    {
      name: 'unauthenticated',
      testMatch: /.*(login|e2e)\.spec\.js/,
      use: { ...devices['Desktop Chrome'] },
    },

    // 3. Testes funcionais autenticados: reaproveitam a sessão salva
    {
      name: 'chromium',
      testIgnore: [/.*(login|e2e)\.spec\.js/, /.*\.setup\.js/],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
});