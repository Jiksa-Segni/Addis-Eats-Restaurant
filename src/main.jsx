import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { ThemeProvider } from './theme/ThemeContext';
import { AuthProvider } from './auth/AuthProvider';
import { AdminAuthProvider } from './admin/useAdminAuth';
import { CartProvider } from './cart/cartStore';
import { FavoritesProvider } from './favorites/favoritesStore';
import { OrdersProvider } from './orders/ordersStore';
import './styles/base.css';
import './styles/pages.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <AdminAuthProvider>
          <OrdersProvider>
            <FavoritesProvider>
              <CartProvider>
                <BrowserRouter>
                  <App />
                </BrowserRouter>
              </CartProvider>
            </FavoritesProvider>
          </OrdersProvider>
        </AdminAuthProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
