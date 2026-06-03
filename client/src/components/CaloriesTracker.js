import React, { useState } from "react";

import "../styles/CaloriesTracker.css";

function CaloriesTracker() {

  const [food, setFood] = useState("");
  const [calories, setCalories] = useState("");

  const [items, setItems] = useState([]);

  const addCalories = () => {

    if (!food || !calories) {
      return;
    }

    const newItem = {
      food,
      calories: Number(calories)
    };

    setItems([...items, newItem]);

    setFood("");
    setCalories("");
  };

  const totalCalories = items.reduce(
    (total, item) => total + item.calories,
    0
  );

  return (

    <div className="calorie-section">

      <h2>🍔 Calories Tracker</h2>

      <div className="calorie-inputs">

        <input
          type="text"
          placeholder="Food Name"
          value={food}
          onChange={(e) => setFood(e.target.value)}
        />

        <input
          type="number"
          placeholder="Calories"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
        />

        <button onClick={addCalories}>
          Add
        </button>

      </div>

      <div className="food-list">

        {items.map((item, index) => (

          <div className="food-item" key={index}>

            <span>{item.food}</span>

            <span>{item.calories} cal</span>

          </div>

        ))}

      </div>

      <h3 className="total-calories">

        Total Calories: {totalCalories} cal

      </h3>

    </div>
  );
}

export default CaloriesTracker;