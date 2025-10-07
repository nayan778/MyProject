import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero light">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Elevate Your Everyday Cooking</h1>
          <p className="hero-description">
            Discover inspired recipes, elevate your cooking game, and share your
            passion with a community that celebrates food from every corner of the world.
          </p>
          <a href="/recipes" className="hero-btn">Browse Recipes</a>
        </div>
        <div className="hero-image">
          <div className="glass-card">
            <img
              src="https://media.istockphoto.com/id/1436956975/photo/chef-pouring-special-sauce-on-pork-ribs-in-the-kitchen.jpg?s=612x612&w=0&k=20&c=_epAf-Hm8uA_mZ3Kfeq_ki5_g4AlrJBEYEpYjk1aSe4="
              alt="Delicious dish"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
