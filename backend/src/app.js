import cors from 'cors';
import express from 'express';
import { graphql } from 'graphql';
import {
  LIMITE_POR_GENERO,
  buscarUsuario,
  listarCatalogoAgrupado,
  listarGeneros,
  listarLibrosPorGenero,
  listarUsuariosConPrestamos,
  obtenerLibroDetalle,
  resumenBiblioteca,
  usuarioConPrestamos,
} from './catalogo.js';
import { prestamos as prestamosData } from './data.js';
import { schema } from './graphqlSchema.js';

export function crearApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ estado: 'ok', servicio: 'lecturas-para-todos-mock', protocolos: ['REST', 'GraphQL'] });
  });

  app.get('/api/resumen', (_req, res) => {
    res.json(resumenBiblioteca());
  });

  app.get('/api/generos', (_req, res) => {
    res.json(listarGeneros());
  });

  app.get('/api/usuarios', (_req, res) => {
    res.json(listarUsuariosConPrestamos());
  });

  app.get('/api/usuarios/:id', (req, res) => {
    const usuario = buscarUsuario(req.params.id);
    if (!usuario) {
      res.status(404).json({ error: 'Usuario no encontrado' });
      return;
    }
    res.json(usuarioConPrestamos(usuario));
  });

  app.get('/api/prestamos', (req, res) => {
    const estado = req.query.estado;
    const lista = estado ? prestamosData.filter((item) => item.estado === estado) : prestamosData;
    res.json(lista);
  });

  app.get('/api/libros', (req, res) => {
    const { genero, limite } = req.query;
    res.json(listarLibrosPorGenero(genero, limite ?? LIMITE_POR_GENERO));
  });

  app.get('/api/libros/:id', (req, res) => {
    const libro = obtenerLibroDetalle(req.params.id);
    if (!libro) {
      res.status(404).json({ error: 'Libro no encontrado' });
      return;
    }
    res.json(libro);
  });

  app.get('/api/catalogo', (req, res) => {
    res.json(listarCatalogoAgrupado(req.query.limite ?? LIMITE_POR_GENERO));
  });

  app.post('/graphql', async (req, res) => {
    const { query, variables, operationName } = req.body ?? {};
    if (!query) {
      res.status(400).json({ errors: [{ message: 'La consulta GraphQL es obligatoria' }] });
      return;
    }

    const resultado = await graphql({
      schema,
      source: query,
      variableValues: variables,
      operationName,
    });

    res.status(resultado.errors ? 400 : 200).json(resultado);
  });

  app.get('/graphql', (_req, res) => {
    res.json({
      mensaje: 'Envía consultas GraphQL con POST /graphql',
      ejemplo: {
        query: '{ catalogo { genero totalLibros libros { titulo autor isbn copiasPrestadas copiasDisponibles } } }',
      },
    });
  });

  return app;
}
