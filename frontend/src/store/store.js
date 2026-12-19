import { configureStore } from '@reduxjs/toolkit';
import bibliotecaReducer from './bibliotecaSlice.js';

export function crearStore(preloadedState) {
  return configureStore({
    reducer: {
      biblioteca: bibliotecaReducer,
    },
    preloadedState,
  });
}

export const store = crearStore();
