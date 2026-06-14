// ============================================================
// EventForm.js - Controlled form component for adding events
// All form fields are managed with useState (controlled inputs)
// ============================================================

import React, { useState } from "react";
import { categories } from "../data/eventData";

// Default empty form state — used for initialization and reset
const EMPTY_FORM = {
  title: "",
  category: "meetings",
  date: "",
  time: "",
  location: "",
  organizer: "",
  shortDescription: "",
  fullDescription: "",
};

function EventForm({ onAddEvent }) {
  // ---- Controlled form state ----
  const [formData, setFormData] = useState(EMPTY_FORM);

  // Track submission success for feedback message
  const [submitted, setSubmitted] = useState(false);

  // Field-level validation errors
  const [errors, setErrors] = useState({});

  // ---- Handle any input / select / textarea change ----
  const handleChange = (e) => {
    const { name, value } = e.target;
    // Update only the changed field; keep rest intact
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field on change
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // ---- Simple validation before submit ----
  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Event title is required.";
    if (!formData.date) newErrors.date = "Please select a date.";
    if (!formData.time) newErrors.time = "Please select a time.";
    if (!formData.location.trim()) newErrors.location = "Location is required.";
    if (!formData.organizer.trim()) newErrors.organizer = "Organizer name is required.";
    if (!formData.shortDescription.trim()) newErrors.shortDescription = "Short description is required.";
    return newErrors;
  };

  // ---- Handle form submission ----
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default HTML form submission / page reload

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors); // Show field errors
      return;
    }

    // Build new event object with a unique ID (timestamp-based)
    const newEvent = {
      ...formData,
      id: Date.now(),
      image: `https://source.unsplash.com/600x300/?${formData.category},event`,
      fullDescription: formData.fullDescription || formData.shortDescription,
    };

    // Pass new event up to parent (CalendarPage or wherever form is used)
    onAddEvent(newEvent);

    // Reset form and show success message
    setFormData(EMPTY_FORM);
    setErrors({});
    setSubmitted(true);

    // Hide success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Create New Event</h2>

      {/* ---- Success message (conditional rendering) ---- */}
      {submitted && (
        <div className="form-success" role="alert" aria-live="assertive">
          ✅ Event added successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate aria-label="Add new event form">

        {/* Event Title */}
        <div className="form-group">
          <label htmlFor="title">Event Title <span aria-hidden="true">*</span></label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Team Standup"
            aria-required="true"
            aria-describedby={errors.title ? "title-error" : undefined}
            className={errors.title ? "input-error" : ""}
          />
          {errors.title && <span id="title-error" className="error-msg" role="alert">{errors.title}</span>}
        </div>

        {/* Category Select */}
        <div className="form-group">
          <label htmlFor="category">Category <span aria-hidden="true">*</span></label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            aria-required="true"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.icon} {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Date and Time — side by side */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Date <span aria-hidden="true">*</span></label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              aria-required="true"
              className={errors.date ? "input-error" : ""}
            />
            {errors.date && <span className="error-msg" role="alert">{errors.date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="time">Time <span aria-hidden="true">*</span></label>
            <input
              id="time"
              name="time"
              type="time"
              value={formData.time}
              onChange={handleChange}
              aria-required="true"
              className={errors.time ? "input-error" : ""}
            />
            {errors.time && <span className="error-msg" role="alert">{errors.time}</span>}
          </div>
        </div>

        {/* Location */}
        <div className="form-group">
          <label htmlFor="location">Location <span aria-hidden="true">*</span></label>
          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Room 204 / Zoom"
            aria-required="true"
            className={errors.location ? "input-error" : ""}
          />
          {errors.location && <span className="error-msg" role="alert">{errors.location}</span>}
        </div>

        {/* Organizer */}
        <div className="form-group">
          <label htmlFor="organizer">Organizer <span aria-hidden="true">*</span></label>
          <input
            id="organizer"
            name="organizer"
            type="text"
            value={formData.organizer}
            onChange={handleChange}
            placeholder="e.g. Jane Doe"
            aria-required="true"
            className={errors.organizer ? "input-error" : ""}
          />
          {errors.organizer && <span className="error-msg" role="alert">{errors.organizer}</span>}
        </div>

        {/* Short Description */}
        <div className="form-group">
          <label htmlFor="shortDescription">Short Description <span aria-hidden="true">*</span></label>
          <textarea
            id="shortDescription"
            name="shortDescription"
            rows={2}
            value={formData.shortDescription}
            onChange={handleChange}
            placeholder="One or two sentences about the event"
            aria-required="true"
            className={errors.shortDescription ? "input-error" : ""}
          />
          {errors.shortDescription && <span className="error-msg" role="alert">{errors.shortDescription}</span>}
        </div>

        {/* Full Description (optional) */}
        <div className="form-group">
          <label htmlFor="fullDescription">Full Description <span className="optional-label">(optional)</span></label>
          <textarea
            id="fullDescription"
            name="fullDescription"
            rows={4}
            value={formData.fullDescription}
            onChange={handleChange}
            placeholder="Detailed description, agenda, requirements, etc."
          />
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn-primary btn-submit" aria-label="Submit new event">
          ＋ Add Event
        </button>
      </form>
    </div>
  );
}

export default EventForm;