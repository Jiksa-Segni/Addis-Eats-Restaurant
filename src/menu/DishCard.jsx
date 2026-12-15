import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../cart/cartStore';
import { FavoriteButton } from '../favorites/FavoriteButton';
import { formatCurrency } from '../utils/formatCurrency';
import { Button } from '../ui/Button';
import { IconCheck, IconPlus, IconStar } from '../ui/icons';
import { categoryLabel } from './categories';

export function DishCard({ dish }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function handleAdd() {
    add(dish);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  }

  return (
    <article className="dish-card">
      <div className="dish-card__media">
        <img src={dish.image} alt={dish.name} loading="lazy" />
        {dish.tag ? (
          <span className={`tag dish-card__tag${dish.special ? '' : ' tag--olive'}`}>{dish.tag}</span>
        ) : null}
        <FavoriteButton dishId={dish.id} name={dish.name} />
      </div>

      <div className="dish-card__body">
        <p className="dish-card__meta">
          <span>{categoryLabel(dish.category)}</span>
          <span className="dot" />
          <span>{dish.prepTime} min</span>
          <span className="rating" style={{ marginLeft: 'auto' }}>
            <IconStar width={13} height={13} />
            {dish.rating}
          </span>
        </p>

        <h3 className="dish-card__title">
          <Link to={`/menu/${dish.id}`}>{dish.name}</Link>
        </h3>
        <p className="dish-card__desc">{dish.description}</p>

        <div className="dish-card__foot">
          <span className="dish-price">
            <small>ETB</small>
            {formatCurrency(dish.price).replace('ETB', '').trim()}
          </span>
          <Button
            size="sm"
            onClick={handleAdd}
            aria-label={`Add ${dish.name} to cart`}
          >
            {added ? <IconCheck width={15} height={15} /> : <IconPlus width={15} height={15} />}
            {added ? 'Added' : 'Add'}
          </Button>
        </div>
      </div>
    </article>
  );
}
