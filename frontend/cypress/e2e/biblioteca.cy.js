describe('Lecturas para Todos', () => {
  it('entra directo al inicio y muestra indicadores de REST y GraphQL', () => {
    cy.visit('/');
    cy.contains('Lecturas para Todos').should('be.visible');
    cy.contains('Consulta quién tiene cada libro').should('be.visible');
    cy.contains('Fuente: REST').should('be.visible');
    cy.contains('Fuente: GraphQL').should('be.visible');
    cy.contains('Backend mock: ok').should('be.visible');
    cy.contains('Usuarios').should('be.visible');
    cy.contains('Novela').should('be.visible');
  });

  it('navega a usuarios y muestra préstamos con título, autor, ISBN y fechas', () => {
    cy.visit('/');
    cy.contains('a', 'Usuarios y préstamos').click();
    cy.contains('h1', 'Usuarios y libros prestados').should('be.visible');
    cy.contains('Fuente: REST').should('be.visible');
    cy.contains('Camila Rojas').should('be.visible');
    cy.contains('Cien años de soledad').should('be.visible');
    cy.contains('Gabriel García Márquez').should('be.visible');
    cy.contains('ISBN 978-0307474728').should('be.visible');
    cy.contains('Préstamo:').should('be.visible');
    cy.contains('Devolución:').should('be.visible');
  });

  it('abre la ficha de un usuario y vuelve al listado', () => {
    cy.visit('/usuarios');
    cy.contains('article', 'Camila Rojas').contains('Ver ficha').click();
    cy.contains('h1', 'Camila Rojas').should('be.visible');
    cy.contains('Historial de préstamos').should('be.visible');
    cy.contains('Dune').should('be.visible');
    cy.contains('Devuelto').should('be.visible');
    cy.contains('Volver a usuarios').click();
    cy.contains('h1', 'Usuarios y libros prestados').should('be.visible');
  });

  it('filtra el catálogo por género y limita a 10 libros', () => {
    cy.visit('/catalogo');
    cy.contains('h1', 'Catálogo por género').should('be.visible');
    cy.contains('Fuente: GraphQL').should('be.visible');
    cy.contains('button', 'Novela').click();
    cy.contains('Mostrando 10 de un máximo de 10 libros en Novela.').should('be.visible');
    cy.get('[data-testid^="libro-"]').should('have.length', 10);
    cy.contains('Cien años de soledad').should('be.visible');
    cy.contains('disponibles').should('be.visible');
    cy.contains('prestadas').should('be.visible');
    cy.contains('Usuarios con copia prestada').should('be.visible');
    cy.contains('Camila Rojas').should('be.visible');
  });

  it('muestra todos los géneros con tope de 10 y libros sin préstamos', () => {
    cy.visit('/catalogo');
    cy.contains('Todos los géneros').should('be.visible');
    cy.contains('h2', 'Novela').should('be.visible');
    cy.contains('10 visibles de 12 títulos').should('be.visible');
    cy.contains('button', 'Poesía').click();
    cy.contains('Mostrando').should('contain', 'Poesía');
    cy.contains('button', 'Todos los géneros').click();
    cy.contains('Nadie tiene este libro en préstamo.').should('be.visible');
  });

  it('recorre el menú principal entre inicio, usuarios y catálogo', () => {
    cy.visit('/');
    cy.contains('a', 'Explorar catálogo').click();
    cy.url().should('include', '/catalogo');
    cy.contains('a', 'Inicio').click();
    cy.contains('a', 'Ver usuarios').click();
    cy.url().should('include', '/usuarios');
  });
});
