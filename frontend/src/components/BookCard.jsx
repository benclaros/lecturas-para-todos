import { formatearFecha, textoCopias } from '../utils/format.js';

export default function BookCard({ libro }) {
  return (
    <article className="rounded-2xl bg-white p-5 shadow-libro" data-testid={`libro-${libro.id}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobre">{libro.genero}</p>
      <h3 className="mt-1 font-serif text-xl text-tinta-900">{libro.titulo}</h3>
      <p className="text-sm text-tinta-700">
        {libro.autor} · ISBN {libro.isbn}
      </p>
      <p className="mt-3 text-sm font-semibold text-tinta-800">
        {textoCopias(libro.copiasDisponibles, libro.copiasPrestadas)}
      </p>
      <div className="mt-4">
        <p className="text-sm font-semibold text-tinta-800">Usuarios con copia prestada</p>
        {libro.usuariosPrestamo.length === 0 ? (
          <p className="mt-1 text-sm text-tinta-700">Nadie tiene este libro en préstamo.</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {libro.usuariosPrestamo.map((usuario) => (
              <li key={`${libro.id}-${usuario.id}`} className="rounded-lg bg-papel px-3 py-2 text-sm">
                <span className="font-semibold">{usuario.nombre}</span>
                <span className="block text-tinta-700">
                  Préstamo {formatearFecha(usuario.fechaPrestamo)} · Devolución {formatearFecha(usuario.fechaDevolucion)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
