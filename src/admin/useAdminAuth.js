import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { createElement } from 'react';

const AdminAuthContext = createContext(null);
const STORAGE_KEY = 'addis-eats:admin-session';

/** Local demo credentials — a real build would verify against a server. */
export const ADMIN_CREDENTIALS = { username: 'jacku', password: '121921' };

function loadSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    return session?.username === ADMIN_CREDENTIALS.username ? session : null;
  } catch {
    return null;
  }
}

/** Feature 2 — admin session lives in context and persists to sessionStorage. */
export function AdminAuthProvider({ children }) {
  const [session, setSession] = useState(loadSession);

  const signIn = useCallback((username, password) => {
    if (
      username.trim().toLowerCase() !== ADMIN_CREDENTIALS.username ||
      password !== ADMIN_CREDENTIALS.password
    ) {
      return { ok: false, error: 'Those credentials do not match. Try again.' };
    }
    const next = { username: ADMIN_CREDENTIALS.username, signedInAt: Date.now() };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    setSession(next);
    return { ok: true };
  }, []);

  const signOut = useCallback(() => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({ session, isAdmin: Boolean(session), signIn, signOut }),
    [session, signIn, signOut],
  );

  return createElement(AdminAuthContext.Provider, { value }, children);
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) throw new Error('useAdminAuth must be used within AdminAuthProvider');
  return context;
}
