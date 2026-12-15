import { useEffect, useMemo, useState } from 'react';
import { fetchDishes, saveDishes, slugify } from '../api/dishes';
import { useFetch } from '../hooks/useFetch';
import { DishForm } from './DishForm';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Spinner } from '../ui/Spinner';
import { formatCurrency } from '../utils/formatCurrency';
import { categoryLabel } from '../menu/categories';
import { IconEdit, IconPlus, IconSearch, IconTrash } from '../ui/icons';

export function DishManager() {
  const { data, loading, error, retry } = useFetch(fetchDishes, []);
  const [dishes, setDishes] = useState(null);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null); // { dish } | { dish: null }
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    if (data) setDishes(data);
  }, [data]);

  function commit(next) {
    setDishes(next);
    saveDishes(next);
  }

  function handleCreate(values) {
    const base = slugify(values.name) || `dish-${Date.now()}`;
    const taken = new Set((dishes ?? []).map((dish) => dish.id));
    let id = base;
    let counter = 2;
    while (taken.has(id)) {
      id = `${base}-${counter}`;
      counter += 1;
    }
    const dish = { id, rating: 4.5, available: true, ...values };
    commit([dish, ...(dishes ?? [])]);
    setEditing(null);
  }

  function handleUpdate(values) {
    commit((dishes ?? []).map((dish) => (dish.id === editing.dish.id ? { ...dish, ...values } : dish)));
    setEditing(null);
  }

  function handleDelete() {
    if (!deleting) return;
    commit((dishes ?? []).filter((dish) => dish.id !== deleting.id));
    setDeleting(null);
  }

  function toggleAvailability(dish) {
    commit((dishes ?? []).map((item) =>
      item.id === dish.id ? { ...item, available: item.available === false } : item,
    ));
  }

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    if (!needle) return dishes ?? [];
    return (dishes ?? []).filter((dish) =>
      [dish.name, dish.description, categoryLabel(dish.category)]
        .join(' ')
        .toLowerCase()
        .includes(needle),
    );
  }, [dishes, search]);

  return (
    <>
      <div className="admin-topbar">
        <div>
          <h1>Menu management</h1>
          <p>Add, edit and remove dishes. Changes appear on the storefront immediately.</p>
        </div>
        <Button onClick={() => setEditing({ dish: null })}>
          <IconPlus width={16} height={16} />
          Add dish
        </Button>
      </div>

      <div className="admin-toolbar">
        <div className="search-field">
          <IconSearch width={17} height={17} />
          <label className="sr-only" htmlFor="admin-dish-search">
            Search dishes
          </label>
          <input
            id="admin-dish-search"
            className="input"
            type="search"
            placeholder="Search by name, description or category…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <span className="small muted">
          {filtered.length} of {dishes?.length ?? 0} dishes
        </span>
      </div>

      <div className="table-wrap">
        {loading ? (
          <div className="loading-panel">
            <Spinner size="lg" />
            <p>Loading the menu…</p>
          </div>
        ) : error ? (
          <div className="admin-empty">
            <p style={{ marginBottom: '0.75rem' }}>{error}</p>
            <Button variant="secondary" size="sm" onClick={retry}>
              Try again
            </Button>
          </div>
        ) : filtered.length === 0 ? (
          <p className="admin-empty">
            No dishes match “{search}”. {search ? 'Try another keyword.' : 'Add your first dish.'}
          </p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Dish</th>
                <th scope="col">Category</th>
                <th scope="col">Price</th>
                <th scope="col">Prep</th>
                <th scope="col">Special</th>
                <th scope="col">Availability</th>
                <th scope="col" style={{ textAlign: 'right' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((dish) => (
                <tr key={dish.id}>
                  <td>
                    <div className="dish-cell">
                      <img src={dish.image} alt="" />
                      <div>
                        <strong>{dish.name}</strong>
                        <span>/menu/{dish.id}</span>
                      </div>
                    </div>
                  </td>
                  <td>{categoryLabel(dish.category)}</td>
                  <td>{formatCurrency(dish.price)}</td>
                  <td>{dish.prepTime} min</td>
                  <td>{dish.special ? <span className="tag">Yes</span> : <span className="muted">—</span>}</td>
                  <td>
                    <span className={`tag ${dish.available === false ? 'tag--berbere' : 'tag--olive'}`}>
                      {dish.available === false ? 'Unavailable' : 'Available'}
                    </span>
                    <Button
                      variant="secondary"
                      size="sm"
                      aria-label={`${dish.available === false ? 'Enable' : 'Disable'} ${dish.name}`}
                      onClick={() => toggleAvailability(dish)}
                      style={{ marginLeft: '0.5rem' }}
                    >
                      {dish.available === false ? 'Enable' : 'Disable'}
                    </Button>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Edit ${dish.name}`}
                        title="Edit dish"
                        onClick={() => setEditing({ dish })}
                      >
                        <IconEdit width={15} height={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Delete ${dish.name}`}
                        title="Delete dish"
                        onClick={() => setDeleting(dish)}
                      >
                        <IconTrash width={15} height={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={editing?.dish ? `Edit ${editing.dish.name}` : 'Add a new dish'}
        wide
      >
        {editing ? (
          <DishForm
            dish={editing.dish}
            onSubmit={editing.dish ? handleUpdate : handleCreate}
            onCancel={() => setEditing(null)}
          />
        ) : null}
      </Modal>

      <Modal
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        title="Delete this dish?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleting(null)}>
              Keep dish
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete dish
            </Button>
          </>
        }
      >
        <p className="muted small">
          <strong>{deleting?.name}</strong> will be removed from the storefront menu right away. Past
          orders keep their own copy of the dish, so order history is unaffected.
        </p>
      </Modal>
    </>
  );
}
