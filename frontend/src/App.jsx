import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import CatalogoPage from './pages/CatalogoPage.jsx';
import HomePage from './pages/HomePage.jsx';
import UsuarioDetallePage from './pages/UsuarioDetallePage.jsx';
import UsuariosPage from './pages/UsuariosPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/usuarios" element={<UsuariosPage />} />
        <Route path="/usuarios/:id" element={<UsuarioDetallePage />} />
        <Route path="/catalogo" element={<CatalogoPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
