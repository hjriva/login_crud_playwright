const { test, expect } = require('@playwright/test')
const { JobTitlesPage } = require('../../pages/JobTitlesPage.js')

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

