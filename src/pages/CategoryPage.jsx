import React, { useEffect, useState } from "react";
import CategoryCard from "../components/CategoryCard";
import Loader from "../components/Loader";
import { categories, events } from "../data/eventData";

function Home() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cats, setCats] = useState([]);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      try {
        if (!categories || categories.length === 0) {
          throw new Error("No category data found.");
        }

        setCats(categories);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const countForCategory = (catId) => {
    return events.filter((event) => event.category === catId).length;
  };

  if (loading) {
    return <Loader message="Loading categories..." />;
  }

  if (error) {
    return (
      <div className="error-state" role="alert">
        <span className="error-icon" aria-hidden="true">
          !
        </span>

        <p>Something went wrong: {error}</p>

        <button
          className="btn-primary"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <main className="page-container">
      <header className="page-header">
        <h1 className="page-title">Event Calendar</h1>

        <p className="page-subtitle">
          Browse events by category or jump to the calendar view.
        </p>
      </header>

      <div className="stats-bar" aria-label="Event statistics">
        <div className="stat-item">
          <span className="stat-num">{events.length}</span>
          <span className="stat-label">Total Events</span>
        </div>

        <div className="stat-divider" aria-hidden="true" />

        <div className="stat-item">
          <span className="stat-num">{categories.length}</span>
          <span className="stat-label">Categories</span>
        </div>

        <div className="stat-divider" aria-hidden="true" />

        <div className="stat-item">
          <span className="stat-num">
            {new Set(events.map((event) => event.date)).size}
          </span>
          <span className="stat-label">Scheduled Days</span>
        </div>
      </div>

      <section aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="section-heading">
          Browse by Category
        </h2>

        <div className="categories-grid">
          {cats.map((category) => {
            const eventCount = countForCategory(category.id);

            return (
              <div key={category.id} className="category-card-wrap">
                <div
                  className="cat-count-badge"
                  aria-label={`${eventCount} events`}
                >
                  {eventCount} event{eventCount !== 1 ? "s" : ""}
                </div>

                <CategoryCard category={category} />
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Home;