/**
 * Page Object - Receitas Públicas
 * URLs:
 *   Consulta: https://portaldatransparencia.gov.br/receitas/consulta
 *   Painel:   https://portaldatransparencia.gov.br/receitas
 */
class ReceitasPage {
  // ── URLs ───────────────────────────────────────────────────────────────────
  static URL_CONSULTA = '/receitas/consulta'
  static URL_PAINEL   = '/receitas'

  // ── Seletores ──────────────────────────────────────────────────────────────
  get formularioConsulta()   { return cy.get('form, .form-consulta').first() }
  get filtroAno()            { return cy.get('select[name="ano"], select#ano, [id*="ano"]').first() }
  get btnConsultar()         { return cy.contains('button, input[type="submit"]', /consultar|pesquisar|buscar/i).first() }
  get tabelaResultados()     { return cy.get('table, .tabela-responsiva').first() }
  get linhasTabela()         { return cy.get('table tbody tr') }

  // ── Ações ──────────────────────────────────────────────────────────────────
  acessarConsulta() {
    cy.visit(ReceitasPage.URL_CONSULTA)
  }

  acessarPainel() {
    cy.visit(ReceitasPage.URL_PAINEL)
  }

  selecionarAno(ano) {
    this.filtroAno.select(ano)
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
    this.formularioConsulta.should('exist')
  }

  verificarTabelaVisivel() {
    this.tabelaResultados.should('be.visible')
  }

  verificarTabelaComDados() {
    this.linhasTabela.should('have.length.greaterThan', 0)
  }
}

export default new ReceitasPage()
