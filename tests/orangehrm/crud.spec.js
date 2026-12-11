const { test, expect } = require('@playwright/test')
const { JobTitlesPage } = require('../../pages/JobTitlesPage.js')
const { gerarCargosTeste } = require('../../data/cargos.js')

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

test.describe('CREATE, UPDATE E DELETE (pag. JobTitles)', () => {
    let jobTitlesPage
    test.beforeEach(async ({ page }) => {
    jobTitlesPage = new JobTitlesPage(page);
    await jobTitlesPage.abrirDireto();
});

    test('Deve adicionar novo item com título único', async () => { 
        const { cargoPrincipal } = gerarCargosTeste()

        await jobTitlesPage.adicionarItem(cargoPrincipal)
        await expect(jobTitlesPage.mensagemSucesso).toBeVisible()
        const linha = await jobTitlesPage.encontrarLinhaComPaginacao(cargoPrincipal)
        await expect(linha).toBeVisible()
    })

    test('Deve mostrar mensagem de "required" ao tentar criar sem título', async () => {
        await jobTitlesPage.adicionarItem('')
        await expect(jobTitlesPage.erroTituloObrigatorio).toHaveText('Required');
        await expect(jobTitlesPage.campoTitulo).toHaveClass(/oxd-input--error/);     
    })

    test.describe('UPDATE', () => {
        let dados

        test.beforeEach(async () => {
            dados = gerarCargosTeste()
            await jobTitlesPage.adicionarItem(dados.cargoPrincipal)
            await jobTitlesPage.adicionarItem(dados.cargoExistente)
        })

        test('Deve alterar item com nome único', async () => {
            await jobTitlesPage.editarItem(dados.cargoPrincipal, dados.cargoEditado)
            await expect(jobTitlesPage.mensagemAtualizado).toBeVisible()
            const linhaEditada = await jobTitlesPage.encontrarLinhaComPaginacao(dados.cargoEditado)
            await expect(linhaEditada).toBeVisible()
        })

        test('Deve impedir edição de item repetido', async () => {
            await jobTitlesPage.editarItem(dados.cargoPrincipal, dados.cargoExistente)

            await expect(jobTitlesPage.erroTituloObrigatorio).toHaveText('Already exists')
            await expect(jobTitlesPage.campoTitulo).toHaveClass(/oxd-input--error/)
        })
    })

test.describe('DELETE', () => {
        let dados

        test.beforeEach(async () => {
            dados = gerarCargosTeste()
            await jobTitlesPage.adicionarItem(dados.cargoDeletar)
            await jobTitlesPage.excluirItem(dados.cargoDeletar)
        })

        test('Deletar item ao clicar em "yes"', async () => {
            await jobTitlesPage.confirmarExclusao()
            await expect(jobTitlesPage.mensagemDeletado).toBeVisible()
            await expect(jobTitlesPage.obterLinhaDoCargo(dados.cargoDeletar)).toBeHidden()
        })

        test('Parar o cancelamento ao clicar em "no"', async () => {
            await jobTitlesPage.cancelarExclusao()
            await expect(jobTitlesPage.obterLinhaDoCargo(dados.cargoDeletar)).toBeVisible()
        })
    })
        

})