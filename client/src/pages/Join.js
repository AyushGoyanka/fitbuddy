import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../styles/Join.css";

function Join() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [goal, setGoal] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    const userData = {
      name,
      age,
      weight,
      height,
      goal
    };

    localStorage.setItem(
      "fitbuddyUser",
      JSON.stringify(userData)
    );

    alert("Profile Created Successfully!");

    navigate("/dashboard");
  };

  return (
    <>

      <Navbar />

      <div className="join-page">

        <div className="join-container">

          <h1>Join FitBuddy</h1>

          <p>
            Start your fitness journey today.
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Enter Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter Age"
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter Weight (kg)"
              required
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter Height (cm)"
              required
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />

            <select
              required
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            >

              <option value="">
                Select Fitness Goal
              </option>

              <option>Weight Loss</option>

              <option>Muscle Gain</option>

              <option>Stay Fit</option>

              <option>Bodybuilding</option>

            </select>

            <button type="submit">
              Create Profile
            </button>

          </form>

        </div>

      </div>

      <Footer />

    </>
  );
}

export default Join;