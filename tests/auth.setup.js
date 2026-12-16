//preparação de ambiente para gerenciamento de sessao
const { test: setup, expect } = require('@playwright/test')
const { LoginPage } = require('../pages/LoginPage.js')
const { usuarioValido } = require('../data/Credenciais.js')

const authFile = 'playwright/.auth/user.json' //arquivo que salva estado de de sessão

setup('autenticar usuário admin', async ({ page }) => {
  const loginPage = new LoginPage(page);
  //loga e aguarda confirmação de sucesso
  await loginPage.abrir();
  await loginPage.logar(usuarioValido.usuario, usuarioValido.senha);
  await expect(page).toHaveURL(/dashboard\/index/, {
    timeout: 15000
  });

  //guarda estado de sessão no arquivo em playwright/.auth
  //cria pastas e arquivo se nao existirem
  await page.context().storageState({ path: authFile });
}, { timeout: 60000 });