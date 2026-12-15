import { Link, Route, Routes } from 'react-router-dom';
import { Layout } from './Layout';
import { Home } from './menu/Home';
import { Menu } from './menu/Menu';
import { Dish } from './menu/Dish';
import { Cart } from './cart/Cart';
import { Checkout } from './checkout/Checkout';
import { Favorites } from './favorites/Favorites';
import { OrderHistory } from './orders/OrderHistory';
import { SignIn } from './auth/SignIn';
import { RequireAuth } from './auth/RequireAuth';
import { AdminLogin } from './admin/AdminLogin';
import { RequireAdmin } from './admin/RequireAdmin';
import { AdminLayout } from './admin/AdminLayout';
import { Dashboard } from './admin/Dashboard';
import { DishManager } from './admin/DishManager';
import { OrderManager } from './admin/OrderManager';
import { EmptyState } from './ui/EmptyState';

function NotFound() {
  return (
    <div className="container page">
      <EmptyState
        title="This page went for a walk"
        message="We couldn't find what you were looking for. The menu, however, is exactly where you left it."
        action={
          <Link to="/menu" className="btn btn-primary">
            Back to the menu
          </Link>
        }
      />
    </div>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<Menu />} />
        <Route path="menu/:id" element={<Dish />} />
        <Route path="cart" element={<Cart />} />
        <Route
          path="checkout"
          element={
            <RequireAuth>
              <Checkout />
            </RequireAuth>
          }
        />
        <Route path="favorites" element={<Favorites />} />
        <Route path="orders" element={<OrderHistory />} />
        <Route path="signin" element={<SignIn />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <RequireAdmin>
            <AdminLayout />
          </RequireAdmin>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="menu" element={<DishManager />} />
        <Route path="orders" element={<OrderManager />} />
      </Route>
    </Routes>
  );
}
