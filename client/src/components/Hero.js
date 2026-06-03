import React from "react";
import "../styles/Hero.css";
import hero from "../assets/hero.jpg";

function Hero() {
  return (
    <div
      className="hero"
      style={{
        backgroundImage: `url(${hero})`
      }}
    >
      <div className="overlay">
        <h1>Build Your Dream Physique</h1>
        <p>Train hard. Stay fit. Live healthy.</p>
      </div>
    </div>
  );
}

export default Hero;