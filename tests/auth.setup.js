const { test: setup, expect } = require('@playwright/test')
const { LoginPage } = require('../pages/LoginPage.js')
const { usuarioValido } = require('../data/users.js')

const authFile = 'playwright/.auth/user.json'

setup('autenticar usuário admin', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.abrir();
  await loginPage.logar(usuarioValido.usuario, usuarioValido.senha);
  await expect(page).toHaveURL(/dashboard\/index/, {
    timeout: 15000
  });

  await page.context().storageState({ path: authFile });
}, { timeout: 60000 });