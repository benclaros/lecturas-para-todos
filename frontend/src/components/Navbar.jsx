import { NavLink } from 'react-router-dom';

const enlaces = [
  { to: '/', label: 'Inicio' },
  { to: '/usuarios', label: 'Usuarios y préstamos' },
  { to: '/catalogo', label: 'Catálogo por género' },
];

export default function Navbar() {
  return (
    <header className="border-b border-tinta-100 bg-tinta-900 text-papel">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-oro font-serif text-xl text-tinta-900">
            L
          </span>
          <div>
            <p className="font-serif text-xl">Lecturas para Todos</p>
            <p className="text-sm text-papel/70">Consulta de préstamos y disponibilidad</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-2" aria-label="Principal">
          {enlaces.map((enlace) => (
            <NavLink
              key={enlace.to}
              to={enlace.to}
              end={enlace.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold ${
                  isActive ? 'bg-oro text-tinta-900' : 'bg-white/10 text-papel hover:bg-white/20'
                }`
              }
            >
              {enlace.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
