import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isActive = (path) => {
    return location.pathname === path ? "nav-link active" : "nav-link";
  };

  return (
    <nav
      className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <Link to="/" className="navbar-brand" aria-label="Go to home">
        <span className="brand-icon" aria-hidden="true">
          Calendar
        </span>
        <span className="brand-text">EventCal</span>
      </Link>

      <ul className="nav-links" role="list">
        <li>
          <Link to="/" className={isActive("/")}>
            Home
          </Link>
        </li>

        <li>
          <Link to="/calendar" className={isActive("/calendar")}>
            Calendar
          </Link>
        </li>

        <li>
          <Link to="/add-event" className={isActive("/add-event")}>
            Add Event
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;