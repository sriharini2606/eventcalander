// ============================================================
// Loader.js - Reusable loading spinner / skeleton
// Shown while useEffect simulates async data fetching
// ============================================================

import React from "react";

function Loader({ message = "Loading events..." }) {
  return (
    <div className="loader-container" role="status" aria-live="polite" aria-label={message}>
      {/* Animated spinner ring */}
      <div className="spinner" aria-hidden="true">
        <div className="spinner-ring" />
      </div>
      <p className="loader-text">{message}</p>
    </div>
  );
}

export default Loader;