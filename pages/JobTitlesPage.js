const {expect } = require('@playwright/test')

class JobTitlesPage {
  constructor(page) {
    this.page = page

    //navegação na dashboard/admin
    this.menuAdmin = page.getByRole('link', { name: 'Admin' })
    this.menuJob = page.getByRole('listitem').filter({ hasText: 'Job' }).locator('i')
    this.opcaoJobTitles = page.getByRole('menuitem', { name: 'Job Titles' })

    //elementos da pagina job titles
    this.tituloPagina = page.getByRole('heading', { name: 'Job Titles' })
    this.tabela = page.locator('.oxd-table')
    this.linhasTabela = page.locator('.oxd-table-body .oxd-table-card')
    this.botaoAdicionar = page.getByRole('button', { name: 'Add' })

    //formulario de adicionar
    this.campoTitulo = page.locator('.oxd-form input.oxd-input').first()
    this.botaoSalvar = page.getByRole('button', { name: 'Save' })

    //feedbacks
    this.mensagemSucesso = page.locator('.oxd-toast--success').getByText('Successfully Saved')
    this.mensagemRequired = page.getByText('Required', { exact: true })
  }

  async irParaDashboard() { 
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index', {
      waitUntil: 'domcontentloaded'
    })
  }

  async navegarPeloMenu() { // para teste de read
    await this.menuAdmin.click()
    await this.menuJob.click()
    await this.opcaoJobTitles.click()
  }

  async abrirDireto() { //para teste de create, update e delete 
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewJobTitleList', {
      waitUntil: 'domcontentloaded'
    })
  }
  

  async adicionarItem(cargoNovo) {
    await this.botaoAdicionar.click()
    await this.campoTitulo.fill(cargoNovo)
    await this.botaoSalvar.click()

  }

  obterLinhaDoCargo(nomeCargo) { //sem async por não desempenhar uma ação, somente retorna um locator
    return this.linhasTabela.filter({ hasText: nomeCargo })
  }

}

module.exports = { JobTitlesPage }



/*
locators que peguei com codegen
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('');
  await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username' }).fill('A');
  await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Job' }).locator('i').click();
  await page.getByRole('menuitem', { name: 'Job Titles' }).click();
  await page.locator('.orangehrm-container').click();
*/
