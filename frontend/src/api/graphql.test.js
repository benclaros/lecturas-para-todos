import { consultarGraphql, obtenerCatalogoGraphql } from './graphql.js';

describe('cliente GraphQL', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  test('envía la consulta y retorna data', async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ data: { generos: ['Novela'] } }),
    });

    await expect(consultarGraphql('{ generos }')).resolves.toEqual({ generos: ['Novela'] });
    expect(fetch).toHaveBeenCalledWith(
      '/graphql',
      expect.objectContaining({ method: 'POST' }),
    );
  });

  test('pide el catálogo completo o filtrado por género', async () => {
    fetch
      .mockResolvedValueOnce({ ok: true, json: async () => ({ data: { catalogo: [] } }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ data: { libros: [] } }) });

    await obtenerCatalogoGraphql('');
    await obtenerCatalogoGraphql('Poesía');

    const primera = JSON.parse(fetch.mock.calls[0][1].body);
    const segunda = JSON.parse(fetch.mock.calls[1][1].body);
    expect(primera.query).toMatch(/catalogo/);
    expect(segunda.variables).toEqual({ genero: 'Poesía', limite: 10 });
  });

  test('propaga errores de GraphQL', async () => {
    fetch.mockResolvedValue({
      ok: false,
      json: async () => ({ errors: [{ message: 'Consulta inválida' }] }),
    });
    await expect(consultarGraphql('{ malo }')).rejects.toThrow('Consulta inválida');
  });

  test('usa un mensaje genérico si no hay detalle de error', async () => {
    fetch.mockResolvedValue({
      ok: false,
      json: async () => ({}),
    });
    await expect(consultarGraphql('{ malo }')).rejects.toThrow('No se pudo consultar GraphQL');
  });
});
