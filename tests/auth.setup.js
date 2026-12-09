import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js'; 
const { usuarioValido } = require('../data/users.js') 

const authFile = 'playwright/.auth/user.json';

setup('autenticar usuário admin', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await loginPage.logar(usuarioValido.usuario, usuarioValido.senha);
  await expect(page).toHaveURL(/.*dashboard\/index/);
  await page.context().storageState({ path: authFile });
});