import { Link } from 'react-router-dom';
import { fetchDishes } from '../api/dishes';
import { useFetch } from '../hooks/useFetch';
import { useCart } from '../cart/cartStore';
import { DishList } from './DishList';
import { Button } from '../ui/Button';
import {
  IconArrowRight,
  IconClock,
  IconFlame,
  IconSparkles,
  IconStar,
} from '../ui/icons';
import { CATEGORIES } from './categories';

export function Home() {
  const { data: dishes, loading, error, retry } = useFetch(fetchDishes, []);
  const { count } = useCart();

  const specials = (dishes ?? []).filter((dish) => dish.available !== false && dish.special).slice(0, 3);

  return (
    <>
      <section className="container hero">
        <div className="hero__copy">
          <span className="eyebrow">Delivering across Addis Ababa</span>
          <h1>
            The city&apos;s table,
            <span>at your door.</span>
          </h1>
          <p className="hero__lede">
            Injera still warm from the stove, pizza out of the stone oven, burgers off the plancha.
            Order from the kitchen you already love and we&apos;ll have it with you in under an hour.
          </p>
          <div className="hero__actions">
            <Link to="/menu" className="btn btn-primary btn-lg">
              Browse the menu
              <IconArrowRight width={17} height={17} />
            </Link>
            <Link to="/menu?category=ethiopian" className="btn btn-secondary btn-lg">
              Today&apos;s specials
            </Link>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <strong>10</strong>
              <span>dishes on the menu</span>
            </div>
            <div className="hero__stat">
              <strong>35 min</strong>
              <span>average delivery</span>
            </div>
            <div className="hero__stat">
              <strong>4.8 / 5</strong>
              <span>from 1,200+ orders</span>
            </div>
          </div>
        </div>

        <div className="hero__media">
          <img src="/images/hero.jpg" alt="An Ethiopian spread of injera, doro wat and fresh sides" />
          <div className="hero__badge">
            <span className="hero__badge-icon">
              <IconFlame width={20} height={20} />
            </span>
            <div>
              <strong>Doro Wat is cooking</strong>
              <span>Ready in 25 minutes</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="category-strip" aria-label="Browse categories">
          {CATEGORIES.filter((category) => category.id !== 'all').map((category) => (
            <Link
              key={category.id}
              to={`/menu?category=${category.id}`}
              className="category-link"
            >
              <span className="category-link__dot" />
              {category.label}
              <IconArrowRight width={14} height={14} />
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Today&apos;s specials</span>
            <h2 style={{ marginTop: '0.5rem' }}>What the kitchen is proud of</h2>
            <p style={{ marginTop: '0.55rem' }}>
              Three plates we&apos;d order ourselves, picked by the chef this morning.
            </p>
          </div>
          <Link to="/menu" className="btn btn-secondary">
            See all dishes
            <IconArrowRight width={16} height={16} />
          </Link>
        </div>

        <DishList
          dishes={specials}
          loading={loading}
          error={error}
          onRetry={retry}
          emptyTitle="Specials are being plated"
          emptyMessage="The chef is still deciding on today's specials. The full menu is ready whenever you are."
          emptyAction={
            <Link to="/menu" className="btn btn-secondary btn-sm">
              Browse the full menu
            </Link>
          }
        />
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        <div className="steps">
          <div className="step">
            <span className="step__num">01</span>
            <h3>Choose your dishes</h3>
            <p>Search the menu, filter by category and save the ones you love for next time.</p>
          </div>
          <div className="step">
            <span className="step__num">02</span>
            <h3>Tell us where you are</h3>
            <p>Pick your delivery area at checkout — the fee and time estimate update instantly.</p>
          </div>
          <div className="step">
            <span className="step__num">03</span>
            <h3>Eat while it&apos;s hot</h3>
            <p>A rider leaves the kitchen the moment your food is packed. Track it in your orders.</p>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: '1rem' }}>
        <div className="promo">
          <div>
            <span className="eyebrow" style={{ color: 'var(--gold)' }}>
              Free delivery
            </span>
            <h2>Order over ETB 2,000 — we cover the ride.</h2>
            <p>
              A full table for the family, a Friday office lunch, or one very generous kitfo. Free
              delivery across every area we serve.
            </p>
          </div>
          <Link to="/menu" className="btn btn-primary btn-lg">
            Start an order
            <IconArrowRight width={17} height={17} />
          </Link>
        </div>

        <div className="row spread" style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--ink-soft)' }}>
          <span className="row" style={{ gap: '0.4rem' }}>
            <IconStar width={15} height={15} style={{ color: 'var(--gold)' }} />
            Rated 4.8 by Addis diners
          </span>
          <span className="row" style={{ gap: '0.4rem' }}>
            <IconClock width={15} height={15} />
            Kitchen open 9:00 – 22:30
          </span>
          <span className="row" style={{ gap: '0.4rem' }}>
            <IconSparkles width={15} height={15} />
            {count > 0 ? `${count} item${count > 1 ? 's' : ''} in your cart` : 'Freshly cooked, never reheated'}
          </span>
        </div>
      </section>
    </>
  );
}
