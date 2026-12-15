import { useState } from 'react';
import { CATEGORIES } from '../menu/categories';
import { Button } from '../ui/Button';
import { formatCurrency } from '../utils/formatCurrency';

function toFormValues(dish) {
  return {
    name: dish?.name ?? '',
    category: dish?.category ?? 'ethiopian',
    price: dish?.price != null ? String(dish.price) : '',
    prepTime: dish?.prepTime != null ? String(dish.prepTime) : '20',
    spice: String(dish?.spice ?? 1),
    tag: dish?.tag ?? '',
    description: dish?.description ?? '',
    ingredients: (dish?.ingredients ?? []).join(', '),
    image: dish?.image ?? '',
    special: Boolean(dish?.special),
  };
}

/** Add / edit form used by DishManager. */
export function DishForm({ dish, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(dish));
  const [errors, setErrors] = useState({});

  function update(field) {
    return (event) => {
      const isCheckbox = event.target.type === 'checkbox';
      const value = isCheckbox ? event.target.checked : event.target.value;
      setValues((current) => ({ ...current, [field]: value }));
      if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = {};
    if (!values.name.trim()) found.name = 'A dish needs a name.';
    const price = Number(values.price);
    if (!values.price || !Number.isFinite(price) || price <= 0) {
      found.price = 'Enter a price in ETB, greater than zero.';
    }
    const prepTime = Number(values.prepTime);
    if (values.prepTime && (!Number.isFinite(prepTime) || prepTime <= 0)) {
      found.prepTime = 'Prep time should be a positive number of minutes.';
    }
    setErrors(found);
    if (Object.keys(found).length) return;

    onSubmit({
      name: values.name.trim(),
      category: values.category,
      price,
      prepTime: prepTime || 20,
      spice: Number(values.spice),
      tag: values.tag.trim(),
      description: values.description.trim(),
      ingredients: values.ingredients
        .split(',')
        .map((ingredient) => ingredient.trim())
        .filter(Boolean),
      image: values.image.trim() || '/images/hero.jpg',
      special: values.special,
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="stack" style={{ gap: '1rem' }}>
      <div className="form-grid">
        <div className="field">
          <label className="field__label" htmlFor="dish-name">
            Dish name
          </label>
          <input
            id="dish-name"
            className="input"
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'dish-name-error' : undefined}
            placeholder="Shiro Tegabino"
          />
          {errors.name ? (
            <span className="field__error" id="dish-name-error" role="alert">
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="dish-category">
            Category
          </label>
          <select
            id="dish-category"
            className="select"
            value={values.category}
            onChange={update('category')}
          >
            {CATEGORIES.filter((category) => category.id !== 'all').map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="dish-price">
            Price <span className="field__hint">ETB</span>
          </label>
          <input
            id="dish-price"
            className="input"
            type="number"
            min="1"
            step="1"
            value={values.price}
            onChange={update('price')}
            aria-invalid={Boolean(errors.price)}
            aria-describedby={errors.price ? 'dish-price-error' : undefined}
            placeholder="480"
          />
          {errors.price ? (
            <span className="field__error" id="dish-price-error" role="alert">
              {errors.price}
            </span>
          ) : (
            <span className="field__hint">
              {values.price ? formatCurrency(values.price) : 'Whole birr only'}
            </span>
          )}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="dish-prep">
            Prep time <span className="field__hint">minutes</span>
          </label>
          <input
            id="dish-prep"
            className="input"
            type="number"
            min="1"
            step="1"
            value={values.prepTime}
            onChange={update('prepTime')}
            aria-invalid={Boolean(errors.prepTime)}
          />
          {errors.prepTime ? (
            <span className="field__error" role="alert">
              {errors.prepTime}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="dish-spice">
            Spice level
          </label>
          <select id="dish-spice" className="select" value={values.spice} onChange={update('spice')}>
            <option value="0">Mild</option>
            <option value="1">Gentle</option>
            <option value="2">Medium</option>
            <option value="3">Hot</option>
          </select>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="dish-tag">
            Badge <span className="field__hint">optional</span>
          </label>
          <input
            id="dish-tag"
            className="input"
            value={values.tag}
            onChange={update('tag')}
            placeholder="House favourite"
          />
        </div>

        <div className="field field--wide">
          <label className="field__label" htmlFor="dish-description">
            Description
          </label>
          <textarea
            id="dish-description"
            className="textarea"
            value={values.description}
            onChange={update('description')}
            placeholder="What makes this dish worth ordering?"
          />
        </div>

        <div className="field field--wide">
          <label className="field__label" htmlFor="dish-ingredients">
            Ingredients <span className="field__hint">comma separated</span>
          </label>
          <input
            id="dish-ingredients"
            className="input"
            value={values.ingredients}
            onChange={update('ingredients')}
            placeholder="Chickpea flour, onion, garlic, berbere"
          />
        </div>

        <div className="field field--wide">
          <label className="field__label" htmlFor="dish-image">
            Image path <span className="field__hint">/images/…</span>
          </label>
          <input
            id="dish-image"
            className="input"
            value={values.image}
            onChange={update('image')}
            placeholder="/images/doro-wat.jpg"
          />
        </div>

        <label className="row" style={{ gap: '0.5rem', fontSize: '0.88rem', gridColumn: '1 / -1' }}>
          <input
            type="checkbox"
            checked={values.special}
            onChange={update('special')}
            style={{ width: 16, height: 16, accentColor: 'var(--berbere)' }}
          />
          Show as a today&apos;s special on the home page
        </label>
      </div>

      <div className="modal__foot" style={{ marginTop: '0.5rem' }}>
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{dish ? 'Save changes' : 'Add dish'}</Button>
      </div>
    </form>
  );
}
