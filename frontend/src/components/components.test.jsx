import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import BookCard from './BookCard.jsx';
import EmptyState from './EmptyState.jsx';
import ErrorState from './ErrorState.jsx';
import FuenteBadge from './FuenteBadge.jsx';
import GenreFilter from './GenreFilter.jsx';
import Layout from './Layout.jsx';
import LoadingState from './LoadingState.jsx';
import LoanItem from './LoanItem.jsx';
import Navbar from './Navbar.jsx';
import StatCard from './StatCard.jsx';
import UserCard from './UserCard.jsx';

const prestamo = {
  id: 'p1',
  estado: 'prestado',
  fechaPrestamo: '2026-11-20',
  fechaDevolucion: '2026-12-20',
  libro: { titulo: 'Dune', autor: 'Frank Herbert', isbn: '978-0441172719' },
};

const libro = {
  id: 'l13',
  titulo: 'Dune',
  autor: 'Frank Herbert',
  isbn: '978-0441172719',
  genero: 'Ciencia ficción',
  copiasDisponibles: 3,
  copiasPrestadas: 1,
  usuariosPrestamo: [
    {
      id: 'u1',
      nombre: 'Camila Rojas',
      fechaPrestamo: '2026-12-01',
      fechaDevolucion: '2026-12-22',
    },
  ],
};

describe('componentes de interfaz', () => {
  test('muestra estados de carga, error y vacío', () => {
    const { rerender } = render(<LoadingState />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando información');
    rerender(<ErrorState mensaje="Fallo de red" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Fallo de red');
    rerender(<EmptyState mensaje="Sin datos" />);
    expect(screen.getByText('Sin datos')).toBeInTheDocument();
  });

  test('distingue las fuentes REST y GraphQL', () => {
    const { rerender } = render(<FuenteBadge protocolo="REST" />);
    expect(screen.getByText('Fuente: REST')).toBeInTheDocument();
    rerender(<FuenteBadge protocolo="GraphQL" />);
    expect(screen.getByText('Fuente: GraphQL')).toBeInTheDocument();
  });

  test('renderiza indicador y préstamo', () => {
    render(
      <>
        <StatCard etiqueta="Usuarios" valor={8} detalle="Fichas" />
        <StatCard etiqueta="Títulos" valor={12} />
        <LoanItem prestamo={prestamo} />
        <LoanItem prestamo={{ ...prestamo, id: 'p2', estado: 'devuelto' }} />
      </>,
    );
    expect(screen.getByText('8')).toBeInTheDocument();
    expect(screen.getByText('Fichas')).toBeInTheDocument();
    expect(screen.getByText('En préstamo')).toBeInTheDocument();
    expect(screen.getByText('Devuelto')).toBeInTheDocument();
  });

  test('muestra ficha de usuario con y sin préstamos activos', () => {
    const { rerender } = render(
      <MemoryRouter>
        <UserCard
          usuario={{
            id: 'u1',
            nombre: 'Camila Rojas',
            email: 'camila@correo.cl',
            telefono: '123',
            prestamosActivos: [prestamo],
          }}
        />
      </MemoryRouter>,
    );
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('Dune')).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <UserCard
          usuario={{
            id: 'u9',
            nombre: 'Sin préstamos',
            email: 'sin@correo.cl',
            telefono: '000',
            prestamosActivos: [],
          }}
        />
      </MemoryRouter>,
    );
    expect(screen.getByText(/no tiene copias prestadas/)).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <UserCard
          usuario={{
            id: 'u8',
            nombre: 'Sin arreglo',
            email: 'x@correo.cl',
            telefono: '111',
          }}
        />
      </MemoryRouter>,
    );
    expect(screen.getByText('Libros en préstamo: 0')).toBeInTheDocument();
  });

  test('filtra géneros y muestra detalle de libro con o sin lectores', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    const { rerender } = render(
      <GenreFilter generos={['Novela', 'Poesía']} generoActivo="" onChange={onChange} />,
    );
    await user.click(screen.getByRole('button', { name: 'Novela' }));
    expect(onChange).toHaveBeenCalledWith('Novela');
    await user.click(screen.getByRole('button', { name: 'Todos los géneros' }));
    expect(onChange).toHaveBeenCalledWith('');

    rerender(<BookCard libro={libro} />);
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    rerender(<BookCard libro={{ ...libro, usuariosPrestamo: [] }} />);
    expect(screen.getByText('Nadie tiene este libro en préstamo.')).toBeInTheDocument();
  });

  test('navega desde la barra principal', () => {
    render(
      <MemoryRouter>
        <Navbar />
        <Layout />
      </MemoryRouter>,
    );
    expect(screen.getAllByText('Lecturas para Todos').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: 'Catálogo por género' }).length).toBeGreaterThan(0);
  });
});
