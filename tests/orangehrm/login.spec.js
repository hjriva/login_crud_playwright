const { test, expect } = require('@playwright/test')
const { LoginPage } = require('../../pages/LoginPage.js')
const { usuarioValido, senhaErrada, userErrado } = require('../../data/users.js') 



test.describe('Testes Login', () => {   //agrupa todos os testes que precisam abrir a página de login
        let paginaLogin
        test.beforeEach(async ({page}) => {
            paginaLogin = new LoginPage(page)
            await paginaLogin.abrir()
        })

       test('Deve logar com credenciais corretas', async ({ page }) => {
            await paginaLogin.logar(usuarioValido.usuario, usuarioValido.senha)
            await expect(page).toHaveURL(/dashboard/)
        })

        test('Deve mostrar "Required" sem senha', async () => {
            await paginaLogin.logar(usuarioValido.usuario, '')
            await expect(paginaLogin.requiredSenha).toBeVisible()
            await expect(paginaLogin.requiredUsuario).toBeHidden()
            await paginaLogin.confirmarNaTelaDeLogin()
        })

        test('Deve mostrar "Required" sem user', async () => {
            await paginaLogin.logar('', usuarioValido.senha)
            await expect(paginaLogin.requiredUsuario).toBeVisible()
            await expect(paginaLogin.requiredSenha).toBeHidden()
             await paginaLogin.confirmarNaTelaDeLogin()
        })

        test('Deve mostrar "Required" com campos vazios', async () => {
            await paginaLogin.logar('', '')
            await expect(paginaLogin.requiredUsuario).toBeVisible()
            await expect(paginaLogin.requiredSenha).toBeVisible()
            await expect(paginaLogin.mensagensRequired).toHaveCount(2)
             await paginaLogin.confirmarNaTelaDeLogin()
        })

        test('Deve mostrar "Credenciais inválidas" com senha errada', async () => {
            await paginaLogin.logar(senhaErrada.usuario, senhaErrada.senha)
            await expect(paginaLogin.mensagemErro).toBeVisible()
             await paginaLogin.confirmarNaTelaDeLogin()
        })

        test('Deve mostrar "Credenciais inválidas" com user errado', async () => {
            await jobTitlesPage.adicionarItem('')
            await expect(jobTitlesPage.erroTituloObrigatorio).toHaveText('Required')
            await expect(jobTitlesPage.campoTitulo).toHaveClass(/oxd-input--error/)
        })

        
})