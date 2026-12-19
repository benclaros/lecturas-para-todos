import {
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
} from 'graphql';
import {
  LIMITE_POR_GENERO,
  listarCatalogoAgrupado,
  listarGeneros,
  listarLibrosPorGenero,
  listarUsuariosConPrestamos,
  obtenerLibroDetalle,
  resumenBiblioteca,
  usuarioConPrestamos,
  buscarUsuario,
} from './catalogo.js';

const UsuarioPrestamoType = new GraphQLObjectType({
  name: 'UsuarioPrestamo',
  fields: {
    id: { type: GraphQLID },
    nombre: { type: GraphQLString },
    email: { type: GraphQLString },
    fechaPrestamo: { type: GraphQLString },
    fechaDevolucion: { type: GraphQLString },
  },
});

const LibroResumenType = new GraphQLObjectType({
  name: 'LibroResumen',
  fields: {
    id: { type: GraphQLID },
    titulo: { type: GraphQLString },
    autor: { type: GraphQLString },
    isbn: { type: GraphQLString },
    genero: { type: GraphQLString },
  },
});

const UsuarioCortoType = new GraphQLObjectType({
  name: 'UsuarioCorto',
  fields: {
    id: { type: GraphQLID },
    nombre: { type: GraphQLString },
    email: { type: GraphQLString },
    telefono: { type: GraphQLString },
  },
});

const PrestamoType = new GraphQLObjectType({
  name: 'Prestamo',
  fields: {
    id: { type: GraphQLID },
    fechaPrestamo: { type: GraphQLString },
    fechaDevolucion: { type: GraphQLString },
    estado: { type: GraphQLString },
    libro: { type: LibroResumenType },
    usuario: { type: UsuarioCortoType },
  },
});

const UsuarioType = new GraphQLObjectType({
  name: 'Usuario',
  fields: {
    id: { type: GraphQLID },
    nombre: { type: GraphQLString },
    email: { type: GraphQLString },
    telefono: { type: GraphQLString },
    prestamos: { type: new GraphQLList(PrestamoType) },
    prestamosActivos: { type: new GraphQLList(PrestamoType) },
  },
});

const LibroType = new GraphQLObjectType({
  name: 'Libro',
  fields: {
    id: { type: GraphQLID },
    titulo: { type: GraphQLString },
    autor: { type: GraphQLString },
    isbn: { type: GraphQLString },
    genero: { type: GraphQLString },
    copiasTotales: { type: GraphQLInt },
    copiasPrestadas: { type: GraphQLInt },
    copiasDisponibles: { type: GraphQLInt },
    usuariosPrestamo: { type: new GraphQLList(UsuarioPrestamoType) },
  },
});

const CatalogoGeneroType = new GraphQLObjectType({
  name: 'CatalogoGenero',
  fields: {
    genero: { type: GraphQLString },
    totalLibros: { type: GraphQLInt },
    libros: { type: new GraphQLList(LibroType) },
  },
});

const ResumenType = new GraphQLObjectType({
  name: 'Resumen',
  fields: {
    usuarios: { type: GraphQLInt },
    libros: { type: GraphQLInt },
    generos: { type: GraphQLInt },
    prestamosActivos: { type: GraphQLInt },
    copiasTotales: { type: GraphQLInt },
    copiasDisponibles: { type: GraphQLInt },
  },
});

export const schema = new GraphQLSchema({
  query: new GraphQLObjectType({
    name: 'Query',
    fields: {
      resumen: {
        type: ResumenType,
        resolve: () => resumenBiblioteca(),
      },
      generos: {
        type: new GraphQLList(GraphQLString),
        resolve: () => listarGeneros(),
      },
      usuarios: {
        type: new GraphQLList(UsuarioType),
        resolve: () => listarUsuariosConPrestamos(),
      },
      usuario: {
        type: UsuarioType,
        args: { id: { type: new GraphQLNonNull(GraphQLID) } },
        resolve: (_, { id }) => {
          const usuario = buscarUsuario(id);
          return usuario ? usuarioConPrestamos(usuario) : null;
        },
      },
      libros: {
        type: new GraphQLList(LibroType),
        args: {
          genero: { type: GraphQLString },
          limite: { type: GraphQLInt },
        },
        resolve: (_, { genero, limite }) => listarLibrosPorGenero(genero, limite ?? LIMITE_POR_GENERO),
      },
      libro: {
        type: LibroType,
        args: { id: { type: new GraphQLNonNull(GraphQLID) } },
        resolve: (_, { id }) => obtenerLibroDetalle(id),
      },
      catalogo: {
        type: new GraphQLList(CatalogoGeneroType),
        args: { limite: { type: GraphQLInt } },
        resolve: (_, { limite }) => listarCatalogoAgrupado(limite ?? LIMITE_POR_GENERO),
      },
    },
  }),
});
