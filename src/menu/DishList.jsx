import { DishCard } from './DishCard';
import { EmptyState } from '../ui/EmptyState';
import { IconSearch, IconUtensils } from '../ui/icons';

function SkeletonCard() {
  return (
    <div className="dish-card" aria-hidden="true">
      <div className="dish-card__media skeleton" style={{ borderRadius: 0 }} />
      <div className="dish-card__body" style={{ gap: '0.6rem' }}>
        <div className="skeleton" style={{ height: 9, width: '42%' }} />
        <div className="skeleton" style={{ height: 18, width: '68%' }} />
        <div className="skeleton" style={{ height: 11, width: '100%' }} />
        <div className="skeleton" style={{ height: 11, width: '82%' }} />
        <div className="row spread" style={{ paddingTop: '0.8rem' }}>
          <div className="skeleton" style={{ height: 16, width: 70 }} />
          <div className="skeleton" style={{ height: 30, width: 76, borderRadius: 999 }} />
        </div>
      </div>
    </div>
  );
}

/** Feature 12 & 13 — skeletons while loading, friendly empty state, error panel. */
export function DishList({ dishes, loading, error, onRetry, emptyAction, emptyTitle, emptyMessage }) {
  if (loading) {
    return (
      <div className="dish-grid" role="status" aria-live="polite">
        <span className="sr-only">Loading dishes…</span>
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-panel" role="alert">
        <h3>We couldn&apos;t load the menu</h3>
        <p>{error}</p>
        {onRetry ? (
          <button type="button" className="btn btn-secondary btn-sm" onClick={onRetry}>
            Try again
          </button>
        ) : null}
      </div>
    );
  }

  if (!dishes || dishes.length === 0) {
    return (
      <EmptyState
        icon={<IconSearch width={22} height={22} />}
        title={emptyTitle ?? 'No dishes match that search'}
        message={emptyMessage ?? 'Try a different keyword, or browse another category.'}
        action={emptyAction}
      />
    );
  }

  return (
    <div className="dish-grid">
      {dishes.map((dish) => (
        <DishCard key={dish.id} dish={dish} />
      ))}
    </div>
  );
}

export function MenuEmptyIcon() {
  return <IconUtensils width={22} height={22} />;
}
