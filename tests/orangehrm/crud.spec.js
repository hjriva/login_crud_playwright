const { test, expect } = require('@playwright/test')
const { JobTitlesPage } = require('../../pages/JobTitlesPage.js')
const { gerarCargosTeste } = require('../../data/JobTitles.js')

let jobTitlesPage //utilizada em todos os blocos
let dados; //utilizada em update e delete para guardar cargos teste

test.describe('READ', () => {
    test.beforeEach( ({page}) => {
    jobTitlesPage = new JobTitlesPage(page)
    })

test('Deve mostrar lista no corpo do html', async () => {
    await jobTitlesPage.AcessarDashboard()
    await jobTitlesPage.NavegarPeloMenu()
    await expect(jobTitlesPage.tituloPagina).toHaveText('Job Titles')
    await expect(jobTitlesPage.tabela).toBeVisible()
    //pode variar conforme regra de negócio:
    //para verificar se carregou pelo menos um item
    await expect(jobTitlesPage.linhasTabela.first()).toBeVisible() 
    //opcional:
    //para verificar que tem pelo menos um item e que tem no máximo 33 itens
    //const totalItens = await jobTitlesPage.linhasTabela.count()
    //expect(totalItens).toBeGreaterThan(0)
    //expect(totalItens).toBeLessThanOrEqual(33)
    })
})

test.describe('CREATE, UPDATE E DELETE (pag. JobTitles)', () => {
    test.beforeEach(async ({ page }) => {
    jobTitlesPage = new JobTitlesPage(page);
    //não testa navegação no menu, abre direto o jobtitles
    await jobTitlesPage.abrirDireto(); 
});

    //caminho feliz
    test('Deve adicionar novo item com título único', async () => { 
        const { cargoPrincipal } = gerarCargosTeste()
        await jobTitlesPage.adicionarItem(cargoPrincipal)
        await expect(jobTitlesPage.mensagemSucesso).toBeVisible()
        const linha = await jobTitlesPage.encontrarLinhaComPaginacao(cargoPrincipal)
        await expect(linha).toBeVisible()
    })

    //caminho de erro:
    test('Deve mostrar mensagem de "required" ao tentar criar sem título', async () => {
        await jobTitlesPage.adicionarItem('')
        await expect(jobTitlesPage.erroTituloObrigatorio).toHaveText('Required');
        await expect(jobTitlesPage.campoTitulo).toHaveClass(/oxd-input--error/);     
    })

    test.describe('UPDATE', () => {
        test.beforeEach(async () => {
            dados = gerarCargosTeste()
            await jobTitlesPage.adicionarItem(dados.cargoPrincipal)
            await jobTitlesPage.adicionarItem(dados.cargoExistente)
        })

        //caminho feliz
        test('Deve alterar item com nome único', async () => {
            await jobTitlesPage.editarItem(dados.cargoPrincipal, dados.cargoEditado)
            await expect(jobTitlesPage.mensagemAtualizado).toBeVisible()
            const linhaEditada = await jobTitlesPage.encontrarLinhaComPaginacao(dados.cargoEditado)
            await expect(linhaEditada).toBeVisible()
        })

        //caminho de erro
        test('Deve impedir edição de item repetido', async () => {
            await jobTitlesPage.editarItem(dados.cargoPrincipal, dados.cargoExistente)
            await expect(jobTitlesPage.erroTituloObrigatorio).toHaveText('Already exists')
            await expect(jobTitlesPage.campoTitulo).toHaveClass(/oxd-input--error/)
        })
    })

test.describe('DELETE', () => {
        test.beforeEach(async () => { //adiciona um item e solicita sua exclusão
            dados = gerarCargosTeste()
            await jobTitlesPage.adicionarItem(dados.cargoDeletar)
            await jobTitlesPage.excluirItem(dados.cargoDeletar)
        })

        //cenarios com modal
        //caminho feliz
        test('Deletar item ao clicar em "yes"', async () => {
            await jobTitlesPage.confirmarExclusao()
            await expect(jobTitlesPage.mensagemDeletado).toBeVisible()
            await expect(jobTitlesPage.obterLinhaDoCargo(dados.cargoDeletar)).toBeHidden()
        })

        //caminho de erro (cancelamento de exclusão)
        test('Parar o cancelamento ao clicar em "no"', async () => {
            await jobTitlesPage.cancelarExclusao()
            await expect(jobTitlesPage.obterLinhaDoCargo(dados.cargoDeletar)).toBeVisible()
        })
    })
})