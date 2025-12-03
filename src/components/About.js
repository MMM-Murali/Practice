import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      <h1>About Sweet Crumbs Bakery</h1>
      <p className="intro">
        Welcome to Sweet Crumbs Bakery — where every bite is a moment of joy.
      </p>

      <div className="about-content">
        <img
          src="https://images.pexels.com/photos/34519611/pexels-photo-34519611.jpeg"
          alt="Bakery interior"
          className="about-image"
        />

        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Founded in 2020, Sweet Crumbs Bakery started as a small family shop
            with a simple goal — to spread happiness through homemade treats.
            From our buttery croissants to our freshly baked sourdough, every
            product is crafted with care and love.
          </p>

          <h2>Our Promise</h2>
          <p>
            We believe in using only the finest ingredients — locally sourced
            flour, real butter, and fresh seasonal fruits. No shortcuts, just
            honest baking.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
