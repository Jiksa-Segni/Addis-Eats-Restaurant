import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';

/** Feature: checkout is guarded — visitors are sent to sign in and brought back. */
export function RequireAuth({ children }) {
  const { isSignedIn } = useAuth();
  const location = useLocation();

  if (!isSignedIn) {
    return <Navigate to="/signin" state={{ from: location.pathname }} replace />;
  }
  return children;
}
