import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { crearStore } from '../store/store.js';

export function renderConStore(ui, { ruta = '/', store = crearStore() } = {}) {
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[ruta]}>{ui}</MemoryRouter>
      </Provider>,
    ),
  };
}
