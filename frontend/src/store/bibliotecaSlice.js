import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { consultarGraphql, obtenerCatalogoGraphql } from '../api/graphql.js';
import {
  obtenerResumenRest,
  obtenerSaludRest,
  obtenerUsuarioRest,
  obtenerUsuariosRest,
} from '../api/rest.js';

const estadoCarga = () => ({ cargando: false, error: '' });

const initialState = {
  resumen: null,
  salud: null,
  generos: [],
  usuarios: [],
  usuarioActual: null,
  grupos: [],
  libros: [],
  generoActivo: '',
  inicio: { cargando: true, error: '' },
  listaUsuarios: { cargando: true, error: '' },
  detalleUsuario: { cargando: true, error: '' },
  catalogo: { cargando: true, error: '' },
};

export const cargarInicio = createAsyncThunk('biblioteca/cargarInicio', async () => {
  const [resumen, salud, datosGraphql] = await Promise.all([
    obtenerResumenRest(),
    obtenerSaludRest(),
    consultarGraphql('{ generos resumen { generos } }'),
  ]);

  return {
    resumen,
    salud,
    generos: datosGraphql.generos ?? [],
  };
});

export const cargarUsuarios = createAsyncThunk('biblioteca/cargarUsuarios', async () => obtenerUsuariosRest());

export const cargarUsuarioDetalle = createAsyncThunk('biblioteca/cargarUsuarioDetalle', async (id) =>
  obtenerUsuarioRest(id),
);

export const cargarCatalogo = createAsyncThunk('biblioteca/cargarCatalogo', async (genero = '') => {
  const datos = await obtenerCatalogoGraphql(genero);
  return { genero, datos };
});

const bibliotecaSlice = createSlice({
  name: 'biblioteca',
  initialState,
  reducers: {
    setGeneroActivo(state, action) {
      state.generoActivo = action.payload;
      state.libros = [];
      state.grupos = [];
      state.catalogo.cargando = true;
      state.catalogo.error = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarInicio.pending, (state) => {
        state.inicio.cargando = true;
        state.inicio.error = '';
      })
      .addCase(cargarInicio.fulfilled, (state, action) => {
        state.inicio.cargando = false;
        state.resumen = action.payload.resumen;
        state.salud = action.payload.salud;
        state.generos = action.payload.generos;
      })
      .addCase(cargarInicio.rejected, (state, action) => {
        state.inicio.cargando = false;
        state.inicio.error = action.error.message;
      })
      .addCase(cargarUsuarios.pending, (state) => {
        state.listaUsuarios.cargando = true;
        state.listaUsuarios.error = '';
      })
      .addCase(cargarUsuarios.fulfilled, (state, action) => {
        state.listaUsuarios.cargando = false;
        state.usuarios = action.payload;
      })
      .addCase(cargarUsuarios.rejected, (state, action) => {
        state.listaUsuarios.cargando = false;
        state.listaUsuarios.error = action.error.message;
      })
      .addCase(cargarUsuarioDetalle.pending, (state) => {
        state.detalleUsuario.cargando = true;
        state.detalleUsuario.error = '';
        state.usuarioActual = null;
      })
      .addCase(cargarUsuarioDetalle.fulfilled, (state, action) => {
        state.detalleUsuario.cargando = false;
        state.usuarioActual = action.payload;
      })
      .addCase(cargarUsuarioDetalle.rejected, (state, action) => {
        state.detalleUsuario.cargando = false;
        state.detalleUsuario.error = action.error.message;
      })
      .addCase(cargarCatalogo.pending, (state) => {
        state.catalogo.cargando = true;
        state.catalogo.error = '';
      })
      .addCase(cargarCatalogo.fulfilled, (state, action) => {
        const { genero, datos } = action.payload;
        state.catalogo.cargando = false;
        state.generos = datos.generos ?? state.generos;
        if (genero) {
          state.libros = datos.libros ?? [];
          state.grupos = [];
        } else {
          state.grupos = datos.catalogo ?? [];
          state.libros = [];
        }
      })
      .addCase(cargarCatalogo.rejected, (state, action) => {
        state.catalogo.cargando = false;
        state.catalogo.error = action.error.message;
      });
  },
});

export const { setGeneroActivo } = bibliotecaSlice.actions;
export default bibliotecaSlice.reducer;
