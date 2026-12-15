import { Link } from 'react-router-dom';
import { useCart } from './cartStore';
import { IconCart } from '../ui/icons';

/** Feature 24 — cart badge count, derived from the cart store (no extra state). */
export function CartBadge() {
  const { count } = useCart();

  return (
    <Link to="/cart" className="cart-button" aria-label={`Cart, ${count} item${count === 1 ? '' : 's'}`}>
      <IconCart width={18} height={18} />
      <span className="cart-button__label">Cart</span>
      {count > 0 ? <span className="badge-count">{count}</span> : null}
    </Link>
  );
}
