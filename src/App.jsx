import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import RedirectPage from './pages/RedirectPage';
import ProtectedRoute from './components/shared/ProtectedRoute';
import './styles/global.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota pública de redirecionamento — deve vir antes do catch-all */}
        <Route path="/r/:code" element={<RedirectPage />} />

        {/* Login — redireciona para / se já autenticado */}
        <Route path="/login" element={<LoginPage />} />

        {/* Dashboard — protegida */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
