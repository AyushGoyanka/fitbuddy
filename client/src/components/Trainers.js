import React from "react";
import "../styles/Trainers.css";

import trainer1 from "../assets/trainer1.jpg";
import trainer2 from "../assets/trainer2.jpg";
import trainer3 from "../assets/trainer3.jpg";

function Trainers() {
  return (
    <div className="trainers">
      <h1>Our Trainers</h1>

      <div className="trainer-container">
        <div className="trainer-card">
          <img src={trainer1} alt="trainer" />
          <h2>Rahul</h2>
          <p>Strength Coach</p>
        </div>

        <div className="trainer-card">
          <img src={trainer2} alt="trainer" />
          <h2>Priya</h2>
          <p>Cardio Expert</p>
        </div>

        <div className="trainer-card">
          <img src={trainer3} alt="trainer" />
          <h2>Aman</h2>
          <p>Yoga Trainer</p>
        </div>
      </div>
    </div>
  );
}

export default Trainers;