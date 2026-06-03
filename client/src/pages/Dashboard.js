import React, { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import ProgressChart from "../components/ProgressChart";

import "../styles/Dashboard.css";
import CaloriesTracker from "../components/CaloriesTracker";

function Dashboard() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const storedUser = localStorage.getItem("fitbuddyUser");

    if (storedUser) {

      setUser(JSON.parse(storedUser));
    }

  }, []);

  return (
    <>

      <Navbar />

      <div className="dashboard">

        <h1>FitBuddy Dashboard</h1>

        {user && (

          <div className="user-info">

            <h2>
              Welcome, {user.name} 👋
            </h2>

            <p>
              Age: {user.age}
            </p>

            <p>
              Weight: {user.weight} kg
            </p>

            <p>
              Height: {user.height} cm
            </p>

            <p>
              Goal: {user.goal}
            </p>

          </div>
        )}

        {/* GOALS */}

        <div className="goal-section">

          <h2>Today's Goals</h2>

          <div className="goal-container">

            <div className="goal-card">

              <h3>🔥 Calories</h3>

              <p>Target: 500 kcal</p>

            </div>

            <div className="goal-card">

              <h3>💪 Workout</h3>

              <p>1 Hour Training</p>

            </div>

            <div className="goal-card">

              <h3>💧 Water Intake</h3>

              <p>4 Litres Daily</p>

            </div>

          </div>

        </div>

        {/* CHART */}

        <ProgressChart />
        <CaloriesTracker />

      </div>

      <Footer />

    </>
  );
}

export default Dashboard;





