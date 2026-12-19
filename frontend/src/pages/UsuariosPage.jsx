import { useEffect } from 'react';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import FuenteBadge from '../components/FuenteBadge.jsx';
import LoadingState from '../components/LoadingState.jsx';
import UserCard from '../components/UserCard.jsx';
import { cargarUsuarios } from '../store/bibliotecaSlice.js';
import { useAppDispatch, useAppSelector } from '../store/hooks.js';

export default function UsuariosPage() {
  const dispatch = useAppDispatch();
  const { usuarios, listaUsuarios } = useAppSelector((state) => state.biblioteca);

  useEffect(() => {
    dispatch(cargarUsuarios());
  }, [dispatch]);

  if (listaUsuarios.cargando) return <LoadingState mensaje="Cargando usuarios y préstamos..." />;
  if (listaUsuarios.error) return <ErrorState mensaje={listaUsuarios.error} />;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl text-tinta-900">Usuarios y libros prestados</h1>
          <p className="mt-2 max-w-2xl text-tinta-700">
            Cada ficha muestra el nombre del usuario, el título, autor e ISBN del libro, y las fechas de
            préstamo y devolución.
          </p>
        </div>
        <FuenteBadge protocolo="REST" />
      </div>

      {usuarios.length === 0 ? (
        <EmptyState mensaje="No hay usuarios registrados en el mock." />
      ) : (
        <div className="grid gap-5">
          {usuarios.map((usuario) => (
            <UserCard key={usuario.id} usuario={usuario} />
          ))}
        </div>
      )}
    </section>
  );
}
