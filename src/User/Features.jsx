import React, { useEffect, useRef, useState } from "react";
import "./Features.css";

function Features() {
  const contentRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const currentElement = contentRef.current; // ✅ store ref in a variable

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) observer.unobserve(currentElement); // ✅ use stored ref
    };
  }, []);

  return (
    <section className="feature-section">
      <div className="glass-overlay"></div>
      <div
        className={`feature-content ${isVisible ? "fade-in-up" : "hidden"}`}
        ref={contentRef}
      >
        <h2>
          Discover Tasty Recipes <br /> For Every Occasion
        </h2>
        <p>
          Delight in our handpicked recipes, designed for every skill level.
          From quick weeknight dinners to show-stopping dishes, explore
          step-by-step guides that make cooking a joy.
        </p>
        <a href="/recipes" className="explore-btn">
          Explore Recipes <span className="arrow">→</span>
        </a>
      </div>
    </section>
  );
}

export default Features;
