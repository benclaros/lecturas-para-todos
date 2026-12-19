export default function GenreFilter({ generos, generoActivo, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por género">
      <button
        type="button"
        onClick={() => onChange('')}
        className={`rounded-full px-4 py-2 text-sm font-semibold ${
          generoActivo === '' ? 'bg-tinta-800 text-papel' : 'bg-white text-tinta-800 shadow-libro'
        }`}
      >
        Todos los géneros
      </button>
      {generos.map((genero) => (
        <button
          key={genero}
          type="button"
          onClick={() => onChange(genero)}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            generoActivo === genero ? 'bg-tinta-800 text-papel' : 'bg-white text-tinta-800 shadow-libro'
          }`}
        >
          {genero}
        </button>
      ))}
    </div>
  );
}
