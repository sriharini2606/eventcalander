// ============================================================
// Home.js - Landing page showing all event categories
// Uses useEffect to simulate loading, useState for data/UI state
// ============================================================

import React, { useState, useEffect } from "react";
import CategoryCard from "../components/CategoryCard";
import Loader from "../components/Loader";
import { categories, events } from "../data/eventData";

function Home() {
  // ---- State ----
  const [loading, setLoading] = useState(true); // Show loader initially
  const [error, setError] = useState(null);     // Error message if data fails
  const [cats, setCats] = useState([]);          // Categories to render

  // ---- Simulate async data fetch with 1-second delay ----
  useEffect(() => {
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      try {
        // In a real app: const res = await fetch('/api/categories')
        // Here we read directly from local data
        if (!categories || categories.length === 0) {
          throw new Error("No category data found.");
        }
        setCats(categories);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 1000); // 1-second simulated delay

    // Cleanup: cancel timer if component unmounts before timer fires
    return () => clearTimeout(timer);
  }, []); // Empty dependency array = run once on mount

  // ---- Count events per category for display ----
  const countForCategory = (catId) =>
    events.filter((e) => e.category === catId).length;

  // ---- Conditional Rendering ----

  // 1. Loading state
  if (loading) return <Loader message="Loading categories..." />;

  // 2. Error state
  if (error) {
    return (
      <div className="error-state" role="alert">
        <span className="error-icon" aria-hidden="true">⚠️</span>
        <p>Something went wrong: {error}</p>
        <button className="btn-primary" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <main className="page-container">
      {/* Page Header */}
      <header className="page-header">
        <h1 className="page-title">Event Calendar</h1>
        <p className="page-subtitle">
          Browse events by category or jump to the calendar view.
        </p>
      </header>

      {/* Stats bar */}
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
            {/* Count unique dates */}
            {new Set(events.map((e) => e.date)).size}
          </span>
          <span className="stat-label">Scheduled Days</span>
        </div>
      </div>

      {/* Category Cards Grid */}
      <section aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="section-heading">
          Browse by Category
        </h2>
        <div className="categories-grid">
          {cats.map((cat) => (
            <div key={cat.id} className="category-card-wrap">
              {/* Show event count badge */}
              <div className="cat-count-badge" aria-label={`${countForCategory(cat.id)} events`}>
                {countForCategory(cat.id)} event{countForCategory(cat.id) !== 1 ? "s" : ""}
              </div>
              <CategoryCard category={cat} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;