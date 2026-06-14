import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import { categories, events } from "../data/eventData";

function EventPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      try {
        const foundEvent = events.find(
          (item) => item.id === parseInt(eventId, 10)
        );

        if (!foundEvent) {
          throw new Error("Event not found.");
        }

        setEvent(foundEvent);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [eventId]);

  const formatDate = (dateStr) => {
    const date = new Date(`${dateStr}T00:00:00`);

    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return <Loader message="Loading event details..." />;
  }

  if (error) {
    return (
      <div className="error-state" role="alert">
        <span className="error-icon" aria-hidden="true">
          !
        </span>
        <p>{error}</p>
        <button className="btn-primary" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  const category = categories.find((item) => item.id === event.category);

  return (
    <main className="page-container event-detail-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
        aria-label="Go back to previous page"
      >
        Back
      </button>

      <div className="event-detail-hero">
        <img
          src={event.image}
          alt={`Banner for ${event.title}`}
          className="event-detail-image"
          onError={(e) => {
            e.currentTarget.src =
              "https://via.placeholder.com/800x300?text=Event";
          }}
        />

        {category && (
          <span
            className="event-detail-cat-pill"
            style={{ background: category.color }}
            aria-label={`Category: ${category.label}`}
          >
            {category.icon} {category.label}
          </span>
        )}
      </div>

      <article className="event-detail-content" aria-labelledby="event-title">
        <h1 id="event-title" className="event-detail-title">
          {event.title}
        </h1>

        <div className="event-meta-grid" aria-label="Event details">
          <div className="meta-item">
            <span className="meta-icon" aria-hidden="true">
              Date
            </span>
            <div>
              <span className="meta-label">Date</span>
              <span className="meta-value">{formatDate(event.date)}</span>
            </div>
          </div>

          <div className="meta-item">
            <span className="meta-icon" aria-hidden="true">
              Time
            </span>
            <div>
              <span className="meta-label">Time</span>
              <span className="meta-value">{event.time}</span>
            </div>
          </div>

          <div className="meta-item">
            <span className="meta-icon" aria-hidden="true">
              Place
            </span>
            <div>
              <span className="meta-label">Location</span>
              <span className="meta-value">{event.location}</span>
            </div>
          </div>

          <div className="meta-item">
            <span className="meta-icon" aria-hidden="true">
              Host
            </span>
            <div>
              <span className="meta-label">Organizer</span>
              <span className="meta-value">{event.organizer}</span>
            </div>
          </div>
        </div>

        <section aria-labelledby="about-heading" className="event-about">
          <h2 id="about-heading" className="section-heading">
            About This Event
          </h2>
          <p className="event-full-desc">{event.fullDescription}</p>
        </section>

        <div className="event-detail-actions">
          <button
            className="btn-primary"
            onClick={() => navigate(`/category/${event.category}`)}
          >
            More {category?.label}
          </button>

          <button
            className="btn-secondary"
            onClick={() => navigate("/calendar")}
          >
            View Calendar
          </button>
        </div>
      </article>
    </main>
  );
}

export default EventPage;