import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme/theme';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import BlogList from './pages/BlogList';
import BlogEditor from './pages/BlogEditor';
import ServicesList from './pages/ServicesList';
import ServiceEditor from './pages/ServiceEditor';
import CareersList from './pages/CareersList';
import CareerEditor from './pages/CareerEditor';
import Users from './pages/Users';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>
                <Route path="/" element={<Dashboard />} />

                <Route path="/blog" element={<BlogList />} />
                <Route path="/blog/:id" element={<BlogEditor />} />

                <Route path="/services" element={<ServicesList />} />
                <Route path="/services/:id" element={<ServiceEditor />} />

                <Route path="/careers" element={<CareersList />} />
                <Route path="/careers/:id" element={<CareerEditor />} />

                <Route element={<ProtectedRoute minRole="ADMIN" />}>
                  <Route path="/users" element={<Users />} />
                </Route>
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
