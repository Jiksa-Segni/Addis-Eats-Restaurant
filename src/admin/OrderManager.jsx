import { useMemo, useState } from 'react';
import { ORDER_STATUSES, useOrders } from '../orders/ordersStore';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { StatusPill } from '../orders/StatusPill';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDateTime } from '../utils/formatDate';
import { DELIVERY_AREAS } from '../utils/deliveryEstimate';
import { IconEye, IconTrash } from '../ui/icons';

function areaName(areaId) {
  return DELIVERY_AREAS.find((area) => area.id === areaId)?.name ?? areaId;
}

export function OrderManager() {
  const { orders, updateStatus, deleteOrder } = useOrders();
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const filtered = useMemo(
    () => (statusFilter === 'all' ? orders : orders.filter((order) => order.status === statusFilter)),
    [orders, statusFilter],
  );

  function handleDelete() {
    if (!deleting) return;
    deleteOrder(deleting.id);
    setDeleting(null);
    if (selected?.id === deleting.id) setSelected(null);
  }

  return (
    <>
      <div className="admin-topbar">
        <div>
          <h1>Orders</h1>
          <p>Move orders through pending → preparing → delivering → delivered.</p>
        </div>
        <div className="row" style={{ gap: '0.6rem' }}>
          <label className="small muted" htmlFor="status-filter">
            Filter
          </label>
          <select
            id="status-filter"
            className="select"
            style={{ width: 'auto' }}
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">All statuses</option>
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status[0].toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="table-wrap">
        {filtered.length === 0 ? (
          <p className="admin-empty">No orders with that status.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Customer</th>
                <th scope="col">Placed</th>
                <th scope="col">Items</th>
                <th scope="col">Total</th>
                <th scope="col">Status</th>
                <th scope="col" style={{ textAlign: 'right' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id}>
                  <td>
                    <strong>{order.id}</strong>
                  </td>
                  <td>
                    <strong style={{ fontWeight: 500 }}>{order.customer.name}</strong>
                    <div className="small muted">{order.customer.phone}</div>
                  </td>
                  <td>{formatDateTime(order.createdAt)}</td>
                  <td>{order.items.reduce((sum, item) => sum + item.qty, 0)}</td>
                  <td>{formatCurrency(order.total)}</td>
                  <td>
                    <label className="sr-only" htmlFor={`status-${order.id}`}>
                      Update status for {order.id}
                    </label>
                    <select
                      id={`status-${order.id}`}
                      className="select"
                      value={order.status}
                      onChange={(event) => updateStatus(order.id, event.target.value)}
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status[0].toUpperCase() + status.slice(1)}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`View order ${order.id}`}
                        title="Order details"
                        onClick={() => setSelected(order)}
                      >
                        <IconEye width={15} height={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Delete order ${order.id}`}
                        title="Delete order"
                        onClick={() => setDeleting(order)}
                      >
                        <IconTrash width={15} height={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={`Order ${selected?.id ?? ''}`} wide>
        {selected ? (
          <div className="admin-order-detail">
            <div className="spread">
              <StatusPill status={selected.status} />
              <span className="small muted">{formatDateTime(selected.createdAt)}</span>
            </div>

            <dl>
              <dt>Customer</dt>
              <dd>{selected.customer.name}</dd>
              <dt>Phone</dt>
              <dd>{selected.customer.phone}</dd>
              <dt>Area</dt>
              <dd>{areaName(selected.area)}</dd>
              <dt>Instructions</dt>
              <dd>{selected.instructions || '—'}</dd>
            </dl>

            <ul className="detail-items">
              {selected.items.map((item) => (
                <li key={`${selected.id}-${item.id}`}>
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <span>{formatCurrency(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>

            <div className="stack" style={{ gap: '0.35rem' }}>
              <div className="summary__row">
                <span>Subtotal</span>
                <strong>{formatCurrency(selected.subtotal)}</strong>
              </div>
              <div className="summary__row">
                <span>Delivery</span>
                <strong>{selected.deliveryFee === 0 ? 'Free' : formatCurrency(selected.deliveryFee)}</strong>
              </div>
              <div className="detail-total">
                <span>Total</span>
                <strong>{formatCurrency(selected.total)}</strong>
              </div>
            </div>

            <label className="field">
              <span className="field__label">Update status</span>
              <select
                className="select"
                value={selected.status}
                onChange={(event) => {
                  updateStatus(selected.id, event.target.value);
                  setSelected({ ...selected, status: event.target.value });
                }}
              >
                {ORDER_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status[0].toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        title="Delete this order?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleting(null)}>
              Keep order
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete order
            </Button>
          </>
        }
      >
        <p className="muted small">
          Order <strong>{deleting?.id}</strong> for {deleting?.customer.name} will be removed from the
          system. This cannot be undone.
        </p>
      </Modal>
    </>
  );
}
