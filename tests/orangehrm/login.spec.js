const { test, expect } = require('@playwright/test')
const { LoginPage } = require('../../pages/LoginPage.js')
const { usuarioValido, senhaErrada, userErrado } = require('../../data/Credenciais.js') 

test.describe('Testes Login', () => {   //agrupa todos os testes que precisam abrir a página de login
        let paginaLogin //iniciada aqui por ser utilizada em todos os blocos de teste
        test.beforeEach(async ({page}) => {
            paginaLogin = new LoginPage(page)
            await paginaLogin.abrir()
        })
    
        //caminho feliz:
       test('Deve logar com credenciais corretas', async ({ page }) => {
            await paginaLogin.logar(usuarioValido.usuario, usuarioValido.senha)
            await expect(page).toHaveURL(/dashboard/)
        })

        //casos de credenciais faltantes

        //deve aparecer um required somente no grupo de input de senha
        test('Deve mostrar "Required" sem senha', async () => { 
            await paginaLogin.logar(usuarioValido.usuario, '')
            await expect(paginaLogin.requiredSenha).toBeVisible()
            await expect(paginaLogin.requiredUsuario).toBeHidden()
            await paginaLogin.confirmarNaTelaDeLogin()
        })

        //deve aparecer um required somente no grupo de input de user
        test('Deve mostrar "Required" sem user', async () => { 
            await paginaLogin.logar('', usuarioValido.senha)
            await expect(paginaLogin.requiredUsuario).toBeVisible()
            await expect(paginaLogin.requiredSenha).toBeHidden()
            await paginaLogin.confirmarNaTelaDeLogin()
        })

        //ambos required visiveis
        test('Deve mostrar "Required" com campos vazios', async () => {    
            await paginaLogin.logar('', '')
            await expect(paginaLogin.requiredUsuario).toBeVisible()
            await expect(paginaLogin.requiredSenha).toBeVisible()
            await expect(paginaLogin.mensagensRequired).toHaveCount(2)
             await paginaLogin.confirmarNaTelaDeLogin()
        })

        //casos de credenciais erradas:
        test('Deve mostrar "Credenciais inválidas" com senha errada', async () => { 
            await paginaLogin.logar(senhaErrada.usuario, senhaErrada.senha)
            await expect(paginaLogin.mensagemErro).toBeVisible()
             await paginaLogin.confirmarNaTelaDeLogin()
        })

        test('Deve mostrar "Credenciais inválidas" com user errado', async () => {
            await paginaLogin.logar(userErrado.usuario, userErrado.senha)
            await expect(paginaLogin.mensagemErro).toBeVisible()
            await paginaLogin.confirmarNaTelaDeLogin()
        })

    
})