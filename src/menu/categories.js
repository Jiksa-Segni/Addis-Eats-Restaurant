export const CATEGORIES = [
  { id: 'all', label: 'All dishes' },
  { id: 'ethiopian', label: 'Ethiopian' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'drinks', label: 'Drinks' },
];

export const SPICE_LEVELS = ['Mild', 'Gentle', 'Medium', 'Hot'];

export function categoryLabel(id) {
  return CATEGORIES.find((category) => category.id === id)?.label ?? 'Dish';
}

export function spiceLabel(level = 0) {
  return SPICE_LEVELS[Math.min(Math.max(Number(level) || 0, 0), SPICE_LEVELS.length - 1)];
}
