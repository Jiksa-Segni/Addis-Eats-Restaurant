import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { validateSignIn } from '../checkout/validate';
import { Field } from '../checkout/Field';
import { Button } from '../ui/Button';
import { IconArrowRight, IconCheck } from '../ui/icons';

/** Customer sign-in screen. Checkout is guarded behind this. */
export function SignIn() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from ?? '/checkout';

  const [values, setValues] = useState({ name: user?.name ?? '', phone: user?.phone ?? '' });
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();
    const found = validateSignIn(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    signIn(values);
    navigate(redirectTo, { replace: true });
  }

  return (
    <div className="container auth-shell">
      <div className="auth-card">
        <span className="eyebrow">Welcome back</span>
        <h1>Sign in to order</h1>
        <p className="muted small">
          We keep it simple — your name and a phone number the rider can reach. No password to forget.
        </p>

        {user ? (
          <div className="stack">
            <div className="estimate-card">
              <IconCheck width={20} height={20} />
              <div>
                <strong>Signed in as {user.name}</strong>
                <span>{user.phone}</span>
              </div>
            </div>
            <Button onClick={() => navigate(redirectTo)} size="lg" className="btn-block">
              Continue to checkout
              <IconArrowRight width={16} height={16} />
            </Button>
          </div>
        ) : (
          <form className="stack" onSubmit={handleSubmit} noValidate>
            <Field id="signin-name" label="Full name" error={errors.name}>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  autoComplete="name"
                  value={values.name}
                  onChange={(event) => {
                    setValues((current) => ({ ...current, name: event.target.value }));
                    setErrors((current) => ({ ...current, name: undefined }));
                  }}
                  aria-invalid={props.invalid}
                  aria-describedby={props.describedBy}
                  placeholder="Selamawit Tadesse"
                />
              )}
            </Field>

            <Field id="signin-phone" label="Phone number" error={errors.phone}>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(event) => {
                    setValues((current) => ({ ...current, phone: event.target.value }));
                    setErrors((current) => ({ ...current, phone: undefined }));
                  }}
                  aria-invalid={props.invalid}
                  aria-describedby={props.describedBy}
                  placeholder="0911 234 567"
                />
              )}
            </Field>

            <Button type="submit" size="lg" className="btn-block">
              Sign in and continue
              <IconArrowRight width={16} height={16} />
            </Button>
          </form>
        )}

        <p className="auth-note">
          Your order history is matched by phone number, so use the same number next time to see your
          past orders. This demo keeps your session on this device only.
        </p>

        <Link to="/menu" className="btn btn-ghost btn-sm" style={{ alignSelf: 'center' }}>
          Keep browsing the menu
        </Link>
      </div>
    </div>
  );
}
