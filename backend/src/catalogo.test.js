import {
  LIMITE_POR_GENERO,
  buscarLibro,
  buscarUsuario,
  copiasPrestadas,
  enriquecerLibro,
  listarCatalogoAgrupado,
  listarGeneros,
  listarLibrosPorGenero,
  listarUsuariosConPrestamos,
  obtenerLibroDetalle,
  prestamosDeUsuario,
  resumenBiblioteca,
  usuarioConPrestamos,
} from './catalogo.js';
import { libros, usuarios } from './data.js';

describe('catalogo mock', () => {
  test('lista los géneros ordenados', () => {
    const generos = listarGeneros();
    expect(generos).toContain('Novela');
    expect(generos).toEqual([...generos].sort((a, b) => a.localeCompare(b, 'es')));
  });

  test('encuentra usuarios y libros existentes e inexistentes', () => {
    expect(buscarUsuario('u1').nombre).toBe('Camila Rojas');
    expect(buscarUsuario('no-existe')).toBeNull();
    expect(buscarLibro('l1').titulo).toBe('Cien años de soledad');
    expect(buscarLibro('no-existe')).toBeNull();
  });

  test('arma usuarios con préstamos y fechas', () => {
    const usuariosConDatos = listarUsuariosConPrestamos();
    expect(usuariosConDatos).toHaveLength(usuarios.length);
    const camila = usuarioConPrestamos(usuarios[0]);
    expect(camila.prestamosActivos.length).toBeGreaterThan(0);
    expect(camila.prestamos[0].libro.isbn).toBeDefined();
    expect(camila.prestamos[0].fechaPrestamo).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(prestamosDeUsuario('u1').some((item) => item.estado === 'devuelto')).toBe(true);
  });

  test('calcula copias prestadas, disponibles y lectores actuales', () => {
    const libro = enriquecerLibro(libros[0]);
    expect(libro.copiasPrestadas).toBe(copiasPrestadas('l1'));
    expect(libro.copiasDisponibles).toBe(libro.copiasTotales - libro.copiasPrestadas);
    expect(libro.usuariosPrestamo.map((item) => item.nombre)).toEqual(
      expect.arrayContaining(['Camila Rojas', 'Diego Fuentes']),
    );
  });

  test('limita a 10 libros por género aunque existan más', () => {
    const novelas = listarLibrosPorGenero('Novela');
    expect(novelas.length).toBe(LIMITE_POR_GENERO);
    expect(libros.filter((libro) => libro.genero === 'Novela').length).toBeGreaterThan(10);
    expect(listarLibrosPorGenero('Novela', 50)).toHaveLength(10);
    expect(listarLibrosPorGenero('Poesía', 2)).toHaveLength(2);
    expect(listarLibrosPorGenero('Poesía', 0)).toHaveLength(1);
  });

  test('agrupa el catálogo y entrega detalle o nulo', () => {
    const catalogo = listarCatalogoAgrupado();
    expect(catalogo.every((grupo) => grupo.libros.length <= 10)).toBe(true);
    expect(obtenerLibroDetalle('l13').titulo).toBe('Dune');
    expect(obtenerLibroDetalle('zzz')).toBeNull();
  });

  test('resume indicadores de la biblioteca', () => {
    const resumen = resumenBiblioteca();
    expect(resumen.usuarios).toBe(8);
    expect(resumen.libros).toBe(libros.length);
    expect(resumen.prestamosActivos).toBeGreaterThan(0);
    expect(resumen.copiasDisponibles).toBe(resumen.copiasTotales - resumen.prestamosActivos);
  });
});
