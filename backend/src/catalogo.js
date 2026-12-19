import { libros, prestamos, usuarios } from './data.js';

export const LIMITE_POR_GENERO = 10;

export function listarGeneros() {
  return [...new Set(libros.map((libro) => libro.genero))].sort((a, b) => a.localeCompare(b, 'es'));
}

export function prestamosActivos() {
  return prestamos.filter((prestamo) => prestamo.estado === 'prestado');
}

export function buscarUsuario(id) {
  return usuarios.find((usuario) => usuario.id === id) ?? null;
}

export function buscarLibro(id) {
  return libros.find((libro) => libro.id === id) ?? null;
}

export function enriquecerPrestamo(prestamo) {
  const usuario = buscarUsuario(prestamo.usuarioId);
  const libro = buscarLibro(prestamo.libroId);
  return {
    ...prestamo,
    usuario,
    libro,
  };
}

export function prestamosDeUsuario(usuarioId) {
  return prestamos
    .filter((prestamo) => prestamo.usuarioId === usuarioId)
    .map(enriquecerPrestamo);
}

export function usuarioConPrestamos(usuario) {
  const prestamosUsuario = prestamosDeUsuario(usuario.id);
  return {
    ...usuario,
    prestamos: prestamosUsuario,
    prestamosActivos: prestamosUsuario.filter((prestamo) => prestamo.estado === 'prestado'),
  };
}

export function listarUsuariosConPrestamos() {
  return usuarios.map(usuarioConPrestamos);
}

export function copiasPrestadas(libroId) {
  return prestamosActivos().filter((prestamo) => prestamo.libroId === libroId).length;
}

export function usuariosConCopiaPrestada(libroId) {
  return prestamosActivos()
    .filter((prestamo) => prestamo.libroId === libroId)
    .map((prestamo) => {
      const usuario = buscarUsuario(prestamo.usuarioId);
      return {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        fechaPrestamo: prestamo.fechaPrestamo,
        fechaDevolucion: prestamo.fechaDevolucion,
      };
    });
}

export function enriquecerLibro(libro) {
  const prestadas = copiasPrestadas(libro.id);
  return {
    ...libro,
    copiasPrestadas: prestadas,
    copiasDisponibles: Math.max(libro.copiasTotales - prestadas, 0),
    usuariosPrestamo: usuariosConCopiaPrestada(libro.id),
  };
}

export function listarLibrosPorGenero(genero, limite = LIMITE_POR_GENERO) {
  const tope = Number.isFinite(Number(limite)) ? Math.min(Math.max(Number(limite), 1), LIMITE_POR_GENERO) : LIMITE_POR_GENERO;
  const filtrados = genero ? libros.filter((libro) => libro.genero === genero) : libros;
  return filtrados.slice(0, tope).map(enriquecerLibro);
}

export function listarCatalogoAgrupado(limite = LIMITE_POR_GENERO) {
  return listarGeneros().map((genero) => ({
    genero,
    totalLibros: libros.filter((libro) => libro.genero === genero).length,
    libros: listarLibrosPorGenero(genero, limite),
  }));
}

export function obtenerLibroDetalle(id) {
  const libro = buscarLibro(id);
  return libro ? enriquecerLibro(libro) : null;
}

export function resumenBiblioteca() {
  const activos = prestamosActivos();
  const copiasTotales = libros.reduce((total, libro) => total + libro.copiasTotales, 0);
  return {
    usuarios: usuarios.length,
    libros: libros.length,
    generos: listarGeneros().length,
    prestamosActivos: activos.length,
    copiasTotales,
    copiasDisponibles: copiasTotales - activos.length,
  };
}
