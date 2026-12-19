import { etiquetaEstado, formatearFecha } from '../utils/format.js';

export default function LoanItem({ prestamo }) {
  const activo = prestamo.estado === 'prestado';
  return (
    <li className="rounded-xl border border-tinta-100 bg-papel/70 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-serif text-lg text-tinta-900">{prestamo.libro.titulo}</p>
          <p className="text-sm text-tinta-700">
            {prestamo.libro.autor} · ISBN {prestamo.libro.isbn}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            activo ? 'bg-oro/30 text-tinta-900' : 'bg-tinta-100 text-tinta-700'
          }`}
        >
          {etiquetaEstado(prestamo.estado)}
        </span>
      </div>
      <p className="mt-3 text-sm text-tinta-800">
        Préstamo: {formatearFecha(prestamo.fechaPrestamo)} · Devolución: {formatearFecha(prestamo.fechaDevolucion)}
      </p>
    </li>
  );
}
