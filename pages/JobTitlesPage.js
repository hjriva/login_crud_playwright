class JobTitlesPage {
  constructor(page) {
    this.page = page

    
    this.menuAdmin = page.getByRole('link', { name: 'Admin' })
    this.menuJob = page.getByRole('listitem').filter({ hasText: 'Job' }).locator('i')
    this.opcaoJobTitles = page.getByRole('menuitem', { name: 'Job Titles' })

    
    this.tituloPagina = page.getByRole('heading', { name: 'Job Titles' })
    this.tabela = page.locator('.oxd-table')
    this.linhasTabela = page.locator('.oxd-table-body .oxd-table-card')
    this.botaoAdicionar = page.getByRole('button', { name: 'Add' })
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
