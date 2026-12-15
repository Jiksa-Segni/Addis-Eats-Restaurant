import { formatCurrency } from '../utils/formatCurrency';
import { formatDateTime } from '../utils/formatDate';
import { Button } from '../ui/Button';
import { IconRepeat } from '../ui/icons';
import { StatusPill } from './StatusPill';

export function OrderHistoryItem({ order, onReorder }) {
  return (
    <article className="order-card">
      <header className="order-card__head">
        <div>
          <span className="order-card__id">{order.id}</span>
          <p className="order-card__date">{formatDateTime(order.createdAt)}</p>
        </div>
        <StatusPill status={order.status} />
      </header>

      <div className="order-card__body">
        <ul className="order-card__items">
          {order.items.map((item) => (
            <li key={`${order.id}-${item.id}`}>
              <span>
                {item.name} × {item.qty}
              </span>
              <span>{formatCurrency(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>

        {order.instructions ? (
          <p className="small muted">
            <strong>Note:</strong> {order.instructions}
          </p>
        ) : null}

        <div className="order-card__foot">
          <span className="order-total">{formatCurrency(order.total)}</span>
          <Button variant="secondary" size="sm" onClick={() => onReorder(order)}>
            <IconRepeat width={15} height={15} />
            Reorder
          </Button>
        </div>
      </div>
    </article>
  );
}
