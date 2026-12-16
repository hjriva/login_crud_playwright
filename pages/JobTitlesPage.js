const {expect} = require('@playwright/test')

class JobTitlesPage {
  constructor(page) {
    this.page = page

    //navegação na dashboard/admin
    this.menuAdmin = page.getByRole('link', { name: 'Admin' })
    this.menuJob = page.getByRole('listitem').filter({ hasText: 'Job' }).locator('i')
    this.opcaoJobTitles = page.getByRole('menuitem', { name: 'Job Titles' })

    //elementos da pagina job titles
    this.tituloPagina = page.getByRole('heading', { name: 'Job Titles' })
    this.tabela = page.locator('.oxd-table') //lista de itens
    this.linhasTabela = page.locator('.oxd-table-body .oxd-table-card')
    this.botaoAdicionar = page.getByRole('button', { name: 'Add' })

    //formulario de adicionar
    //div pai do input de título de cargo
    this.grupoTitulo = this.page.locator('.oxd-input-group').filter({ has: this.page.getByText('Job Title') }) 
    //input de título de cargo:
    this.campoTitulo = this.grupoTitulo.getByRole('textbox') 
    //erro que aparece ao tentar salvar sem título:
    this.erroTituloObrigatorio = this.grupoTitulo.locator('.oxd-input-field-error-message')
    this.botaoSalvar = this.page.getByRole('button', { name: 'Save' })

    //feedbacks
    this.mensagemSucesso = page.locator('.oxd-toast--success').getByText('Successfully Saved')
    this.mensagemAtualizado = page.locator('.oxd-toast--success').getByText('Successfully Updated')
    this.mensagemDeletado = page.locator('.oxd-toast--success').getByText('Successfully Deleted')
  }

  async AcessarDashboard() { //sessão ativa
    await this.page.goto('web/index.php/dashboard/index', {
      waitUntil: 'domcontentloaded'
    })
  }

  async NavegarPeloMenu() { 
    //navegação do menu, para teste de read
    await this.menuAdmin.click()
    await this.menuJob.click()
    await this.opcaoJobTitles.click()
  }

  async abrirDireto() { 
    //para teste de create, update e delete, que não testa navegação
    await this.page.goto('/web/index.php/admin/viewJobTitleList', {
      waitUntil: 'domcontentloaded'
    })

    // Se a sessão do user.json expirou e caiu no Login, refaz o login automaticamente (solução descartada por ora)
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
  
  async adicionarItem(cargoNovo) {
    await this.botaoAdicionar.click()
    await this.campoTitulo.click()
    //força input vazio caso o parametro não seja um valor truthy (como '')
    if (cargoNovo) { 
      await this.campoTitulo.fill(cargoNovo)
    } else {
      await this.campoTitulo.clear()
    }
    await this.botaoSalvar.click()
  }

  obterLinhaDoCargo(nomeCargo) { //sem async por não desempenhar uma ação, somente retorna um locator
    return this.linhasTabela.filter({ hasText: nomeCargo }) //retorna a linha que tem o texto do parametro
  }

  //considera paginação, para cenários em que o item desejado pode estar em outras paginas da lista
  async encontrarLinhaComPaginacao(nomeCargo) { 
    await expect(this.linhasTabela.first()).toBeVisible() 

    const botaoProximaPagina = this.page.locator('.oxd-pagination-page-item--previous-next').filter({
      has: this.page.locator('i.bi-chevron-right')
    }) //como usam a mesma classe, especifica por ter a flecha para a direita

    while (true) {
      const linha = this.obterLinhaDoCargo(nomeCargo)
      //em loop, procura pela linha do cargo selecionado

      if ((await linha.count()) > 0) {
        return linha //se tiver encontrado locator, retorna essa linha
      }

        /*verifica se nao tiver mais botão de próxima pagina 
        (caso não tenha e a linha não tenha sido encontrado, retornará false)*/
      if ((await botaoProximaPagina.count()) === 0) {
        return linha 
      }

      await botaoProximaPagina.click() //após verificação, avança para a próxima página 
      await expect(this.linhasTabela.first()).toBeVisible() //nova requisição após clicar na pŕoxima página
    }
  }
  //respectivamente, nome atual e nome a ser inserido
  async editarItem(cargoEditar, novoCargo) {
    //encontra a linha e clica no icone de edutar dentro dela
    const linha = await this.encontrarLinhaComPaginacao(cargoEditar)
    await linha.locator('i.oxd-icon.bi-pencil-fill').click()
    //confirma novamente i value do input
    await expect(this.campoTitulo).toHaveValue(cargoEditar) 
    //digita o novo e salva
    await this.campoTitulo.fill(novoCargo) 
    await this.botaoSalvar.click()
  }

  async excluirItem(nomeCargo) { //solicitação de exclusão
    const linha = await this.encontrarLinhaComPaginacao(nomeCargo)
    await linha.locator('i.oxd-icon.bi-trash').click()
  }

  //cenarios com modal de exclusão:
  async confirmarExclusao() {
    await this.page.getByRole('button', { name: 'Yes, Delete' }).click()
  }

  async cancelarExclusao() {
    await this.page.getByRole('button', { name: 'No, Cancel' }).click()
  }

}

module.exports = { JobTitlesPage }


/*localizados com codegen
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
