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
  
  // JobTitlesPage.js (no constructor)
      this.grupoTitulo = this.page
  .locator('.oxd-input-group')
  .filter({ has: this.page.getByText('Job Title') })
      this.campoTitulo = this.grupoTitulo.getByRole('textbox')
    this.erroTituloObrigatorio = this.grupoTitulo.locator('.oxd-input-field-error-message')
    this.botaoSalvar = this.page.getByRole('button', { name: 'Save' })

    //feedbacks
    this.mensagemSucesso = page.locator('.oxd-toast--success').getByText('Successfully Saved')
    this.mensagemAtualizado = page.locator('.oxd-toast--success').getByText('Successfully Updated')
    this.mensagemDeletado = page.locator('.oxd-toast--success').getByText('Successfully Deleted')

    
  
  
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
    await this.page.goto('/web/index.php/admin/viewJobTitleList', {
      waitUntil: 'domcontentloaded'
    })

    // Se a sessão do user.json expirou e caiu no Login, refaz o login automaticamente
    /*const campoUsuario = this.page.getByRole('textbox', { name: 'Username' })
    if (await campoUsuario.isVisible({ timeout: 3000 }).catch(() => false)) {
      await campoUsuario.fill(usuarioValido.usuario)
      await this.page.getByRole('textbox', { name: 'Password' }).fill(usuarioValido.senha)
      await this.page.getByRole('button', { name: 'Login' }).click()

      await this.page.goto('/web/index.php/admin/viewJobTitleList', {
        waitUntil: 'domcontentloaded'
      })
    }*/
  }
  

  // JobTitlesPage.js
  async adicionarItem(cargoNovo) {
    await this.botaoAdicionar.click()
    await this.campoTitulo.click()
    if (cargoNovo) {
      await this.campoTitulo.fill(cargoNovo)
    } else {
      await this.campoTitulo.clear()
    }
    await this.botaoSalvar.click()
  }

  obterLinhaDoCargo(nomeCargo) { //sem async por não desempenhar uma ação, somente retorna um locator
    return this.linhasTabela.filter({ hasText: nomeCargo })
  }

  async encontrarLinhaComPaginacao(nomeCargo) { //para achar itens em outras paginas
    await expect(this.linhasTabela.first()).toBeVisible()

    const botaoProximaPagina = this.page.locator('.oxd-pagination-page-item--previous-next').filter({
      has: this.page.locator('i.bi-chevron-right')
    })

    while (true) {
      const linha = this.obterLinhaDoCargo(nomeCargo)

      if ((await linha.count()) > 0) {
        return linha
      }

      if ((await botaoProximaPagina.count()) === 0) {
        return linha
      }

      await botaoProximaPagina.click()
      await expect(this.linhasTabela.first()).toBeVisible()
    }
  }

  async editarItem(cargoEditar, novoCargo) {
    const linha = await this.encontrarLinhaComPaginacao(cargoEditar)
    await linha.locator('i.oxd-icon.bi-pencil-fill').click()
    await expect(this.campoTitulo).toHaveValue(cargoEditar)
    await this.campoTitulo.fill(novoCargo)
    await this.botaoSalvar.click()
  }

  async excluirItem(nomeCargo) {
    const linha = await this.encontrarLinhaComPaginacao(nomeCargo)
    await linha.locator('i.oxd-icon.bi-trash').click()
  }

  async confirmarExclusao() {
    await this.page.getByRole('button', { name: 'Yes, Delete' }).click()
  }

  async cancelarExclusao() {
    await this.page.getByRole('button', { name: 'No, Cancel' }).click()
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
