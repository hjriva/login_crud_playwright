URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

LOGIN

    LOGIN

        Caminho feliz:
        Título: Deve logar com credenciais corretas
        Preparação: ir até a URL
        Dado que estou na página de login e preenchi Username : Admin e Password : admin123 
        Quando clico em "Login"
        Então a URL altera para https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index


        Caminho de erro 1 
        Título: Deve mostrar "Required" sem senha
        Preparação: ir até a URL
        Dado que estou na página de login, preenchi user mas não preenchi senha
        Quando clico em "Login"
        Então vejo a mensagem "Required" abaixo do campo correspondente

        Caminho de erro 2
        Título: Deve mostrar "Required" sem user
        Preparação: ir até a URL
        Dado que estou na página de login, preenchi senha mas não preenchi user
        Quando clico em "Login"
        Então vejo a mensagem "Required" abaixo do campo correspondente

        Caminho de erro 3 (campos vazios)
        Título: Deve mostrar "Required" com campos vazios
        Preparação: ir até a URL
        Dado que estou na página de login e não preenchi user e senha
        Quando clico em "Login"
        Então vejo a mensagem "Required" abaixo de ambos campos

        Caminho de erro 4 (senha errada)
        Título: Deve mostrar "Credenciais inválidas" com senha errada
        Preparação: ir até a URL
        Dado que estou na página de login e preenchi Username: Admin e Password: admin1234
        Quando clico em "Login"
        Então a mensagem de "Invalid credentials"
        
        Caminho de erro 5 (user errado)
        Título: Deve mostrar "Credenciais inválidas" com senha errada
        Preparação: ir até a URL
        Dado que estou na página de login e preenchi Username: admins e Password: admin1234
        Quando clico em "Login"
        Então a mensagem de "Invalid credentials"


CRUD 
    READ
        Caminho feliz
        Preparação: ir até a URL e logar
        Título: deve mostrar lista no corpo do html
        Dado que estou logado
        Quando clico na tela "Job titles"
        Então vejo uma tabela dentro do body, com até 33 itens


    describe(beforeEach: estar logado e na tela de job titles)

        CREATE 
   
        (beforeEach: estou logado e na tela de Job Titles e cliquei adicionar item)

    
            Caminho feliz
            Preparação: logar, ir na tela de job titles e adicionar item
            Título: Deve adicionar novo item com título único
            Dado que digitei um titulo com nome unico
            Quando clico em "Save"
            Então vejo a mensagem de sucesso e o novo cargo aparece na lista

            Caminho de erro (campo required vazio)
            Preparação: logar, ir na tela de job titles e adicionar item
            Título: deve mostrar mensagem de "required" ao tentar criar sem título
            Dado que não digitei um titulo
            Quando clico em "Save"
            Então vejo o "Required" embaixo do input required



        UPDATE
            Caminho feliz
            Preparação: logar, ir na tela job titles, adicionar novo item X e clicar em editar item Y
            Título: Deve alterar item com nome único
            Dado que estou na pagina pagina de edição de um job title Y e coloquei um nome A no title
            Quando clico em Save
            Então vejo a mensagem de sucesso no canto da tela e o referido item está com o nome escolhido

            Caminho de erro
            Título: Deve impedir edição de item repetido
            Preparação: logar, ir na tela job titles, adicionar novo item X e clicar em editar item Y
            Dado que estou na pagina pagina de edição de um job title Y e coloquei um nome X no title
            Quando clico em Save
            Então vejo a mensagem de "already exists"


        DELETE
            Caminho feliz
            Título: Deletar item ao clicar em "yes"
            Preparação: preciso estar logado, na tela de job titles, adicionei um item, cliquei no icone de lixeira do novo item
            Dado que estou vendo o modal de confirmação
	        Quando clico em "yes, delete"
	        Entáo o modal fecha, a mensagem de sucesso aparece no canto da tela e o item não aparece mais na lista


            Caminho de erro
            Título: Parar o cancelamento ao clicar em "no"
            Preparação: preciso estar logado, na tela de job titles, adicionei um item, cliquei no icone de lixeira do novo item
	        Dado que estou vendo o modal de confirmação
	        Quando clico em "No, Cancel"
	        Entáo o modal fecha e o item permanece na lista

TESTE E2E

    Teste de login
        Acessar https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
        Clicar no input de User
        Digitar user correto
        Clicar no input de senha
        digitar senha correta
        clicar em login
        Acessar dashboard

    Acesso Admin
        Clicar Admin
        Clicar em Job
        Clicar em Job Titles
        Ver lista

    Adicionar item
        Clicar em add
        Digitar título único
        Clicar Save
        Ver mensagem
        Ver item na lista
    
    Atualizar item 
        Clicar no botão de lápis
        Digitar nome único
        Salvar
        Ver mensagem
        Ver item na lista

    Deletar item
        Clicar no botão de excluir
        Ver modal
        Confirmar
        Ver lista sem o item    
