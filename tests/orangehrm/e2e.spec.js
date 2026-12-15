const { test, expect } = require('@playwright/test')
const { JobTitlesPage } = require('../../pages/JobTitlesPage.js')
const { LoginPage } = require('../../pages/LoginPage.js')
const { gerarCargosTeste } = require('../../data/JobTitles.js')
const { usuarioValido} = require('../../data/Credenciais.js') 

test.describe('Teste ponta a ponta', () => {
    test('Deve executar jornada completa: Login -> Navegação -> Create -> Update -> Delete', async ({ page }) => {
    //especificado no config para nao iniciar autenticado
    const loginPage = new LoginPage(page)
    const jobTitlesPage = new JobTitlesPage(page)
    const { cargoPrincipal, cargoEditado } = gerarCargosTeste()

    //sequencializados com test.step
    await test.step('1. Realizar login como administrador', async () => {
        await loginPage.abrir()
        await loginPage.logar(usuarioValido.usuario, usuarioValido.senha)
        await expect(page).toHaveURL(/dashboard/)
    })

    await test.step('2. Navegar pelo menu até Job Titles', async () => {
        await jobTitlesPage.navegarPeloMenu()
        await expect(jobTitlesPage.tituloPagina).toHaveText('Job Titles')
        await expect(jobTitlesPage.tabela).toBeVisible()
        await expect(jobTitlesPage.linhasTabela.first()).toBeVisible() 
    })

    await test.step('3. Criar novo cargo', async () => {
        await jobTitlesPage.adicionarItem(cargoPrincipal)
        await expect(jobTitlesPage.mensagemSucesso).toBeVisible()
        const linha = await jobTitlesPage.encontrarLinhaComPaginacao(cargoPrincipal)
        await expect(linha).toBeVisible()
    })

    await test.step('4. Editar o cargo recém-criado', async () => {
            await jobTitlesPage.editarItem(cargoPrincipal, cargoEditado)
            await expect(jobTitlesPage.mensagemAtualizado).toBeVisible()
            const linhaEditada = await jobTitlesPage.encontrarLinhaComPaginacao(cargoEditado)
            await expect(linhaEditada).toBeVisible()
    })

    await test.step('5. Excluir o cargo e validar limpeza do ambiente', async () => {
        await jobTitlesPage.excluirItem(cargoEditado)
        await jobTitlesPage.confirmarExclusao()
        await expect(jobTitlesPage.mensagemDeletado).toBeVisible()
        await expect(jobTitlesPage.obterLinhaDoCargo(cargoEditado)).toBeHidden()
    })
  })


})