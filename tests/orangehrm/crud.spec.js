const { test, expect } = require('@playwright/test')
const { JobTitlesPage } = require('../../pages/JobTitlesPage.js')
const { novoCargo, cargoTesteUpdate, cargoTesteUpdate2 } = require('../../data/cargos.js') 

test.describe('READ', () => {
    let jobTitlesPage
    test.beforeEach( ({page}) => {
    jobTitlesPage = new JobTitlesPage(page)
    })


test('Deve mostrar lista no corpo do html', async () => {
    
    await jobTitlesPage.irParaDashboard()
    await jobTitlesPage.navegarPeloMenu()
    await expect(jobTitlesPage.tituloPagina).toHaveText('Job Titles')
    await expect(jobTitlesPage.tabela).toBeVisible()
    
    //pode variar conforme regra de negócio:
    await expect(jobTitlesPage.linhasTabela.first()).toBeVisible() 
    //para verificar se carregou pelo menos um item

    //const totalItens = await jobTitlesPage.linhasTabela.count()
    //expect(totalItens).toBeGreaterThan(0)
    //expect(totalItens).toBeLessThanOrEqual(33)
    //opcional
    //para verificar que tem pelo menos um item e que tem no máximo 33 itens

})
})

test.describe('Na página JobTitles (CREATE, UPDATE E DELETE)', () => {
    let jobTitlesPage
    test.beforeEach(async ({ page }) => {
    jobTitlesPage = new JobTitlesPage(page);
    await jobTitlesPage.abrirDireto();
});

    test('Deve adicionar novo item com título único', async () => { 
        await jobTitlesPage.adicionarItem(novoCargo)
        await expect(jobTitlesPage.mensagemSucesso).toBeVisible({ timeout: 15000 })
        await expect(jobTitlesPage.obterLinhaDoCargo(novoCargo)).toBeVisible()
    })

    test('Deve mostrar mensagem de "required" ao tentar criar sem título', async () => {
        await jobTitlesPage.adicionarItem('')
        await expect(jobTitlesPage.erroTituloObrigatorio).toHaveText('Required');
        await expect(jobTitlesPage.campoTitulo).toHaveClass(/oxd-input--error/);     
    })

    test.describe('UPDATE E DELETE', async ({page}) => {
            test.beforeEach(async ({ page }) => {
                await jobTitlesPage.adicionarItem(cargoTesteUpdate)
                await jobTitlesPage.adicionarItem(cargoTesteUpdate2)
        });

            test('Deve alterar item com nome único', async () => {
                jobTitlesPage.editarItem(cargoTesteUpdate, `${cargoTesteUpdate}2`)
                //await msg de sucesso
                //await achar o item editado na lista
            })


    })

})