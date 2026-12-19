import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import FuenteBadge from '../components/FuenteBadge.jsx';
import LoadingState from '../components/LoadingState.jsx';
import LoanItem from '../components/LoanItem.jsx';
import { cargarUsuarioDetalle } from '../store/bibliotecaSlice.js';
import { useAppDispatch, useAppSelector } from '../store/hooks.js';

export default function UsuarioDetallePage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { usuarioActual, detalleUsuario } = useAppSelector((state) => state.biblioteca);

  useEffect(() => {
    dispatch(cargarUsuarioDetalle(id));
  }, [dispatch, id]);

  if (detalleUsuario.cargando) return <LoadingState mensaje="Cargando ficha del usuario..." />;
  if (detalleUsuario.error) return <ErrorState mensaje={detalleUsuario.error} />;
  if (!usuarioActual) return <EmptyState mensaje="No se encontró el usuario solicitado." />;

  return (
    <section className="space-y-6">
      <Link to="/usuarios" className="text-sm font-semibold text-tinta-700">
        ← Volver a usuarios
      </Link>
      <div className="rounded-2xl bg-white p-6 shadow-libro">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-serif text-3xl text-tinta-900">{usuarioActual.nombre}</h1>
            <p className="mt-2 text-tinta-700">
              {usuarioActual.email} · {usuarioActual.telefono}
            </p>
          </div>
          <FuenteBadge protocolo="REST" />
        </div>
      </div>

      <div>
        <h2 className="font-serif text-2xl text-tinta-900">Historial de préstamos</h2>
        {usuarioActual.prestamos.length === 0 ? (
          <div className="mt-4">
            <EmptyState mensaje="Este usuario no registra préstamos." />
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {usuarioActual.prestamos.map((prestamo) => (
              <LoanItem key={prestamo.id} prestamo={prestamo} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
