import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { useCart } from '../cart/cartStore';
import { useOrders } from '../orders/ordersStore';
import { fetchDishes } from '../api/dishes';
import { validateCheckout } from './validate';
import { Field } from './Field';
import { DeliveryEstimate } from './DeliveryEstimate';
import { formatCurrency } from '../utils/formatCurrency';
import { DELIVERY_AREAS, deliveryFeeFor, estimateFor } from '../utils/deliveryEstimate';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';
import { IconCheck, IconCart, IconMapPin } from '../ui/icons';

export function Checkout() {
  const { user } = useAuth();
  const { lines, count, subtotal, clear } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: user?.name ?? '',
    phone: user?.phone ?? '',
    area: '',
    instructions: '',
  });
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(null);
  const [availabilityError, setAvailabilityError] = useState('');
  const formRef = useRef(null);

  const deliveryFee = values.area ? deliveryFeeFor(values.area, subtotal) : 0;
  const total = subtotal + deliveryFee;
  const estimate = estimateFor(values.area, count);

  function update(field) {
    return (event) => {
      const { value } = event.target;
      setValues((current) => ({ ...current, [field]: value }));
      if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setAvailabilityError('');
    const found = validateCheckout(values);
    setErrors(found);

    const firstError = Object.keys(found)[0];
    if (firstError) {
      formRef.current?.querySelector(`#checkout-${firstError}`)?.focus();
      return;
    }

    let dishes;
    try {
      dishes = await fetchDishes();
    } catch {
      setAvailabilityError('We could not confirm dish availability. Please try again.');
      return;
    }
    const unavailable = lines.filter(
      (line) => !dishes.some((dish) => dish.id === line.id && dish.available !== false),
    );
    if (unavailable.length > 0) {
      setAvailabilityError(
        `${unavailable.map((line) => line.name).join(', ')} ${unavailable.length === 1 ? 'is' : 'are'} no longer available. Remove ${unavailable.length === 1 ? 'it' : 'them'} from your cart to continue.`,
      );
      return;
    }

    const order = addOrder({
      customer: { name: values.name.trim(), phone: values.phone.trim() },
      area: values.area,
      items: lines.map(({ id, name, price, image, qty }) => ({ id, name, price, image, qty })),
      instructions: values.instructions.trim(),
    });

    clear();
    setPlaced(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (placed) {
    return (
      <div className="container page">
        <div className="confirmation">
          <span className="confirmation__icon">
            <IconCheck width={30} height={30} />
          </span>
          <span className="eyebrow">Order received</span>
          <h1>Thank you, {placed.customer.name.split(' ')[0]}.</h1>
          <p className="muted">
            The kitchen has your order and a rider will be assigned shortly. We&apos;ll call{' '}
            <strong>{placed.customer.phone}</strong> if we need anything.
          </p>

          <div className="confirmation__meta">
            <div>
              <span>Order number</span>
              <strong>{placed.id}</strong>
            </div>
            <div>
              <span>Arriving</span>
              <strong>{estimateFor(placed.area, placed.items.length)?.label}</strong>
            </div>
            <div>
              <span>Total</span>
              <strong>{formatCurrency(placed.total)}</strong>
            </div>
          </div>

          <p className="small muted" style={{ maxWidth: '42ch' }}>
            Delivering to {placed.customer.name} in{' '}
            {DELIVERY_AREAS.find((area) => area.id === placed.area)?.name}. You can follow this order
            from your order history.
          </p>

          <div className="confirmation__actions">
            <Link to="/orders" className="btn btn-primary">
              View my orders
            </Link>
            <Link to="/menu" className="btn btn-secondary">
              Order something else
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container page">
        <EmptyState
          icon={<IconCart width={24} height={24} />}
          title="Nothing to check out"
          message="Your cart is empty. Pick a few dishes first and the checkout form will be waiting."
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
          <span className="eyebrow">Almost there</span>
          <h1 style={{ marginTop: '0.55rem' }}>Checkout</h1>
          <p>Signed in as {user?.name}. We only use your phone number to reach you about this delivery.</p>
        </div>
        <Link to="/cart" className="btn btn-ghost">
          Back to cart
        </Link>
      </div>

      <div className="checkout-layout">
        <form className="form-card" onSubmit={handleSubmit} ref={formRef} noValidate>
          <div className="form-grid">
            <Field id="checkout-name" label="Full name" error={errors.name}>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={update('name')}
                  aria-invalid={props.invalid}
                  aria-describedby={props.describedBy}
                  placeholder="Selamawit Tadesse"
                />
              )}
            </Field>

            <Field id="checkout-phone" label="Phone number" hint="Ethiopian mobile" error={errors.phone}>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={update('phone')}
                  aria-invalid={props.invalid}
                  aria-describedby={props.describedBy}
                  placeholder="0911 234 567"
                />
              )}
            </Field>

            <Field id="checkout-area" label="Delivery area" wide error={errors.area}>
              {(props) => (
                <select
                  {...props}
                  className="select"
                  name="area"
                  value={values.area}
                  onChange={update('area')}
                  aria-invalid={props.invalid}
                  aria-describedby={props.describedBy}
                >
                  <option value="">Choose your area…</option>
                  {DELIVERY_AREAS.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.name} — {formatCurrency(area.fee)} · {area.minutes} min
                    </option>
                  ))}
                </select>
              )}
            </Field>

            <Field
              id="checkout-instructions"
              label="Special instructions"
              hint={`${values.instructions.length}/240`}
              wide
              error={errors.instructions}
            >
              {(props) => (
                <textarea
                  {...props}
                  className="textarea"
                  name="instructions"
                  maxLength={240}
                  value={values.instructions}
                  onChange={update('instructions')}
                  aria-invalid={props.invalid}
                  aria-describedby={props.describedBy}
                  placeholder="Mild spice, no onions, call when you arrive at the gate…"
                />
              )}
            </Field>
          </div>

          <DeliveryEstimate areaId={values.area} itemCount={count} subtotal={subtotal} />

          {availabilityError ? (
            <p role="alert" className="small" style={{ color: 'var(--berbere)' }}>
              {availabilityError}
            </p>
          ) : null}

          <div className="row" style={{ gap: '0.5rem', color: 'var(--ink-mute)', fontSize: '0.8rem' }}>
            <IconMapPin width={15} height={15} />
            Delivering inside Addis Ababa only. Pay the rider in cash or with telebirr on arrival.
          </div>

          <Button type="submit" size="lg" className="btn-block">
            Place order · {formatCurrency(total)}
          </Button>
          <p className="summary__note" style={{ textAlign: 'center' }}>
            Paying on delivery. You can review everything before the rider leaves.
          </p>
        </form>

        <aside className="summary" aria-label="Order summary">
          <h2>Your order</h2>
          <div className="order-mini">
            {lines.map((line) => (
              <div className="order-mini__line" key={line.id}>
                <span>
                  {line.name} <em>× {line.qty}</em>
                </span>
                <span>{formatCurrency(line.price * line.qty)}</span>
              </div>
            ))}
          </div>
          <div className="summary__row" style={{ paddingTop: '0.6rem', borderTop: '1px solid var(--line)' }}>
            <span>Subtotal</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>
          <div className="summary__row">
            <span>Delivery {values.area ? `· ${estimate?.label}` : ''}</span>
            <strong>{values.area && deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}</strong>
          </div>
          <div className="summary__row summary__row--total">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
          <p className="summary__note">
            {values.area
              ? 'The rider will call the number above when they reach your area.'
              : 'Choose a delivery area to see the final total.'}
          </p>
        </aside>
      </div>
    </div>
  );
}
