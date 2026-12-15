import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const FavoritesContext = createContext(null);
const STORAGE_KEY = 'addis-eats:favorites';

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

/** Feature 17 — saved dish ids, shared by every DishCard heart and the Favorites page. */
export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(loadFavorites);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      /* ignore */
    }
  }, [ids]);

  const toggle = useCallback((id) => {
    const key = String(id);
    setIds((current) =>
      current.includes(key) ? current.filter((fav) => fav !== key) : [...current, key],
    );
  }, []);

  const value = useMemo(
    () => ({
      ids,
      count: ids.length,
      toggle,
      isFavorite: (id) => ids.includes(String(id)),
    }),
    [ids, toggle],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within a FavoritesProvider');
  return context;
}
