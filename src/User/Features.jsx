// Features.jsx
import React from "react";
import "./Features.css";

function Features() {
  return (
    <section className="feature-section">
      <div className="overlay"></div>
      <div className="feature-content">
        <h2>Discover Tasty Recipes <br /> For Every Occasion</h2>
        <p>
          Explore our curated recipes and cooking tips. From appetizers to desserts,
          we make cooking fun and easy for everyone. Follow step-by-step guides
          and create meals that impress your family and friends.
        </p>
        <a href="/recipes" className="explore-btn">
          Explore Recipes <span className="arrow">→</span>
        </a>
      </div>
    </section>
  );
}

export default Features;
