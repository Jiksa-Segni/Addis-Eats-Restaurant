import { Link, useNavigate } from 'react-router-dom';
import { useAuth, normalizePhone } from '../auth/AuthProvider';
import { useOrders } from './ordersStore';
import { useCart } from '../cart/cartStore';
import { OrderHistoryItem } from './OrderHistoryItem';
import { EmptyState } from '../ui/EmptyState';
import { IconPackage } from '../ui/icons';

export function OrderHistory() {
  const { user, isSignedIn } = useAuth();
  const { orders } = useOrders();
  const { addMany } = useCart();
  const navigate = useNavigate();

  const myOrders = isSignedIn
    ? orders.filter(
        (order) => normalizePhone(order.customer.phone) === normalizePhone(user.phone),
      )
    : [];

  function handleReorder(order) {
    addMany(order.items);
    navigate('/cart');
  }

  return (
    <div className="container page">
      <div className="page-head">
        <div>
          <span className="eyebrow">Your history</span>
          <h1 style={{ marginTop: '0.55rem' }}>Past orders</h1>
          <p>
            {isSignedIn
              ? 'Every order placed with your phone number, newest first. Reorder in one click.'
              : 'Sign in with the phone number you ordered with to see your past orders.'}
          </p>
        </div>
        <Link to="/menu" className="btn btn-secondary">
          Order again
        </Link>
      </div>

      {!isSignedIn ? (
        <EmptyState
          icon={<IconPackage width={22} height={22} />}
          title="Sign in to see your orders"
          message="We match orders to the phone number you used at checkout. Sign in and your history will be here."
          action={
            <Link to="/signin" state={{ from: '/orders' }} className="btn btn-primary">
              Sign in
            </Link>
          }
        />
      ) : myOrders.length === 0 ? (
        <EmptyState
          icon={<IconPackage width={22} height={22} />}
          title="No orders yet"
          message="Once you place your first order it will appear here, ready to reorder whenever you're hungry."
          action={
            <Link to="/menu" className="btn btn-primary">
              Browse the menu
            </Link>
          }
        />
      ) : (
        <div className="orders-list">
          {myOrders.map((order) => (
            <OrderHistoryItem key={order.id} order={order} onReorder={handleReorder} />
          ))}
        </div>
      )}
    </div>
  );
}
