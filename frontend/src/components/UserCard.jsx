import { Link } from 'react-router-dom';
import LoanItem from './LoanItem.jsx';

export default function UserCard({ usuario }) {
  const activos = usuario.prestamosActivos ?? [];

  return (
    <article className="rounded-2xl bg-white p-5 shadow-libro" data-testid={`usuario-${usuario.id}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl text-tinta-900">{usuario.nombre}</h2>
          <p className="text-sm text-tinta-700">
            {usuario.email} · {usuario.telefono}
          </p>
        </div>
        <Link
          to={`/usuarios/${usuario.id}`}
          className="rounded-full bg-tinta-800 px-4 py-2 text-sm font-semibold text-papel"
        >
          Ver ficha
        </Link>
      </div>
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-tinta-700">
        Libros en préstamo: {activos.length}
      </p>
      {activos.length === 0 ? (
        <p className="mt-2 text-tinta-700">Este usuario no tiene copias prestadas en este momento.</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {activos.map((prestamo) => (
            <LoanItem key={prestamo.id} prestamo={prestamo} />
          ))}
        </ul>
      )}
    </article>
  );
}
