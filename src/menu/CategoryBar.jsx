import { CATEGORIES } from './categories';

/** Feature 3 — category filter. The active category lives in the URL. */
export function CategoryBar({ active, onChange }) {
  return (
    <div className="category-bar" role="group" aria-label="Filter dishes by category">
      {CATEGORIES.map((category) => (
        <button
          key={category.id}
          type="button"
          className={`chip${active === category.id ? ' is-active' : ''}`}
          aria-pressed={active === category.id}
          onClick={() => onChange(category.id)}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
