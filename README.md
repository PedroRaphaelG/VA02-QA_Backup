# VA02 QA — BDD Automation with Cypress + Cucumber + Gherkin

> Projeto de automação de testes E2E utilizando BDD aplicado ao **Portal da Transparência do Governo Federal**.

---

## 🔗 Links do Projeto

| Item | Link |
|---|---|
| 📁 Repositório GitHub | `https://github.com/SEU_USUARIO/va02-qa-cypress-bdd` |
| 🎥 Vídeo de Demonstração | `https://youtube.com/SEU_LINK` |
| 🌐 Site Testado | [portaldatransparencia.gov.br](https://portaldatransparencia.gov.br) |

> ⚠️ Substitua os links acima após subir o projeto no GitHub e o vídeo no YouTube.

---

## 👥 Grupo

| Membro | Branch | Responsabilidade |
|---|---|---|
| **Pedro** | `feature/pedro` | Home Navigation + Reposição (3 Scenario Outlines) |
| **Rodrigo** | `feature/rodrigo` | Public Expenses (Despesas Públicas) |
| **Manoel** | `feature/manoel` | Public Servants (Servidores Públicos) |
| **Rayssa** | `feature/rayssa` | Public Revenues & Contracts (Receitas e Contratos) |

---

## 1. Planejamento dos Testes

### Objetivo
Automatizar testes end-to-end (E2E) no Portal da Transparência do Governo Federal utilizando BDD (Behavior Driven Development). Os testes validam que cidadãos conseguem navegar e consultar dados públicos corretamente.

### Site Escolhido
**Portal da Transparência** — `https://portaldatransparencia.gov.br`

Mantido pela CGU (Controladoria-Geral da União), o portal expõe dados públicos sobre despesas, receitas, servidores e contratos do governo federal. Todas as páginas testadas são públicas e não requerem autenticação.

### Estratégia de Testes
- **BDD**: cenários escritos em Gherkin (inglês), legíveis por qualquer pessoa do projeto
- **Page Object Model (POM)**: seletores e ações encapsulados por página, facilitando manutenção
- **1 feature por membro**: separação clara de responsabilidades
- **Steps compartilhados**: steps usados por mais de uma feature ficam em `commonSteps.js`

### Seções Cobertas

| Seção | URL | Responsável |
|---|---|---|
| Home & Navegação | `/` | Pedro |
| Despesas Públicas | `/despesas/lista-consultas` | Rodrigo |
| Servidores Públicos | `/servidores/orgao` e `/servidores/consulta` | Manoel |
| Receitas Públicas | `/receitas/consulta` | Rayssa |
| Contratos | `/contratos/consulta` | Rayssa |

---

## 2. Cenários de Teste

### Pedro — Home Navigation (`pedro.feature`)

| # | Tipo | Cenário | Exemplos |
|---|---|---|---|
| 1 | Scenario | Verify homepage loads correctly | — |
| 2 | Scenario | Verify quick access links at the top of the page | — |
| 3 | Scenario | Verify accessibility buttons are present | — |
| 4 | Scenario Outline | Verify main menu items exist in the page | 4 |
| 5 | Scenario Outline | Verify portal section pages load with correct title *(reposição)* | 3 |
| 6 | Scenario Outline | Verify portal section pages have correct URL *(reposição)* | 3 |

**Detalhamento dos Scenario Outlines:**

- **Outline 1** — verifica que os itens do menu principal (`Despesas Públicas`, `Receitas Públicas`, `Servidores e Pensionistas`, `Contratos`) existem no DOM
- **Outline 2** — verifica que cada seção principal carrega com o título correto na aba do navegador (`/despesas` → "Despesas", `/receitas` → "Receita", `/servidores` → "Servidores")
- **Outline 3** — verifica que a URL não sofre redirecionamento inesperado ao acessar `/despesas/lista-consultas`, `/receitas/consulta` e `/contratos/consulta`

---

### Rodrigo — Public Expenses (`rodrigo.feature`)

| # | Tipo | Cenário | Exemplos |
|---|---|---|---|
| 1 | Scenario | Access the public expenses list page | — |
| 2 | Scenario | Access expenses by organ clicking the first available option | — |
| 3 | Scenario | Access the graphical panel for public expenses | — |
| 4 | Scenario Outline | Verify expenses data exists for different fiscal years | 2 |

**Detalhamento do Scenario Outline:**

- **Outline 1** — verifica que o painel de despesas carrega dados para os anos `2023` e `2024`

---

### Manoel — Public Servants (`manoel.feature`)

| # | Tipo | Cenário | Exemplos |
|---|---|---|---|
| 1 | Scenario | Access the servants list by organ | — |
| 2 | Scenario | Access the servants search page by employment bond | — |
| 3 | Scenario | Search for a servant by name | — |
| 4 | Scenario Outline | Search for servants using different names | 3 |

**Detalhamento do Scenario Outline:**

- **Outline 1** — busca servidores pelos nomes `Silva`, `Santos` e `Oliveira`, verificando que a página permanece em `/servidores` após cada busca

---

### Rayssa — Public Revenues & Contracts (`rayssa.feature`)

| # | Tipo | Cenário | Exemplos |
|---|---|---|---|
| 1 | Scenario | Access the public revenues consultation page | — |
| 2 | Scenario | Consult revenues without additional filters | — |
| 3 | Scenario | Access the contracts consultation page | — |
| 4 | Scenario Outline | Verify revenues page loads for different consultation URLs | 2 |

**Detalhamento do Scenario Outline:**

- **Outline 1** — verifica que as subpáginas de receitas (`/receitas/consulta` e `/receitas`) carregam com sucesso

---

### Contagem Total

| Métrica | Valor |
|---|---|
| Features (Testes) | **4** |
| Scenarios simples | **12** |
| Scenario Outlines | **5** |
| Total de execuções | **25** (12 simples + 4+3+3+2+3 exemplos) |

---

## 3. Automatização dos Cenários

### Estrutura do Projeto

```
va02-qa-cypress-bdd/
├── cypress/
│   ├── e2e/
│   │   ├── features/                     # Cenários em Gherkin — 1 arquivo por membro
│   │   │   ├── pedro.feature             # Home & Navegação (Pedro)
│   │   │   ├── rodrigo.feature           # Despesas Públicas (Rodrigo)
│   │   │   ├── manoel.feature            # Servidores Públicos (Manoel)
│   │   │   └── rayssa.feature            # Receitas & Contratos (Rayssa)
│   │   └── steps/                        # Step Definitions — 1 arquivo por membro
│   │       ├── commonSteps.js            # Steps compartilhados entre todas as features
│   │       ├── pedroSteps.js
│   │       ├── rodrigoSteps.js
│   │       ├── manoelSteps.js
│   │       └── rayssaSteps.js
│   ├── fixtures/
│   │   └── portal.json                   # Dados estáticos de apoio aos testes
│   ├── pages/                            # Page Objects (padrão POM)
│   │   ├── home.page.js                  # Pedro
│   │   ├── despesas.page.js              # Rodrigo
│   │   ├── servidores.page.js            # Manoel
│   │   └── receitasContratos.page.js     # Rayssa
│   └── support/
│       ├── commands.js                   # Comandos Cypress customizados
│       └── e2e.js                        # Hooks e configurações globais
├── cypress.config.js                     # Configuração principal do Cypress
├── package.json                          # Dependências do projeto
└── README.md
```

### Padrão Adotado — Page Object Model

Cada página possui seu arquivo em `cypress/pages/` organizado em três grupos:

```js
class ServidoresPage {
  // SELETORES — onde estão os elementos no HTML real do portal
  get nameInput() {
    return cy.get('#nome');  // id real do campo
  }

  // AÇÕES — o que fazer com os elementos
  fillNameField(name) {
    this.nameInput.clear({ force: true }).type(name, { force: true });
  }

  // VERIFICAÇÕES — o que checar na página
  shouldShowOrgansTable() {
    cy.get('table, .tabela-responsiva').first().should('be.visible');
  }
}
```

> **Nota sobre `{ force: true }`:** o Portal da Transparência possui um header fixo que sobrepõe campos do formulário. O `force: true` instrui o Cypress a interagir com o elemento mesmo quando coberto por outro elemento do DOM.

### Configuração Principal

| Parâmetro | Valor | Motivo |
|---|---|---|
| `baseUrl` | `https://portaldatransparencia.gov.br` | URL base do portal |
| `defaultCommandTimeout` | `15000ms` | Páginas governamentais podem ser lentas |
| `pageLoadTimeout` | `60000ms` | Carregamento pesado nos servidores do gov |
| `viewportWidth` | `1280px` | Resolução desktop padrão |
| `screenshotOnRunFailure` | `true` | Captura evidência em falhas |

---

## 4. Instalação e Execução

### Pré-requisitos
- Node.js >= 18
- npm >= 9

### Instalar dependências
```bash
npm install
```

### Verificar instalação do Cypress
```bash
npx cypress verify
```

### Executar os testes

| Comando | Descrição |
|---|---|
| `npm run cy:open` | Abre o Cypress Test Runner (modo interativo) |
| `npm run cy:run` | Executa todos os testes headless |
| `npm run cy:run:feature` | Executa somente os arquivos `.feature` |

### Executar a feature de um membro específico
```bash
# Pedro
npx cypress run --spec "cypress/e2e/features/pedro.feature"

# Rodrigo
npx cypress run --spec "cypress/e2e/features/rodrigo.feature"

# Manoel
npx cypress run --spec "cypress/e2e/features/manoel.feature"

# Rayssa
npx cypress run --spec "cypress/e2e/features/rayssa.feature"
```

---

## 5. Dependências

```json
{
  "cypress": "^13.6.0",
  "@badeball/cypress-cucumber-preprocessor": "^20.0.0",
  "@bahmutov/cypress-esbuild-preprocessor": "^2.2.0",
  "esbuild": "^0.20.0"
}
```

---

## 6. Responsabilidades por Arquivo

| Arquivo | Responsável |
|---|---|
| `features/pedro.feature` | Pedro |
| `features/rodrigo.feature` | Rodrigo |
| `features/manoel.feature` | Manoel |
| `features/rayssa.feature` | Rayssa |
| `steps/pedroSteps.js` | Pedro |
| `steps/rodrigoSteps.js` | Rodrigo |
| `steps/manoelSteps.js` | Manoel |
| `steps/rayssaSteps.js` | Rayssa |
| `steps/commonSteps.js` | Todos |
| `pages/home.page.js` | Pedro |
| `pages/despesas.page.js` | Rodrigo |
| `pages/servidores.page.js` | Manoel |
| `pages/receitasContratos.page.js` | Rayssa |
| `cypress.config.js` | Todos |
| `support/e2e.js` | Todos |
| `support/commands.js` | Todos |
