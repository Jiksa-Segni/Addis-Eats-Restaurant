import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchDishes } from '../api/dishes';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import { CATEGORIES, categoryLabel } from './categories';
import { CategoryBar } from './CategoryBar';
import { DishList } from './DishList';
import { IconSearch } from '../ui/icons';

const CATEGORY_IDS = CATEGORIES.map((category) => category.id);

export function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') ?? 'all';
  const category = CATEGORY_IDS.includes(categoryParam) ? categoryParam : 'all';
  const queryParam = searchParams.get('q') ?? '';

  const [search, setSearch] = useState(queryParam);
  const debouncedSearch = useDebounce(search.trim(), 200);

  const { data, loading, error, retry } = useFetch(fetchDishes, []);

  // Keep the local input in sync when the URL changes (back button, links).
  useEffect(() => {
    setSearch(queryParam);
  }, [queryParam]);

  // Reflect the debounced search in the URL so the view is shareable.
  useEffect(() => {
    const current = searchParams.get('q') ?? '';
    if (debouncedSearch === current) return;
    const next = new URLSearchParams(searchParams);
    if (debouncedSearch) next.set('q', debouncedSearch);
    else next.delete('q');
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  function setCategory(nextCategory) {
    const next = new URLSearchParams(searchParams);
    if (nextCategory === 'all') next.delete('category');
    else next.set('category', nextCategory);
    setSearchParams(next, { replace: false });
  }

  function clearFilters() {
    setSearch('');
    setSearchParams({}, { replace: false });
  }

  const dishes = useMemo(() => {
    const list = data ?? [];
    const needle = debouncedSearch.toLowerCase();
    return list.filter((dish) => {
      if (dish.available === false) return false;
      const matchesCategory = category === 'all' || dish.category === category;
      if (!matchesCategory) return false;
      if (!needle) return true;
      const haystack = [dish.name, dish.description, ...(dish.ingredients ?? [])]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [data, category, debouncedSearch]);

  const hasFilters = category !== 'all' || debouncedSearch.length > 0;

  return (
    <div className="container page">
      <div className="menu-head">
        <div>
          <span className="eyebrow">The kitchen</span>
          <h1 style={{ marginTop: '0.6rem' }}>Full menu</h1>
          <p>
            Ten dishes, cooked to order and delivered warm across Addis Ababa. Search for a dish or
            narrow things down by category.
          </p>
        </div>
      </div>

      <div className="menu-toolbar">
        <div className="search-field">
          <IconSearch width={17} height={17} />
          <label className="sr-only" htmlFor="dish-search">
            Search dishes
          </label>
          <input
            id="dish-search"
            className="input"
            type="search"
            placeholder="Search dishes, ingredients…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            autoComplete="off"
          />
        </div>
        <CategoryBar active={category} onChange={setCategory} />
      </div>

      <div className="results-meta">
        <span aria-live="polite">
          {loading ? 'Loading dishes…' : (
            <>
              <strong>{dishes.length}</strong> {dishes.length === 1 ? 'dish' : 'dishes'}
              {category !== 'all' ? ` in ${categoryLabel(category)}` : ''}
              {debouncedSearch ? ` matching “${debouncedSearch}”` : ''}
            </>
          )}
        </span>
        {hasFilters ? (
          <button type="button" className="link-btn" onClick={clearFilters}>
            Clear filters
          </button>
        ) : null}
      </div>

      <DishList
        dishes={dishes}
        loading={loading}
        error={error}
        onRetry={retry}
        emptyTitle="Nothing on the menu matches"
        emptyMessage="Try a different keyword or choose another category — the whole menu is only a click away."
        emptyAction={
          hasFilters ? (
            <button type="button" className="btn btn-secondary btn-sm" onClick={clearFilters}>
              Show all dishes
            </button>
          ) : null
        }
      />
    </div>
  );
}
