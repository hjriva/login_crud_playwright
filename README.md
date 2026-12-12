## AUTOMAÇÃO DE TESTES E2E E CRUD COM PLAYWRIGHT
Esse projeto tem o objetivo de consolidar os conhecimentos em automação de testes com a ferramenta Playwright, atendendo ao desafio de realizar a navegação por uma página de login e um CRUD.

## URLS UTILIZADAS
* Login: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
* Dashboard: https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index
* Admin: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers
* JobTitles: https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewJobTitleList

## ESTRUTURA DE TESTES
Descrito no arquivo [testes.md](./testes.md).

## ESTRATÉGIAS E ARQUITETURAS APLICADAS
* **Page Object Model (POM):** Arquivos de classes que representam as páginas utilizadas e seus elementos. Essa estrutura tem o objetivo de tornar o código mais limpo e menos repetitivo, além de facilitar a manutenção.
* **Centralização e dinamicidade de massas**: Arquivos JS que exportam alguns valores utilizados em testes, como cargos e pares de usuário e senha. Essa organização tem o objetivo de facilitar a manutenção, para caso seja necessário alterar algum desses valores, bem como para gerar valores únicos e evitar conflitos com dados já existentes no banco de dados da demo.
* **Gerenciamento de Sessão (`storageState`):** Uso do `auth.setup.js` para autenticar uma única vez e reaproveitar a sessão nos testes funcionais de CRUD, reduzindo o tempo de execução, com fallback automático caso a sessão expire no ambiente demo, além de também evitar extrapolar possíveis limites de login.
* **Isolamento de Projetos (`playwright.config.js`):** Separação entre testes que iniciam deslogados (`login.spec.js` e `e2e.spec.js`) e testes autenticados (`crud.spec.js`).
* **Jornada Ponta a Ponta (E2E):** Fluxo sequencial estruturado com `test.step` cobrindo Login → Navegação → Criação → Edição → Exclusão (garantindo a limpeza do ambiente ao final).
* **Integração Contínua (CI):** Execução automatizada configurada via GitHub Actions (`.github/`).

## ESTRUTURA DE PASTAS
```text
├── .github/                  # Workflows de CI (GitHub Actions)
├── data/                     # Arquivos JS que exportam massas de dados (usuários e gerador de cargos únicos)
├── pages/                    # Classes no padrão Page Object Model (LoginPage.js, JobTitlesPage.js)
├── tests/
│   ├── orangehrm/
│   │   ├── crud.spec.js      # Testes funcionais isolados (Create, Read, Update, Delete e exceções)
│   │   ├── e2e.spec.js       # Jornada ponta a ponta (E2E) completa
│   │   └── login.spec.js     # Testes de autenticação (sucesso e falha)
│   └── auth.setup.js         # Setup global para geração e reutilização de sessão
├── playwright.config.js      # Configurações globais, timeouts e divisão de projetos
└── testes.md                 # Planejamento e cenários detalhados dos testes
```
## REQUISITOS: 
* [Node.js](https://nodejs.org/) (v18 ou superior)

## PREPARAÇÃO DO AMBIENTE
* npm init -y
* npm init playwright@latest
* npx playwright install

## COMANDOS ÚTEIS 
* CLONAR: git clone https://github.com/hjriva/login_crud_playwright.git
* ACESSAR DIRETÓRIO: cd login_crud_playwright
* EXECUTAR TODA SUÍTE DE TESTES: npx playwright test
* EXECUÇÃO VISUAL: npx playwright test --headed
* EXECUÇÃO COM INTERFACE INTERATIVA: npx playwright test --ui
* EXECUTAR SETUP DE AUTENTICAÇÃO: npx playwright test --project=setup
* ABRIR RELATÓRIO HTML: npx playwright show-report


