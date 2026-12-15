import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAdminAuth } from './useAdminAuth';
import { Button } from '../ui/Button';
import { IconArrowLeft, IconLock } from '../ui/icons';

export function AdminLogin() {
  const { isAdmin, signIn } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from ?? '/admin';

  const [values, setValues] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAdmin) return <Navigate to={redirectTo} replace />;

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    const result = signIn(values.username, values.password);
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate(redirectTo, { replace: true });
  }

  return (
    <div className="admin-login-shell">
      <div className="admin-login-card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span className="brand" style={{ fontSize: '1.05rem' }}>
            <span className="brand-mark" aria-hidden="true">
              AE
            </span>
            <span>
              Addis Eats
              <small>Admin</small>
            </span>
          </span>
          <span className="tag tag--berbere">
            <IconLock width={12} height={12} />
            Staff
          </span>
        </div>

        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }}>Sign in to the kitchen</h1>
          <p className="small muted">Manage the menu and every order from here.</p>
        </div>

        <form className="stack" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label className="field__label" htmlFor="admin-username">
              Username
            </label>
            <input
              id="admin-username"
              className="input"
              autoComplete="username"
              value={values.username}
              onChange={(event) => {
                setValues((current) => ({ ...current, username: event.target.value }));
                setError('');
              }}
              aria-invalid={Boolean(error)}
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="admin-password">
              Password
            </label>
            <input
              id="admin-password"
              className="input"
              type="password"
              autoComplete="current-password"
              value={values.password}
              onChange={(event) => {
                setValues((current) => ({ ...current, password: event.target.value }));
                setError('');
              }}
              aria-invalid={Boolean(error)}
            />
          </div>

          {error ? (
            <p className="field__error" role="alert">
              {error}
            </p>
          ) : null}

          <Button type="submit" size="lg" className="btn-block" loading={submitting}>
            Sign in
          </Button>
        </form>

        <Link
          to="/"
          className="btn btn-ghost btn-sm"
          style={{ alignSelf: 'center', color: '#6a5d51' }}
        >
          <IconArrowLeft width={15} height={15} />
          Back to the restaurant
        </Link>
      </div>
    </div>
  );
}
