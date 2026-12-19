import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import App from '../App.jsx';
import { renderConStore } from '../test/renderConStore.jsx';
import CatalogoPage from './CatalogoPage.jsx';
import HomePage from './HomePage.jsx';
import UsuarioDetallePage from './UsuarioDetallePage.jsx';
import UsuariosPage from './UsuariosPage.jsx';

const usuario = {
  id: 'u1',
  nombre: 'Camila Rojas',
  email: 'camila.rojas@correo.cl',
  telefono: '+56 9 8123 4401',
  prestamos: [
    {
      id: 'p1',
      estado: 'prestado',
      fechaPrestamo: '2026-11-20',
      fechaDevolucion: '2026-12-20',
      libro: { titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', isbn: '978-0307474728' },
    },
  ],
  prestamosActivos: [
    {
      id: 'p1',
      estado: 'prestado',
      fechaPrestamo: '2026-11-20',
      fechaDevolucion: '2026-12-20',
      libro: { titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', isbn: '978-0307474728' },
    },
  ],
};

const libro = {
  id: 'l1',
  titulo: 'Cien años de soledad',
  autor: 'Gabriel García Márquez',
  isbn: '978-0307474728',
  genero: 'Novela',
  copiasTotales: 5,
  copiasPrestadas: 2,
  copiasDisponibles: 3,
  usuariosPrestamo: [
    { id: 'u1', nombre: 'Camila Rojas', fechaPrestamo: '2026-11-20', fechaDevolucion: '2026-12-20' },
  ],
};

function mockFetchPorRuta(mapa) {
  global.fetch = jest.fn(async (url, opciones) => {
    if (url === '/graphql') {
      const cuerpo = JSON.parse(opciones.body);
      if (cuerpo.query.includes('catalogo')) {
        return {
          ok: true,
          json: async () => ({
            data: {
              generos: ['Novela', 'Poesía'],
              catalogo: [{ genero: 'Novela', totalLibros: 12, libros: [libro] }],
            },
          }),
        };
      }
      if (cuerpo.variables?.genero) {
        return {
          ok: true,
          json: async () => ({
            data: { generos: ['Novela', 'Poesía'], libros: [libro] },
          }),
        };
      }
      return {
        ok: true,
        json: async () => ({ data: { generos: ['Novela', 'Poesía'], resumen: { generos: 2 } } }),
      };
    }

    const respuesta = mapa[url];
    if (!respuesta) {
      return { ok: false, json: async () => ({}) };
    }
    return { ok: true, json: async () => respuesta };
  });
}

describe('páginas', () => {
  test('inicio carga indicadores REST y géneros GraphQL', async () => {
    mockFetchPorRuta({
      '/api/resumen': {
        usuarios: 8,
        libros: 37,
        generos: 7,
        prestamosActivos: 16,
        copiasDisponibles: 90,
      },
      '/api/health': { estado: 'ok' },
    });

    renderConStore(<HomePage />);

    expect(await screen.findByText('Consulta quién tiene cada libro y qué copias siguen disponibles.')).toBeInTheDocument();
    expect(screen.getByText('8')).toBeInTheDocument();
    expect(screen.getByText('Novela')).toBeInTheDocument();
    expect(screen.getByText('Fuente: REST')).toBeInTheDocument();
    expect(screen.getByText('Fuente: GraphQL')).toBeInTheDocument();
  });

  test('inicio muestra error si falla la carga', async () => {
    global.fetch = jest.fn(async () => ({ ok: false, json: async () => ({}) }));
    renderConStore(<HomePage />);
    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });

  test('lista usuarios y cubre el estado vacío', async () => {
    mockFetchPorRuta({ '/api/usuarios': [usuario] });
    const { unmount } = renderConStore(<UsuariosPage />);
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    unmount();

    mockFetchPorRuta({ '/api/usuarios': [] });
    renderConStore(<UsuariosPage />);
    expect(await screen.findByText('No hay usuarios registrados en el mock.')).toBeInTheDocument();
  });

  test('usuarios muestra error de REST', async () => {
    global.fetch = jest.fn(async () => ({ ok: false }));
    renderConStore(<UsuariosPage />);
    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });

  test('detalle de usuario muestra historial y el caso sin préstamos', async () => {
    mockFetchPorRuta({ '/api/usuarios/u1': usuario });
    const { unmount } = renderConStore(
      <Routes>
        <Route path="/usuarios/:id" element={<UsuarioDetallePage />} />
      </Routes>,
      { ruta: '/usuarios/u1' },
    );
    expect(await screen.findByText('Historial de préstamos')).toBeInTheDocument();
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
    unmount();

    mockFetchPorRuta({ '/api/usuarios/u2': { ...usuario, id: 'u2', prestamos: [] } });
    renderConStore(
      <Routes>
        <Route path="/usuarios/:id" element={<UsuarioDetallePage />} />
      </Routes>,
      { ruta: '/usuarios/u2' },
    );
    expect(await screen.findByText('Este usuario no registra préstamos.')).toBeInTheDocument();
  });

  test('detalle muestra error cuando el usuario no existe', async () => {
    global.fetch = jest.fn(async () => ({ ok: false }));
    renderConStore(
      <Routes>
        <Route path="/usuarios/:id" element={<UsuarioDetallePage />} />
      </Routes>,
      { ruta: '/usuarios/zzz' },
    );
    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });

  test('catálogo filtra por género y respeta el máximo visible', async () => {
    mockFetchPorRuta({});
    const user = userEvent.setup();
    renderConStore(<CatalogoPage />);

    expect(await screen.findByText('12 títulos · máximo 10', { exact: false })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Novela' }));
    expect(await screen.findByText('Mostrando 1 de un máximo de 10 libros en Novela.')).toBeInTheDocument();
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
  });

  test('catálogo muestra vacíos cuando no hay resultados', async () => {
    global.fetch = jest.fn(async (_url, opciones) => {
      const cuerpo = JSON.parse(opciones.body);
      if (cuerpo.variables?.genero) {
        return { ok: true, json: async () => ({ data: { generos: ['Ensayo'], libros: [] } }) };
      }
      return { ok: true, json: async () => ({ data: { generos: ['Ensayo'], catalogo: [] } }) };
    });

    const user = userEvent.setup();
    renderConStore(<CatalogoPage />);
    expect(await screen.findByText('No hay géneros disponibles en el catálogo.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ensayo' }));
    expect(await screen.findByText('No hay libros para el género seleccionado.')).toBeInTheDocument();
  });

  test('catálogo muestra error de GraphQL', async () => {
    global.fetch = jest.fn(async () => ({
      ok: false,
      json: async () => ({ errors: [{ message: 'GraphQL caído' }] }),
    }));
    renderConStore(<CatalogoPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent('GraphQL caído');
  });

  test('la aplicación redirige rutas desconocidas al inicio', async () => {
    mockFetchPorRuta({
      '/api/resumen': {
        usuarios: 8,
        libros: 37,
        generos: 7,
        prestamosActivos: 16,
        copiasDisponibles: 90,
      },
      '/api/health': { estado: 'ok' },
    });

    renderConStore(<App />, { ruta: '/ruta-inexistente' });

    await waitFor(() => {
      expect(screen.getByText('Biblioteca comunitaria')).toBeInTheDocument();
    });
  });
});
