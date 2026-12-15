import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { fetchDishes } from '../api/dishes';
import { useFetch } from '../hooks/useFetch';
import { useFavorites } from './favoritesStore';
import { DishList } from '../menu/DishList';
import { IconHeart } from '../ui/icons';

export function Favorites() {
  const { ids } = useFavorites();
  const { data, loading, error, retry } = useFetch(fetchDishes, []);

  const dishes = useMemo(
    () => (data ?? []).filter((dish) => ids.includes(String(dish.id))),
    [data, ids],
  );

  return (
    <div className="container page">
      <div className="page-head">
        <div>
          <span className="eyebrow">Saved for later</span>
          <h1 style={{ marginTop: '0.55rem' }}>Favorites</h1>
          <p>
            Everything you&apos;ve tapped the heart on. Saved on this device, so it&apos;s here next
            time you order.
          </p>
        </div>
        <Link to="/menu" className="btn btn-secondary">
          Browse the menu
        </Link>
      </div>

      <DishList
        dishes={dishes}
        loading={loading}
        error={error}
        onRetry={retry}
        emptyTitle={ids.length === 0 ? 'No favorites yet' : 'Your favorites are out of stock'}
        emptyMessage={
          ids.length === 0
            ? 'Tap the heart on any dish to keep it here — your own shortlist of the best of Addis.'
            : 'The dishes you saved are not on the menu right now. Take a look at what is cooking.'
        }
        emptyAction={
          <Link to="/menu" className="btn btn-primary btn-sm">
            <IconHeart width={15} height={15} />
            Find something to save
          </Link>
        }
      />
    </div>
  );
}
