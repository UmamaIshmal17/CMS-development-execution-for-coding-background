import { Navigate, Outlet } from 'react-router-dom';
import { CircularProgress, Box } from '@mui/material';
import { useAuth } from '../context/AuthContext';

// Guards a route tree; optionally requires a minimum role (ADMIN > EDITOR > AUTHOR > VIEWER)
export default function ProtectedRoute({ minRole }) {
  const { user, loading, hasRole } = useAuth();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (minRole && !hasRole(minRole)) return <Navigate to="/" replace />;

  return <Outlet />;
}
