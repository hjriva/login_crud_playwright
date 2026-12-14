const {expect } = require('@playwright/test')

class LoginPage {
  constructor(page) {
    this.page = page
    this.campoUsuario = page.getByPlaceholder('Username')
    this.campoSenha = page.getByPlaceholder('Password')
    this.botaoLogin = page.getByRole('button', { name: 'Login' })


    //divs pai de cada input, para pegar as referidas mensagens de erro
    this.grupoUsuario = page.locator('.oxd-input-group').filter({ has: this.campoUsuario })
    this.grupoSenha = page.locator('.oxd-input-group').filter({ has: this.campoSenha })
    
    //mensagens de erro referente a cada um dos campos faltantes
    this.mensagensRequired = page.getByText('Required', { exact: true }) 
    //individuais:
    this.requiredUsuario = this.grupoUsuario.getByText('Required', { exact: true })
    this.requiredSenha = this.grupoSenha.getByText('Required', { exact: true })

    //mensagem que mostra quando senha e/ou user estão invalidos
    this.mensagemErro = page.getByText('Invalid credentials', { exact: true })
  }

  async abrir() { //acessa url
    await this.page.goto('/web/index.php/auth/login', {
      waitUntil: 'domcontentloaded'
    })}

  async logar(usuario, senha) { //preenche dados e clica em logar
    await this.campoUsuario.fill(usuario)
    await this.campoSenha.fill(senha)
    await this.botaoLogin.click()
   }

  async confirmarNaTelaDeLogin() { //confirma que login foi realizado com sucesso
    await expect(this.page).not.toHaveURL(/dashboard/)
    await expect(this.botaoLogin).toBeVisible()
  }
}

module.exports = { LoginPage }
