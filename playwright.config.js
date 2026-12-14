// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000, //tempo máximo para começar e terminar antes de falhar por timeout
  expect: {
    timeout: 15000, //tempo maximo para asserções
  },

  fullyParallel: false, //se teste dentro de um mesmo arquivo rodam ao mesmo tempo
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: 1, // Evita concorrência no banco compartilhado do ambiente demo
  reporter: 'html',

  use: { //opcoes padrão para navegador
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    navigationTimeout: 45000, //tempo maximo para comandos de navegação de link
    trace: 'on-first-retry', 
  },

  projects: [ //grupos de testes que rodam com determinadas configurações
    // 1. Setup de autenticação: gera o estado de sessão salvo
    {
      name: 'setup',
      testMatch: /.*\.setup\.js/, //só o setup
      //sem devie, usa padrão do navegador base em modo headless
    },

    // 2. Testes deslogados: validam fluxo real de login e jornada E2E completa
    {
      name: 'unauthenticated',
      testMatch: /.*(login|e2e)\.spec\.js/, //só o login e o e2e
      use: { ...devices['Desktop Chrome'] },
    },

    // 3. Testes funcionais autenticados: reaproveitam a sessão salva
    {
      name: 'chromium',
      testIgnore: [/.*(login|e2e)\.spec\.js/, /.*\.setup\.js/], //todos menos login e e2e
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json', 
      },
      dependencies: ['setup'], //depende do projeto setup
    },
  ],
});