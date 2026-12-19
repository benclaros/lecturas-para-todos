import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ErrorState from '../components/ErrorState.jsx';
import FuenteBadge from '../components/FuenteBadge.jsx';
import LoadingState from '../components/LoadingState.jsx';
import StatCard from '../components/StatCard.jsx';
import { useAppDispatch, useAppSelector } from '../store/hooks.js';
import { cargarInicio } from '../store/bibliotecaSlice.js';

export default function HomePage() {
  const dispatch = useAppDispatch();
  const { resumen, salud, generos, inicio } = useAppSelector((state) => state.biblioteca);

  useEffect(() => {
    dispatch(cargarInicio());
  }, [dispatch]);

  if (inicio.cargando) return <LoadingState />;
  if (inicio.error) return <ErrorState mensaje={inicio.error} />;

  return (
    <section className="space-y-8">
      <div className="rounded-3xl bg-tinta-900 px-6 py-10 text-papel shadow-libro">
        <p className="text-sm uppercase tracking-[0.2em] text-oro">Biblioteca comunitaria</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight">
          Consulta quién tiene cada libro y qué copias siguen disponibles.
        </h1>
        <p className="mt-4 max-w-2xl text-papel/80">
          El panel entra directo, sin login. Los usuarios y sus préstamos se leen por REST; el catálogo
          filtrado por género se consulta por GraphQL. El estado de la aplicación se gestiona con React Redux.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/usuarios" className="rounded-full bg-oro px-5 py-2 font-semibold text-tinta-900">
            Ver usuarios
          </Link>
          <Link to="/catalogo" className="rounded-full bg-white/10 px-5 py-2 font-semibold text-papel">
            Explorar catálogo
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <FuenteBadge protocolo="REST" />
        <FuenteBadge protocolo="GraphQL" />
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-tinta-800 shadow-libro">
          Backend mock: {salud.estado}
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard etiqueta="Usuarios" valor={resumen.usuarios} detalle="Fichas disponibles para consulta" />
        <StatCard etiqueta="Títulos" valor={resumen.libros} detalle={`${resumen.generos} géneros literarios`} />
        <StatCard
          etiqueta="Préstamos activos"
          valor={resumen.prestamosActivos}
          detalle={`${resumen.copiasDisponibles} copias disponibles`}
        />
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-libro">
        <h2 className="font-serif text-2xl text-tinta-900">Géneros disponibles</h2>
        <p className="mt-2 text-tinta-700">Listado obtenido desde GraphQL.</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {generos.map((genero) => (
            <li key={genero} className="rounded-full bg-papel px-4 py-2 text-sm font-semibold text-tinta-800">
              {genero}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
