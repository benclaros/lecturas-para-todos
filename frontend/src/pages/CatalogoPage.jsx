import { useEffect } from 'react';
import BookCard from '../components/BookCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import FuenteBadge from '../components/FuenteBadge.jsx';
import GenreFilter from '../components/GenreFilter.jsx';
import LoadingState from '../components/LoadingState.jsx';
import { cargarCatalogo, setGeneroActivo } from '../store/bibliotecaSlice.js';
import { useAppDispatch, useAppSelector } from '../store/hooks.js';

export default function CatalogoPage() {
  const dispatch = useAppDispatch();
  const { generoActivo, generos, grupos, libros, catalogo } = useAppSelector((state) => state.biblioteca);

  useEffect(() => {
    dispatch(cargarCatalogo(generoActivo));
  }, [dispatch, generoActivo]);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl text-tinta-900">Catálogo por género</h1>
          <p className="mt-2 max-w-2xl text-tinta-700">
            Filtra por género literario. Cada género muestra un máximo de 10 libros, con copias prestadas,
            copias disponibles y los usuarios que tienen un ejemplar.
          </p>
        </div>
        <FuenteBadge protocolo="GraphQL" />
      </div>

      <GenreFilter
        generos={generos}
        generoActivo={generoActivo}
        onChange={(valor) => dispatch(setGeneroActivo(valor))}
      />

      {catalogo.cargando ? <LoadingState mensaje="Consultando catálogo por GraphQL..." /> : null}
      {catalogo.error ? <ErrorState mensaje={catalogo.error} /> : null}

      {!catalogo.cargando && !catalogo.error && generoActivo && libros.length === 0 ? (
        <EmptyState mensaje="No hay libros para el género seleccionado." />
      ) : null}

      {!catalogo.cargando && !catalogo.error && !generoActivo && grupos.length === 0 ? (
        <EmptyState mensaje="No hay géneros disponibles en el catálogo." />
      ) : null}

      {!catalogo.cargando && !catalogo.error && generoActivo ? (
        <div>
          <p className="mb-4 text-sm font-semibold text-tinta-700">
            Mostrando {libros.length} de un máximo de 10 libros en {generoActivo}.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {libros.map((libro) => (
              <BookCard key={libro.id} libro={libro} />
            ))}
          </div>
        </div>
      ) : null}

      {!catalogo.cargando && !catalogo.error && !generoActivo
        ? grupos.map((grupo) => (
            <div key={grupo.genero} className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-serif text-2xl text-tinta-900">{grupo.genero}</h2>
                <p className="text-sm text-tinta-700">
                  {grupo.libros.length} visibles de {grupo.totalLibros} títulos · máximo 10
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {grupo.libros.map((libro) => (
                  <BookCard key={libro.id} libro={libro} />
                ))}
              </div>
            </div>
          ))
        : null}
    </section>
  );
}
