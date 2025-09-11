import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <h1>Discover & Share Amazing Recipes</h1>
          <p>
            TasteTrove is your go-to place for exploring delicious recipes,
            sharing your creations, and connecting with food lovers worldwide.
          </p>
          <a href="/recipes" className="hero-btn">Explore Recipes</a>
        </div>
        <div className="hero-image">
          <img
            src="https://media.istockphoto.com/id/1332612615/photo/shot-of-an-unrecognisable-man-preparing-a-delicious-meal-at-home.jpg?s=612x612&w=0&k=20&c=49uEPK1bRElKNER1LsMScrWWrL0-iAt42rlqnWFO3v0="
            alt="Delicious food"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
