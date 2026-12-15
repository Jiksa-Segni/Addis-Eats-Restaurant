import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './auth/AuthProvider';
import { CartBadge } from './cart/CartBadge';
import { ThemeToggle } from './theme/ThemeToggle';
import { IconMapPin, IconPhone, IconUser } from './ui/icons';

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/favorites', label: 'Favorites' },
  { to: '/orders', label: 'Orders' },
];

export function Layout() {
  const { user, isSignedIn, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [location.pathname]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand" aria-label="Addis Eats home">
            <span className="brand-mark" aria-hidden="true">
              AE
            </span>
            <span>
              Addis Eats
              <small>Addis Ababa</small>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Main navigation">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            {isSignedIn ? (
              <button
                type="button"
                className="icon-btn"
                onClick={signOut}
                aria-label={`Sign out ${user.name}`}
                title="Sign out"
              >
                <IconUser />
              </button>
            ) : (
              <Link to="/signin" className="btn btn-secondary btn-sm">
                Sign in
              </Link>
            )}
            <CartBadge />
            <button
              type="button"
              className="icon-btn menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
              </svg>
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav"
          className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Mobile navigation"
        >
          <div className="container">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink to={isSignedIn ? '/orders' : '/signin'}>{isSignedIn ? 'Your account' : 'Sign in'}</NavLink>
          </div>
        </nav>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__grid">
            <div>
              <Link to="/" className="brand" style={{ marginBottom: '0.85rem' }}>
                <span className="brand-mark" aria-hidden="true">
                  AE
                </span>
                <span>
                  Addis Eats
                  <small>Addis Ababa</small>
                </span>
              </Link>
              <p style={{ maxWidth: '34ch' }}>
                A small kitchen with a long menu — Ethiopian classics, stone-baked pizza and a
                proper burger, delivered across the city.
              </p>
            </div>

            <div>
              <h4>Order</h4>
              <ul>
                <li>
                  <Link to="/menu">Full menu</Link>
                </li>
                <li>
                  <Link to="/menu?category=ethiopian">Ethiopian</Link>
                </li>
                <li>
                  <Link to="/favorites">Favorites</Link>
                </li>
                <li>
                  <Link to="/orders">Order history</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4>Find us</h4>
              <ul>
                <li className="row" style={{ gap: '0.45rem' }}>
                  <IconMapPin width={15} height={15} />
                   Bole Road, Addis Ababa
                </li>
                <li className="row" style={{ gap: '0.45rem' }}>
                  <IconPhone width={15} height={15} />
                   +251 11 555 0123
                </li>
                <li>Open daily, 9:00 – 22:30</li>
                <li>
                  <Link to="/admin/login">Staff &amp; admin</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="site-footer__bottom">
            <span>© {new Date().getFullYear()} Addis Eats. A student project for IBT College.</span>
            <span>Prices in Ethiopian Birr (ETB).</span>
          </div>
        </div>
      </footer>
    </>
  );
}
