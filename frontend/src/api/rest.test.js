import { obtenerResumenRest, obtenerSaludRest, obtenerUsuarioRest, obtenerUsuariosRest } from './rest.js';

describe('cliente REST', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  test('consulta resumen, salud, usuarios y detalle', async () => {
    fetch
      .mockResolvedValueOnce({ ok: true, json: async () => ({ usuarios: 8 }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ estado: 'ok' }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ([{ id: 'u1' }]) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ id: 'u1', nombre: 'Camila Rojas' }) });

    await expect(obtenerResumenRest()).resolves.toEqual({ usuarios: 8 });
    await expect(obtenerSaludRest()).resolves.toEqual({ estado: 'ok' });
    await expect(obtenerUsuariosRest()).resolves.toEqual([{ id: 'u1' }]);
    await expect(obtenerUsuarioRest('u1')).resolves.toEqual({ id: 'u1', nombre: 'Camila Rojas' });
    expect(fetch).toHaveBeenCalledWith('/api/usuarios/u1');
  });

  test('lanza error cuando la respuesta no es exitosa', async () => {
    fetch.mockResolvedValue({ ok: false });
    await expect(obtenerUsuariosRest()).rejects.toThrow('No se pudo consultar /api/usuarios');
  });
});
