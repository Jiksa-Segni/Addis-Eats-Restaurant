import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ORDER_STATUSES, useOrders } from '../orders/ordersStore';
import { useAdminAuth } from './useAdminAuth';
import { formatCurrency, formatNumber } from '../utils/formatCurrency';
import { formatDateTime } from '../utils/formatDate';
import { StatusPill } from '../orders/StatusPill';
import { EmptyState } from '../ui/EmptyState';
import { IconArrowRight } from '../ui/icons';

export function Dashboard() {
  const { orders } = useOrders();
  const { session } = useAdminAuth();

  const metrics = useMemo(() => {
    const revenue = orders.reduce((sum, order) => sum + order.total, 0);
    const count = orders.length;
    const average = count ? revenue / count : 0;
    const open = orders.filter((order) => order.status !== 'delivered').length;
    return { revenue, count, average, open };
  }, [orders]);

  const topDishes = useMemo(() => {
    const totals = new Map();
    orders.forEach((order) =>
      order.items.forEach((item) => {
        const current = totals.get(item.id) ?? { name: item.name, qty: 0, revenue: 0 };
        current.qty += item.qty;
        current.revenue += item.price * item.qty;
        totals.set(item.id, current);
      }),
    );
    return [...totals.values()].sort((a, b) => b.qty - a.qty).slice(0, 5);
  }, [orders]);

  const statusCounts = useMemo(
    () =>
      ORDER_STATUSES.map((status) => ({
        status,
        count: orders.filter((order) => order.status === status).length,
      })),
    [orders],
  );

  const maxDishQty = Math.max(1, ...topDishes.map((dish) => dish.qty));
  const maxStatus = Math.max(1, ...statusCounts.map((entry) => entry.count));

  const today = new Date().toISOString().slice(0, 10);
  const todaysOrders = orders.filter((order) => order.createdAt.slice(0, 10) === today).length;

  return (
    <>
      <div className="admin-topbar">
        <div>
          <h1>Dashboard</h1>
          <p>
            Good to see you, {session?.username}. {todaysOrders} order
            {todaysOrders === 1 ? '' : 's'} placed today.
          </p>
        </div>
        <div className="admin-user">
          <span className="avatar" aria-hidden="true">
            {session?.username?.slice(0, 2).toUpperCase()}
          </span>
          <div>
            <strong style={{ display: 'block', fontSize: '0.9rem' }}>{session?.username}</strong>
            <span className="small muted">Kitchen manager</span>
          </div>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-card__label">Revenue</span>
          <div className="stat-card__value">{formatCurrency(metrics.revenue)}</div>
          <span className="stat-card__note">All orders, including delivery</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__label">Orders</span>
          <div className="stat-card__value">{formatNumber(metrics.count)}</div>
          <span className="stat-card__note">{metrics.open} still open</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__label">Average order</span>
          <div className="stat-card__value">{formatCurrency(metrics.average)}</div>
          <span className="stat-card__note">Revenue ÷ orders</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__label">In the kitchen</span>
          <div className="stat-card__value">
            {formatNumber(orders.filter((order) => ['pending', 'preparing'].includes(order.status)).length)}
          </div>
          <span className="stat-card__note">Pending or preparing</span>
        </div>
      </div>

      <div className="dash-grid">
        <section className="panel" aria-labelledby="top-dishes">
          <div className="panel__head">
            <h2 id="top-dishes">Top selling dishes</h2>
            <span>By quantity</span>
          </div>

          {topDishes.length === 0 ? (
            <p className="admin-empty">No sales yet.</p>
          ) : (
            <div className="bar-list">
              {topDishes.map((dish) => (
                <div className="bar-list__item" key={dish.name}>
                  <div className="bar-list__top">
                    <span>{dish.name}</span>
                    <strong>
                      {dish.qty} sold · {formatCurrency(dish.revenue)}
                    </strong>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${Math.round((dish.qty / maxDishQty) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="panel" aria-labelledby="status-mix">
          <div className="panel__head">
            <h2 id="status-mix">Order status</h2>
            <span>{metrics.count} total</span>
          </div>

          <div className="bar-list">
            {statusCounts.map((entry) => (
              <div className="bar-list__item" key={entry.status}>
                <div className="bar-list__top">
                  <span style={{ textTransform: 'capitalize' }}>{entry.status}</span>
                  <strong>{entry.count}</strong>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill bar-fill--olive"
                    style={{ width: `${Math.round((entry.count / maxStatus) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="panel" style={{ marginTop: '1.25rem' }} aria-labelledby="recent-orders">
        <div className="panel__head">
          <h2 id="recent-orders">Recent orders</h2>
          <Link to="/admin/orders" className="btn btn-ghost btn-sm">
            Manage all
            <IconArrowRight width={14} height={14} />
          </Link>
        </div>

        {orders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            message="As soon as a customer checks out, the order will show up here."
          />
        ) : (
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Area</th>
                  <th scope="col">Placed</th>
                  <th scope="col">Total</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer.name}</td>
                    <td style={{ textTransform: 'capitalize' }}>{order.area.replace('-', ' ')}</td>
                    <td>{formatDateTime(order.createdAt)}</td>
                    <td>{formatCurrency(order.total)}</td>
                    <td>
                      <StatusPill status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
