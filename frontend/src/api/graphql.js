const CONSULTA_CATALOGO = `
  query Catalogo($genero: String, $limite: Int) {
    generos
    libros(genero: $genero, limite: $limite) {
      id
      titulo
      autor
      isbn
      genero
      copiasTotales
      copiasPrestadas
      copiasDisponibles
      usuariosPrestamo {
        id
        nombre
        email
        fechaPrestamo
        fechaDevolucion
      }
    }
  }
`;

const CONSULTA_CATALOGO_COMPLETO = `
  query CatalogoCompleto($limite: Int) {
    generos
    catalogo(limite: $limite) {
      genero
      totalLibros
      libros {
        id
        titulo
        autor
        isbn
        genero
        copiasTotales
        copiasPrestadas
        copiasDisponibles
        usuariosPrestamo {
          id
          nombre
          email
          fechaPrestamo
          fechaDevolucion
        }
      }
    }
  }
`;

export async function consultarGraphql(query, variables = {}) {
  const respuesta = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });

  const cuerpo = await respuesta.json();
  if (!respuesta.ok || cuerpo.errors) {
    throw new Error(cuerpo.errors?.[0]?.message || 'No se pudo consultar GraphQL');
  }
  return cuerpo.data;
}

export function obtenerCatalogoGraphql(genero) {
  if (!genero) {
    return consultarGraphql(CONSULTA_CATALOGO_COMPLETO, { limite: 10 });
  }
  return consultarGraphql(CONSULTA_CATALOGO, { genero, limite: 10 });
}
