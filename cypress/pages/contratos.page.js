/**
 * Page Object - Contratos
 * URL: https://portaldatransparencia.gov.br/contratos/consulta
 */
class ContratosPage {
  // ── URLs ───────────────────────────────────────────────────────────────────
  static URL_CONSULTA = '/contratos/consulta'

  // ── Seletores ──────────────────────────────────────────────────────────────
  get formularioBusca()      { return cy.get('form, .form-consulta').first() }
  get campoNumero()          { return cy.get('input[name="numero"], input[id*="numero"], input[placeholder*="número" i]').first() }
  get campoCnpj()            { return cy.get('input[name="cnpj"], input[id*="cnpj"], input[placeholder*="CNPJ" i]').first() }
  get btnConsultar()         { return cy.contains('button, input[type="submit"]', /consultar|pesquisar|buscar/i).first() }
  get tabelaResultados()     { return cy.get('table, .tabela-responsiva').first() }
  get linhasTabela()         { return cy.get('table tbody tr') }

  // ── Ações ──────────────────────────────────────────────────────────────────
  acessarConsulta() {
    cy.visit(ContratosPage.URL_CONSULTA)
  }

  preencherNumero(numero) {
    this.campoNumero.clear().type(numero)
  }

  preencherCnpj(cnpj) {
    this.campoCnpj.clear().type(cnpj)
  }

  consultar() {
    this.btnConsultar.click()
  }

  // ── Verificações ───────────────────────────────────────────────────────────
  verificarURLContem(trecho) {
    cy.url().should('include', trecho)
  }

  verificarTituloContem(texto) {
    cy.title().should('contain', texto)
  }

  verificarFormularioVisivel() {
    this.formularioBusca.should('exist')
  }

  verificarTabelaVisivel() {
    this.tabelaResultados.should('be.visible')
  }

  verificarTabelaComDados() {
    this.linhasTabela.should('have.length.greaterThan', 0)
  }
}

export default new ContratosPage()
