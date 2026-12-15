import { useEffect, useState } from 'react';

/** Delays a fast-changing value (used by the live search field). */
export function useDebounce(value, delay = 180) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
