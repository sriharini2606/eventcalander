import React from "react";
import { useNavigate } from "react-router-dom";
 
function EventCard({ event }) {
  const navigate = useNavigate();
 
  // Navigate to the full event details page
  const handleViewDetails = () => {
    navigate(`/event/${event.id}`);
  };
 
  // Format the date nicely: "July 10, 2025"
  const formatDate = (dateStr) => {
    const date = new Date(dateStr + "T00:00:00"); // prevent timezone offset issues
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
 
  return (
    <article className="event-card" aria-label={`Event: ${event.title}`}>
      {/* Event image with fallback */}
      <div className="event-card-image-wrap">
        <img
          src={event.image}
          alt={`${event.title} event banner`}
          className="event-card-image"
          loading="lazy"
          onError={(e) => {
            // Fallback if image fails to load
            e.target.src = "https://via.placeholder.com/400x200?text=Event";
          }}
        />
        {/* Category badge */}
        <span className="event-badge">{event.category}</span>
      </div>
 
      {/* Event details */}
      <div className="event-card-body">
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-date" aria-label={`Date: ${formatDate(event.date)}`}>
          📅 {formatDate(event.date)} &nbsp;·&nbsp; 🕐 {event.time}
        </p>
        <p className="event-card-desc">{event.shortDescription}</p>
 
        {/* Navigation button */}
        <button
          className="btn-primary"
          onClick={handleViewDetails}
          aria-label={`View details for ${event.title}`}
        >
          View Details
        </button>
      </div>
    </article>
  );
}
 
export default EventCard;