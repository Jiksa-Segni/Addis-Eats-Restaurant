import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'addis-eats:cart';

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((line) => line && line.id && Number(line.qty) > 0)
      .map((line) => ({
        id: line.id,
        name: line.name,
        price: Number(line.price) || 0,
        image: line.image,
        qty: Number(line.qty),
      }));
  } catch {
    return [];
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { dish, qty = 1 } = action;
      const existing = state.find((line) => line.id === dish.id);
      if (existing) {
        return state.map((line) =>
          line.id === dish.id ? { ...line, qty: line.qty + qty } : line,
        );
      }
      return [
        ...state,
        {
          id: dish.id,
          name: dish.name,
          price: Number(dish.price) || 0,
          image: dish.image,
          qty,
        },
      ];
    }
    case 'increment':
      return state.map((line) =>
        line.id === action.id ? { ...line, qty: line.qty + 1 } : line,
      );
    case 'decrement':
      return state
        .map((line) => (line.id === action.id ? { ...line, qty: line.qty - 1 } : line))
        .filter((line) => line.qty > 0);
    case 'remove':
      return state.filter((line) => line.id !== action.id);
    case 'clear':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, undefined, loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore write failures */
    }
  }, [lines]);

  const add = useCallback((dish, qty = 1) => dispatch({ type: 'add', dish, qty }), []);
  const increment = useCallback((id) => dispatch({ type: 'increment', id }), []);
  const decrement = useCallback((id) => dispatch({ type: 'decrement', id }), []);
  const removeLine = useCallback((id) => dispatch({ type: 'remove', id }), []);
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);
  const addMany = useCallback((items = []) => {
    items.forEach((item) => dispatch({ type: 'add', dish: item, qty: item.qty || 1 }));
  }, []);

  const value = useMemo(() => {
    const count = lines.reduce((total, line) => total + line.qty, 0);
    const subtotal = lines.reduce((total, line) => total + line.price * line.qty, 0);
    return { lines, count, subtotal, add, addMany, increment, decrement, removeLine, clear };
  }, [lines, add, addMany, increment, decrement, removeLine, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
