import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { deliveryFeeFor } from '../utils/deliveryEstimate';
import { SEED_ORDERS } from './seedOrders';

const OrdersContext = createContext(null);
const STORAGE_KEY = 'addis-eats:orders';

export const ORDER_STATUSES = ['pending', 'preparing', 'delivering', 'delivered'];

export function totalsFor(items = [], area) {
  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0);
  const deliveryFee = deliveryFeeFor(area, subtotal);
  return { subtotal, deliveryFee, total: subtotal + deliveryFee };
}

function buildOrder({ customer, area, items, instructions = '', status = 'pending', createdAt, id }) {
  const { subtotal, deliveryFee, total } = totalsFor(items, area);
  return {
    id,
    customer,
    area,
    items,
    instructions,
    status,
    subtotal,
    deliveryFee,
    total,
    createdAt: new Date(createdAt ?? Date.now()).toISOString(),
  };
}

function seed() {
  return SEED_ORDERS.map((order, index) =>
    buildOrder({ ...order, id: `AE-${1041 + index}` }),
  ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function loadOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : seed();
  } catch {
    return seed();
  }
}

function nextId(orders) {
  const max = orders.reduce((highest, order) => {
    const numeric = Number(String(order.id).replace(/\D/g, ''));
    return Number.isFinite(numeric) ? Math.max(highest, numeric) : highest;
  }, 1040);
  return `AE-${max + 1}`;
}

/** One order store shared by customer history and the admin order manager. */
export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(loadOrders);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      /* ignore */
    }
  }, [orders]);

  const addOrder = useCallback(
    (payload) => {
      const created = buildOrder({ ...payload, id: nextId(orders) });
      setOrders((current) => [created, ...current]);
      return created;
    },
    [orders],
  );

  const updateStatus = useCallback((id, status) => {
    setOrders((current) =>
      current.map((order) => (order.id === id ? { ...order, status } : order)),
    );
  }, []);

  const deleteOrder = useCallback((id) => {
    setOrders((current) => current.filter((order) => order.id !== id));
  }, []);

  const getOrder = useCallback(
    (id) => orders.find((order) => order.id === id) ?? null,
    [orders],
  );

  const value = useMemo(
    () => ({ orders, addOrder, updateStatus, deleteOrder, getOrder }),
    [orders, addOrder, updateStatus, deleteOrder, getOrder],
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) throw new Error('useOrders must be used within an OrdersProvider');
  return context;
}
