import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Calendar({ events }) {
  const navigate = useNavigate();

  // Track which date is currently "selected" / focused
  const [selectedDate, setSelectedDate] = useState(null);

  // ---- Group events by date ----
  // Produces: { "2025-07-10": [event1, event2], "2025-07-14": [event3], ... }
  const groupedEvents = events.reduce((acc, event) => {
    if (!acc[event.date]) acc[event.date] = [];
    acc[event.date].push(event);
    return acc;
  }, {});

  // Sort the dates in ascending order
  const sortedDates = Object.keys(groupedEvents).sort();

  // Format date for display heading
  const formatDateHeading = (dateStr) => {
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Navigate to event detail when user clicks an event row
  const handleEventClick = (eventId) => {
    navigate(`/event/${eventId}`);
  };

  // If no events at all, show empty state
  if (sortedDates.length === 0) {
    return (
      <div className="empty-state" role="status" aria-live="polite">
        <span className="empty-icon" aria-hidden="true">🗓️</span>
        <p>No events scheduled yet. Add some events!</p>
      </div>
    );
  }

  return (
    <div className="calendar-container" aria-label="Events grouped by date">
      {sortedDates.map((date) => (
        <section
          key={date}
          className={`calendar-day-block ${selectedDate === date ? "calendar-day-active" : ""}`}
          aria-labelledby={`date-heading-${date}`}
        >
          {/* Date heading — click to collapse/expand */}
          <button
            className="calendar-date-heading"
            id={`date-heading-${date}`}
            onClick={() => setSelectedDate(selectedDate === date ? null : date)}
            aria-expanded={selectedDate === date}
            aria-controls={`events-list-${date}`}
          >
            <span className="cal-date-dot" aria-hidden="true">◉</span>
            {formatDateHeading(date)}
            <span className="cal-toggle-icon" aria-hidden="true">
              {selectedDate === date ? "▲" : "▼"}
            </span>
          </button>

          {/* Events for this date */}
          <ul
            id={`events-list-${date}`}
            className={`calendar-events-list ${selectedDate === date ? "expanded" : ""}`}
            role="list"
          >
            {groupedEvents[date].map((event) => (
              <li key={event.id} className="calendar-event-item">
                <button
                  className="calendar-event-btn"
                  onClick={() => handleEventClick(event.id)}
                  onKeyDown={(e) =>
                    (e.key === "Enter" || e.key === " ") && handleEventClick(event.id)
                  }
                  aria-label={`View details: ${event.title} at ${event.time}`}
                >
                  {/* Time badge */}
                  <span className="cal-event-time">{event.time}</span>

                  {/* Title and location */}
                  <span className="cal-event-info">
                    <strong className="cal-event-title">{event.title}</strong>
                    <span className="cal-event-loc">📍 {event.location}</span>
                  </span>

                  {/* Category pill */}
                  <span className={`cal-event-cat cat-${event.category}`}>
                    {event.category}
                  </span>

                  <span className="cal-event-arrow" aria-hidden="true">→</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default Calendar;