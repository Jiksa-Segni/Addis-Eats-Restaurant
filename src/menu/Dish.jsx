import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { fetchDish } from '../api/dishes';
import { useFetch } from '../hooks/useFetch';
import { useCart } from '../cart/cartStore';
import { FavoriteButton } from '../favorites/FavoriteButton';
import { Button } from '../ui/Button';
import { Spinner } from '../ui/Spinner';
import { EmptyState } from '../ui/EmptyState';
import { IconArrowLeft, IconCheck, IconClock, IconFlame, IconPlus, IconStar } from '../ui/icons';
import { formatCurrency } from '../utils/formatCurrency';
import { categoryLabel, spiceLabel } from './categories';

export function Dish() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const { data: dish, loading, error, retry } = useFetch(() => fetchDish(id), [id]);

  useEffect(() => {
    setQty(1);
    setAdded(false);
  }, [id]);

  if (loading) {
    return (
      <div className="container page">
        <div className="loading-panel">
          <Spinner size="lg" />
          <p>Plating your dish…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container page">
        <div className="error-panel" role="alert">
          <h3>We couldn&apos;t load this dish</h3>
          <p>{error}</p>
          <div className="row">
            <button type="button" className="btn btn-secondary btn-sm" onClick={retry}>
              Try again
            </button>
            <Link to="/menu" className="btn btn-ghost btn-sm">
              Back to the menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!dish) {
    return (
      <div className="container page">
        <EmptyState
          title="This dish isn't on the menu"
          message="It may have sold out or been renamed. Browse the rest of the menu — there's plenty."
          action={
            <Link to="/menu" className="btn btn-primary btn-sm">
              Back to the menu
            </Link>
          }
        />
      </div>
    );
  }

  function handleAdd() {
    add(dish, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/menu">Menu</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/menu?category=${dish.category}`}>{categoryLabel(dish.category)}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{dish.name}</span>
      </nav>

      <article className="dish-detail">
        <div className="dish-detail__media">
          <img src={dish.image} alt={dish.name} />
          {dish.tag ? (
            <span className={`tag dish-detail__tag${dish.special ? '' : ' tag--olive'}`}>
              {dish.tag}
            </span>
          ) : null}
        </div>

        <div>
          <span className="eyebrow">{categoryLabel(dish.category)}</span>
          <h1 className="dish-detail__title">{dish.name}</h1>
          {dish.available === false ? <p className="tag tag--olive">Currently unavailable</p> : null}

          <div className="row" style={{ gap: '0.9rem', color: 'var(--ink-soft)', fontSize: '0.88rem' }}>
            <span className="rating">
              <IconStar width={14} height={14} />
              {dish.rating} rating
            </span>
            <span className="row" style={{ gap: '0.3rem' }}>
              <IconClock width={14} height={14} />
              {dish.prepTime} min
            </span>
            <span className="row" style={{ gap: '0.3rem' }}>
              <IconFlame width={14} height={14} />
              {spiceLabel(dish.spice)}
            </span>
          </div>

          <p className="dish-detail__desc" style={{ marginTop: '1.1rem' }}>
            {dish.description}
          </p>

          <div className="facts">
            <div className="fact">
              <span>Price</span>
              <strong>{formatCurrency(dish.price)}</strong>
            </div>
            <div className="fact">
              <span>Prep time</span>
              <strong>{dish.prepTime} minutes</strong>
            </div>
            <div className="fact">
              <span>Spice</span>
              <strong>{spiceLabel(dish.spice)}</strong>
            </div>
          </div>

          <h2 style={{ fontSize: '1rem', marginTop: '0.25rem' }}>What&apos;s in it</h2>
          <ul className="ingredients">
            {(dish.ingredients ?? []).map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>

          <div className="dish-buy">
            <div className="qty-stepper">
              <button
                type="button"
                onClick={() => setQty((value) => Math.max(1, value - 1))}
                disabled={qty <= 1 || dish.available === false}
                aria-label="Decrease quantity"
              >
                <IconMinusGlyph />
              </button>
              <span className="qty-value" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((value) => Math.min(20, value + 1))}
                disabled={qty >= 20 || dish.available === false}
                aria-label="Increase quantity"
              >
                <IconPlus width={15} height={15} />
              </button>
            </div>

            <Button onClick={handleAdd} size="lg" disabled={dish.available === false}>
              {added ? <IconCheck width={17} height={17} /> : <IconPlus width={17} height={17} />}
              {dish.available === false ? 'Unavailable' : added ? 'Added to cart' : `Add to cart · ${formatCurrency(dish.price * qty)}`}
            </Button>

            <FavoriteButton dishId={dish.id} name={dish.name} variant="inline" />

            <Button variant="ghost" onClick={() => navigate(-1)}>
              <IconArrowLeft width={16} height={16} />
              Back
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}

function IconMinusGlyph() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
    </svg>
  );
}
