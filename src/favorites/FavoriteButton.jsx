import { useFavorites } from '../favorites/favoritesStore';
import { IconHeart } from '../ui/icons';

/** Feature 17 — heart toggle used on every DishCard and the dish detail screen. */
export function FavoriteButton({ dishId, name, variant = 'card' }) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(dishId);

  return (
    <button
      type="button"
      className={`fav-btn${active ? ' is-fav' : ''}${variant === 'inline' ? ' fav-btn--inline' : ''}`}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from favorites` : `Save ${name} to favorites`}
      title={active ? 'Remove from favorites' : 'Save to favorites'}
      onClick={() => toggle(dishId)}
    >
      <IconHeart width={17} height={17} />
    </button>
  );
}
