// ============================================================
// CalendarPage.js - Calendar view with all events + add form
// Combines Calendar component and EventForm component
// ============================================================

import React, { useState, useEffect } from "react";
import Calendar from "../components/Calendar";
import EventForm from "../components/EventForm";
import Loader from "../components/Loader";
import { events as initialEvents } from "../data/eventData";

function CalendarPage() {
  // ---- State ----
  const [allEvents, setAllEvents] = useState([]);   // All events (base + user-added)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);   // Toggle the add-event form panel

  // ---- Load initial event data on mount ----
  useEffect(() => {
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      try {
        if (!initialEvents) throw new Error("Event data unavailable.");
        setAllEvents(initialEvents);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // ---- Add a new event from the form ----
  // This function is passed as a prop to EventForm
  const handleAddEvent = (newEvent) => {
    // Add new event to the existing list
    setAllEvents((prev) => [...prev, newEvent]);
    // Collapse the form panel after adding
    setShowForm(false);
  };

  // ---- Conditional Rendering ----
  if (loading) return <Loader message="Loading calendar..." />;

  if (error) {
    return (
      <div className="error-state" role="alert">
        <span className="error-icon" aria-hidden="true">⚠️</span>
        <p>{error}</p>
        <button className="btn-primary" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <main className="page-container">
      {/* Page Header */}
      <header className="page-header cal-page-header">
        <div>
          <h1 className="page-title">Calendar View</h1>
          <p className="page-subtitle">
            {allEvents.length} event{allEvents.length !== 1 ? "s" : ""} scheduled · Click a date to expand
          </p>
        </div>

        {/* Toggle Add Event form */}
        <button
          className={`btn-toggle-form ${showForm ? "active" : ""}`}
          onClick={() => setShowForm((prev) => !prev)}
          aria-expanded={showForm}
          aria-controls="event-form-panel"
        >
          {showForm ? "✕ Cancel" : "＋ Add Event"}
        </button>
      </header>

      {/* Collapsible Add Event Form Panel */}
      {showForm && (
        <div
          id="event-form-panel"
          className="form-panel"
          role="region"
          aria-label="Add new event form panel"
        >
          <EventForm onAddEvent={handleAddEvent} />
        </div>
      )}

      {/* Calendar Component */}
      <section aria-labelledby="calendar-heading">
        <h2 id="calendar-heading" className="section-heading">Events by Date</h2>
        <Calendar events={allEvents} />
      </section>
    </main>
  );
}

export default CalendarPage;