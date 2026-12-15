import { Link } from 'react-router-dom';
import { useCart } from '../cart/cartStore';
import { formatCurrency } from '../utils/formatCurrency';
import { FREE_DELIVERY_THRESHOLD } from '../utils/deliveryEstimate';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';
import { IconArrowLeft, IconCart, IconMinus, IconPlus, IconTrash } from '../ui/icons';

export function Cart() {
  const { lines, count, subtotal, increment, decrement, removeLine } = useCart();
  const toFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  if (lines.length === 0) {
    return (
      <div className="container page">
        <div className="page-head">
          <div>
            <span className="eyebrow">Your order</span>
            <h1 style={{ marginTop: '0.55rem' }}>Cart</h1>
          </div>
        </div>
        <EmptyState
          icon={<IconCart width={24} height={24} />}
          title="Your cart is empty"
          message="Nothing in here yet. Start with the doro wat — or browse everything the kitchen is cooking today."
          action={
            <Link to="/menu" className="btn btn-primary">
              Browse the menu
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container page">
      <div className="page-head">
        <div>
          <span className="eyebrow">Your order</span>
          <h1 style={{ marginTop: '0.55rem' }}>Cart</h1>
          <p>
            {count} item{count > 1 ? 's' : ''} · prices in Ethiopian Birr. Your cart is saved on this
            device.
          </p>
        </div>
        <Link to="/menu" className="btn btn-ghost">
          <IconArrowLeft width={16} height={16} />
          Keep browsing
        </Link>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {lines.map((line) => (
            <div className="cart-line" key={line.id}>
              <div className="cart-line__media">
                <img src={line.image} alt={line.name} />
              </div>

              <div className="cart-line__info">
                <Link to={`/menu/${line.id}`} className="cart-line__name">
                  {line.name}
                </Link>
                <span className="cart-line__meta">{formatCurrency(line.price)} each</span>

                <div className="cart-line__actions">
                  <div className="qty-stepper qty-stepper--sm">
                    <button
                      type="button"
                      onClick={() => decrement(line.id)}
                      aria-label={`Decrease quantity of ${line.name}`}
                    >
                      <IconMinus width={13} height={13} />
                    </button>
                    <span className="qty-value" aria-live="polite">
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => increment(line.id)}
                      aria-label={`Increase quantity of ${line.name}`}
                    >
                      <IconPlus width={13} height={13} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => removeLine(line.id)}
                    aria-label={`Remove ${line.name} from cart`}
                  >
                    <IconTrash width={14} height={14} />
                    Remove
                  </button>
                </div>
              </div>

              <span className="cart-line__total">{formatCurrency(line.price * line.qty)}</span>
            </div>
          ))}
        </div>

        <aside className="summary" aria-label="Order summary">
          <h2>Summary</h2>
          <div className="summary__row">
            <span>Subtotal</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>
          <div className="summary__row">
            <span>Delivery</span>
            <strong>Calculated at checkout</strong>
          </div>
          <div className="summary__row summary__row--total">
            <span>Total</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>

          {toFreeDelivery > 0 ? (
            <p className="summary__note">
              Add {formatCurrency(toFreeDelivery)} more for free delivery.
            </p>
          ) : (
            <p className="summary__note">Your order qualifies for free delivery.</p>
          )}

          <Link to="/checkout" className="btn btn-primary btn-block btn-lg">
            Continue to checkout
          </Link>
          <p className="summary__note">
            You&apos;ll confirm your name, phone and delivery area on the next step.
          </p>
        </aside>
      </div>
    </div>
  );
}
