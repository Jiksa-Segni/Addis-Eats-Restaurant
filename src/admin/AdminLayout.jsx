import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAdminAuth } from './useAdminAuth';
import { useOrders } from '../orders/ordersStore';
import { IconPackage, IconShield, IconTrend, IconUtensils } from '../ui/icons';

const ADMIN_NAV = [
  { to: '/admin', label: 'Dashboard', icon: IconTrend, end: true },
  { to: '/admin/menu', label: 'Menu', icon: IconUtensils },
  { to: '/admin/orders', label: 'Orders', icon: IconPackage },
];

/** Feature: nested admin layout — sidebar plus the matched child route. */
export function AdminLayout() {
  const { session, signOut } = useAdminAuth();
  const { orders } = useOrders();
  const navigate = useNavigate();
  const openOrders = orders.filter((order) => order.status !== 'delivered').length;

  function handleSignOut() {
    signOut();
    navigate('/admin/login', { replace: true });
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/admin" className="brand" aria-label="Addis Eats admin dashboard">
          <span className="brand-mark" aria-hidden="true">
            AE
          </span>
          <span>
            Addis Eats
            <small>Admin</small>
          </span>
        </Link>

        <nav className="admin-nav" aria-label="Admin navigation">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
              >
                <Icon width={16} height={16} />
                {item.label}
                {item.to === '/admin/orders' && openOrders > 0 ? (
                  <span className="badge-count" style={{ marginLeft: 'auto' }}>
                    {openOrders}
                  </span>
                ) : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar__foot">
          <span className="row" style={{ gap: '0.4rem' }}>
            <IconShield width={14} height={14} />
            Signed in as {session?.username}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ background: 'transparent', color: 'inherit', borderColor: 'rgba(255,255,255,.25)' }}
            onClick={handleSignOut}
          >
            Sign out
          </button>
          <Link to="/">View storefront</Link>
        </div>
      </aside>

      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  );
}
