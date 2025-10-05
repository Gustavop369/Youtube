// cypress/e2e/youtube.cy.js

describe('Teste no YouTube', () => {
  it('Deve pesquisar um vídeo no YouTube', () => {
    // Acessa o site do YouTube
    cy.visit('https://www.youtube.com')

    // Digita no campo de pesquisa
    cy.get('input#search').type('Cypress tutorial{enter}')

    // Valida se os resultados da pesquisa aparecem
    cy.get('ytd-video-renderer', { timeout: 10000 })
      .should('exist')
  })
})
