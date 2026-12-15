import { Navigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from './useAdminAuth';

/** Guards the whole /admin route group. */
export function RequireAdmin({ children }) {
  const { isAdmin } = useAdminAuth();
  const location = useLocation();

  if (!isAdmin) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }
  return children;
}
