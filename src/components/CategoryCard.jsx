import React from "react";
import { useNavigate } from "react-router-dom";
 
function CategoryCard({ category }) {
  const navigate = useNavigate();
 
  // Navigate to the category page when card or button is clicked
  const handleClick = () => {
    navigate(`/category/${category.id}`);
  };
 
  return (
    <article
      className="category-card"
      onClick={handleClick}
      // Keyboard accessibility: allow Enter/Space to activate
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleClick()}
      tabIndex={0}
      role="button"
      aria-label={`View ${category.label} events`}
      style={{ "--card-accent": category.color }}
    >
      {/* Category icon */}
      <div className="category-icon" aria-hidden="true">
        {category.icon}
      </div>
 
      {/* Category name and description */}
      <div className="category-info">
        <h2 className="category-label">{category.label}</h2>
        <p className="category-desc">{category.description}</p>
      </div>
 
      {/* Colored accent bar at top of card */}
      <div className="category-bar" style={{ background: category.color }} />
 
      <span className="category-arrow" aria-hidden="true">→</span>
    </article>
  );
}
 
export default CategoryCard;