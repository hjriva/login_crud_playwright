const {expect } = require('@playwright/test')

class LoginPage {
  constructor(page) {
    this.page = page
    this.campoUsuario = page.getByRole('textbox', { name: 'Username' })
    this.campoSenha = page.getByPlaceholder('Password')
    this.botaoLogin = page.getByRole('button', { name: 'Login' })

    this.grupoUsuario = page.locator('.oxd-input-group').filter({ has: this.campoUsuario })
    this.grupoSenha = page.locator('.oxd-input-group').filter({ has: this.campoSenha })

    this.requiredUsuario = this.grupoUsuario.getByText('Required', { exact: true })
    this.requiredSenha = this.grupoSenha.getByText('Required', { exact: true })

    this.mensagemErro = page.getByText('Invalid credentials', { exact: true })
    this.mensagensRequired = page.getByText('Required', { exact: true })

   
  }

  async abrir() { 
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', {
      waitUntil: 'domcontentloaded'
    })
    
   }

  async logar(usuario, senha) { 
    await this.campoUsuario.fill(usuario)
    await this.campoSenha.fill(senha)

    await this.botaoLogin.click()
   }

  async confirmarNaTelaDeLogin() {
    await expect(this.page).not.toHaveURL(/dashboard/)
    await expect(this.botaoLogin).toBeVisible()
  }
}

module.exports = { LoginPage }
