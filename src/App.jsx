import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import { LoginPage } from './pages/LoginPage.jsx';
import { RegisterPage } from './pages/RegisterPage.jsx';
import { AppLayout } from './components/AppLayout.jsx';
import { LoansPage } from './pages/LoansPage.jsx';
import { ItemsPage } from './pages/ItemsPage.jsx';
import { ContactsPage } from './pages/ContactsPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Rutas protegidas */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/" element={<LoansPage />} />
              <Route path="/items" element={<ItemsPage />} />
              <Route path="/contacts" element={<ContactsPage />} />
            </Route>
          </Route>

          {/* Cualquier otra URL redirige a / */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
export default App
