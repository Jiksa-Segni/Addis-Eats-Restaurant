import { formatCurrency } from '../utils/formatCurrency';
import { deliveryFeeFor, estimateFor, findArea, FREE_DELIVERY_THRESHOLD } from '../utils/deliveryEstimate';
import { IconClock } from '../ui/icons';

/** Features 20 & 21 — fee and estimated arrival, derived from the chosen area. */
export function DeliveryEstimate({ areaId, itemCount = 1, subtotal = 0 }) {
  if (!areaId) {
    return (
      <div className="estimate-card" style={{ background: 'var(--surface-soft)', color: 'var(--ink-soft)', borderColor: 'var(--line)' }}>
        <IconClock width={20} height={20} />
        <div>
          <strong>Choose your area</strong>
          <span>We&apos;ll show the delivery fee and arrival time.</span>
        </div>
      </div>
    );
  }

  const area = findArea(areaId);
  const estimate = estimateFor(areaId, itemCount);
  const fee = deliveryFeeFor(areaId, subtotal);

  return (
    <div className="estimate-card">
      <IconClock width={20} height={20} />
      <div>
        <strong>
          Arriving in {estimate?.label} · {fee === 0 ? 'Free delivery' : formatCurrency(fee)}
        </strong>
        <span>
          {area.name}
          {fee === 0
            ? ` — free on orders over ${formatCurrency(FREE_DELIVERY_THRESHOLD)}`
            : ' — rider fee included in your total'}
        </span>
      </div>
    </div>
  );
}
