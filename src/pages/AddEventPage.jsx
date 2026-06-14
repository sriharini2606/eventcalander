import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import EventForm from "../components/EventForm";

function AddEventPage() {
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const handleAddEvent = () => {
    setAdded(true);

    setTimeout(() => {
      navigate("/calendar");
    }, 1500);
  };

  return (
    <main className="page-container">
      <header className="page-header">
        <button
          className="back-btn"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          Back
        </button>

        <h1 className="page-title">Add New Event</h1>

        <p className="page-subtitle">
          Fill in the details below to schedule a new event.
        </p>
      </header>

      {added ? (
        <div
          className="form-success redirecting"
          role="status"
          aria-live="assertive"
        >
          Event added! Redirecting to calendar...
        </div>
      ) : (
        <EventForm onAddEvent={handleAddEvent} />
      )}
    </main>
  );
}

export default AddEventPage;