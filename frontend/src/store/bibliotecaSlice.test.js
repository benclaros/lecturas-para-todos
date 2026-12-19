import { crearStore } from './store.js';
import {
  cargarCatalogo,
  cargarInicio,
  cargarUsuarioDetalle,
  cargarUsuarios,
  setGeneroActivo,
} from './bibliotecaSlice.js';

describe('store de biblioteca', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  test('guarda el inicio con datos REST y GraphQL', async () => {
    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ usuarios: 8, libros: 37, generos: 7, prestamosActivos: 16, copiasDisponibles: 90 }),
      })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ estado: 'ok' }) })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ data: { generos: ['Novela'] } }),
      });

    const store = crearStore();
    await store.dispatch(cargarInicio());
    const estado = store.getState().biblioteca;

    expect(estado.resumen.usuarios).toBe(8);
    expect(estado.salud.estado).toBe('ok');
    expect(estado.generos).toEqual(['Novela']);
    expect(estado.inicio.cargando).toBe(false);
  });

  test('guarda usuarios, detalle y el filtro de catálogo', async () => {
    fetch
      .mockResolvedValueOnce({ ok: true, json: async () => ([{ id: 'u1', nombre: 'Camila Rojas' }]) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ id: 'u1', nombre: 'Camila Rojas', prestamos: [] }) })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ data: { generos: ['Novela'], catalogo: [{ genero: 'Novela', libros: [] }] } }),
      });

    const store = crearStore();
    await store.dispatch(cargarUsuarios());
    await store.dispatch(cargarUsuarioDetalle('u1'));
    store.dispatch(setGeneroActivo('Novela'));
    await store.dispatch(cargarCatalogo(''));

    const estado = store.getState().biblioteca;
    expect(estado.usuarios).toHaveLength(1);
    expect(estado.usuarioActual.nombre).toBe('Camila Rojas');
    expect(estado.generoActivo).toBe('Novela');
    expect(estado.grupos[0].genero).toBe('Novela');
  });

  test('registra errores de carga', async () => {
    fetch.mockResolvedValue({ ok: false, json: async () => ({}) });
    const store = crearStore();

    await store.dispatch(cargarInicio());
    await store.dispatch(cargarUsuarios());
    await store.dispatch(cargarUsuarioDetalle('zzz'));
    await store.dispatch(cargarCatalogo('Novela'));

    const estado = store.getState().biblioteca;
    expect(estado.inicio.error).toBeTruthy();
    expect(estado.listaUsuarios.error).toBeTruthy();
    expect(estado.detalleUsuario.error).toBeTruthy();
    expect(estado.catalogo.error).toBeTruthy();
  });
});
