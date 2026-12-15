/**
 * Dishes "API". The seed menu is fetched from /menu-data.json on first run and
 * then persisted to localStorage, which is also what the admin CRUD writes to —
 * so admin edits show up on the customer menu.
 */

const SEED_URL = `${import.meta.env.BASE_URL}menu-data.json`;
const DISHES_KEY = 'addis-eats:dishes';

export function readStoredDishes() {
  try {
    const raw = localStorage.getItem(DISHES_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveDishes(dishes) {
  try {
    localStorage.setItem(DISHES_KEY, JSON.stringify(dishes));
  } catch {
    /* storage full or disabled — the app still works for this session */
  }
}

export function resetDishes() {
  try {
    localStorage.removeItem(DISHES_KEY);
  } catch {
    /* ignore */
  }
}

export async function fetchDishes() {
  const stored = readStoredDishes();
  if (stored && stored.length) return stored;

  const response = await fetch(SEED_URL);
  if (!response.ok) {
    throw new Error('We could not load the menu. Please try again.');
  }
  const dishes = await response.json();
  saveDishes(dishes);
  return dishes;
}

export async function fetchDish(id) {
  const dishes = await fetchDishes();
  return dishes.find((dish) => String(dish.id) === String(id)) ?? null;
}

export function slugify(name) {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
